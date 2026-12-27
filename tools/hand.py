# Models the player's right hand in Blender: see tools/hand.mjs. In millimetres, in the game's own directions: x to the right, y up out of the back of the hand, z to the elbow.
import bpy, bmesh, math, json, struct, sys
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
WORK, BLEND = sys.argv[sys.argv.index('--') + 1:]
D = json.load(open(f'{WORK}/hand.json')); WR = D['wrist']
bpy.ops.wm.read_homefile(use_empty=True, use_factory_startup=True); scene = bpy.context.scene
bones = [Matrix([m[i::4] for i in range(4)]) for m in D['bones']]  # three.js writes them down by columns

def ring(m, w, d, sides=20, square=2.5, up=0.0, flat=1.0):
    """A softly square section, across a bone. `flat` presses the palm side in."""
    out = []
    for k in range(sides):
        a = 2 * math.pi * k / sides; c, s = math.cos(a), math.sin(a); p = 2 / square
        x = math.copysign(abs(c) ** p, c) * w / 2; y = math.copysign(abs(s) ** p, s) * d / 2
        out.append(m @ Vector((x, (y * flat if y < 0 else y) + up, 0)))
    return out

def loft(rings, caps=True):
    bm = bmesh.new(); rows = [[bm.verts.new(p) for p in r] for r in rings]; n = len(rows[0])
    for a, b in zip(rows, rows[1:]):
        for k in range(n): bm.faces.new((a[k], a[(k + 1) % n], b[(k + 1) % n], b[k]))
    if caps: bm.faces.new(rows[0]); bm.faces.new(rows[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('m'); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new('m', me); scene.collection.objects.link(o); return o

def ball(at, size, turn=None):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=20, v_segments=14, radius=1); me = bpy.data.meshes.new('b'); m = Matrix.Translation(at) @ (turn or Matrix()) @ Matrix.Diagonal((*size, 1)); bm.transform(m); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new('b', me); scene.collection.objects.link(o); return o

at = lambda m, z: m @ Matrix.Translation((0, 0, -z))
lerp = lambda a, b, t: a + (b - a) * t
def slim(f):  # how deep a fingertip still is, `f` of the way along it: the nail follows it
    table = ((0, 1.0), (0.56, 1.0), (0.72, 0.95), (0.86, 0.82), (1, 0.62))
    for (a, x), (b, y) in zip(table, table[1:]):
        if f <= b: return lerp(x, y, (f - a) / (b - a))
    return table[-1][1]
solid = []; nails = []
for i, d in enumerate(D['digits']):
    B = bones[2 + i * 3: 5 + i * 3]; L = d['long']; w, h = d['wide'], d['deep']; thumb = i == 4; rows = []
    # Halfway between two pieces the section stands halfway as well, so the skin runs round the bend.
    def joint(a, b):
        q = a.to_quaternion().slerp(b.to_quaternion(), 0.5); return Matrix.Translation(b.to_translation()) @ q.to_matrix().to_4x4()
    rows += [ring(at(B[0], z), w[0], h[0]) for z in (-6, 4)] + [ring(at(B[0], L[0] * f), lerp(w[0], w[1], f * 1.6 if f < 0.6 else 1), lerp(h[0], h[1], f * 1.6 if f < 0.6 else 1), flat=1.06) for f in (0.3, 0.5, 0.7)]
    rows += [ring(at(B[0], L[0] - 5), w[2] - 0.6, h[2] - 0.5), ring(joint(B[0], B[1]), w[2], h[2], up=0.7), ring(at(B[1], 5), w[2] - 0.7, h[2] - 0.8)]
    rows += [ring(at(B[1], L[1] * 0.52), w[3], h[3], flat=1.08), ring(at(B[1], L[1] - 4), w[4] + 0.2, h[4] + 0.3), ring(joint(B[1], B[2]), w[4], h[4], up=0.4), ring(at(B[2], 4), w[4], h[4], flat=1.04)]
    for f, k, t in ((0.38, 1.0, 1.0), (0.56, 1.01, 1.0), (0.72, 0.96, 0.93), (0.86, 0.8, 0.74), (0.95, 0.52, 0.46), (0.995, 0.2, 0.16)): rows.append(ring(at(B[2], L[2] * f), w[5] * k, h[5] * t, up=-0.6 * f, flat=1.1, square=2.3))
    solid.append(loft(rows))
    if not thumb: solid.append(ball(B[0].to_translation() + Vector((0, h[0] * 0.2, 0)), (w[0] * 0.44, h[0] * 0.41, 9)))  # the knuckle
    # The nail: a curved tile that starts halfway along the last piece.
    nw, start, end = w[5] * (0.37 if thumb else 0.35), L[2] * 0.5, L[2] * 0.9; grid = []
    for a in range(7):
        f = a / 6; z = lerp(start, end, f); row = []
        for b in range(9):
            u = b / 4 - 1; edge = 0.86 + 0.14 * math.sin(math.pi * min(1, f * 1.7) / 2); x = nw * u * edge
            z2 = z + (1 - abs(u) ** 2.4) * (2.0 if a == 6 else 0) - (1 - abs(u) ** 2.0) * (1.6 if a == 0 else 0); row.append(at(B[2], z2) @ Vector((x, h[5] * 0.5 * slim(z2 / L[2]) * (1.0 - 0.38 * u * u) + 0.75 - 0.6 * z2 / L[2], 0)))
        grid.append(row)
    nails.append((4 + i * 3, grid, B[2].to_3x3() @ Vector((0, 1, 0))))
P = Matrix.Translation((0, 0, WR))
# The palm: thick at the heel, wide at the knuckles, a little arched, and hollow in the middle.
def slab(z, x, w, d, y=0.0, sq=2.8, tilt=0.0, flat=1.0): return ring(P @ Matrix.Translation((x, y, -z)) @ Matrix.Rotation(math.radians(tilt), 4, 'Z'), w, d, sides=28, square=sq, flat=flat)
solid.append(loft([slab(-4, 0, 59, 42, sq=2.3), slab(8, 1, 63, 39), slab(24, 2, 70, 35, -1), slab(42, 3, 77, 31, -1), slab(60, 4, 79, 27.5, -0.5), slab(72, 4.5, 77, 24, -1, tilt=-3), slab(79, 3.5, 68, 20, -2, tilt=-4), slab(84, 2, 48, 13, -3)]))
base, knuckle = bones[14].to_translation(), bones[15].to_translation()
turn = (bones[14].to_3x3()).to_4x4()
solid += [ball(base.lerp(knuckle, 0.42) + Vector((5, -3, 0)), (15, 15.5, 29), turn), ball(Vector((-14, -9, WR - 24)), (17, 12, 22)), ball(Vector((26, -8, WR - 26)), (13, 12.5, 29)), ball(Vector((30, -7, WR - 55)), (10, 11, 20))]  # the pads of the thumb and of the little finger
# The muscle between the thumb and the first finger. It ends in a hollow curve, deep in the hand: stretched straight across, it looks like the foot of a duck.
for u in (0.0, 0.16, 0.33, 0.5, 0.67, 0.84, 1.0):
    far = 0.34 + 0.34 * abs(2 * u - 1) ** 2
    for k in range(6):
        t = far * k / 5; edge = base.lerp(knuckle, t).lerp(Vector((-18, -3, WR - 17 - 64 * t)), u); solid.append(ball(edge, (8 - 3.4 * (k / 5) ** 2,) * 3))
# Between the fingers the skin slopes down from the knuckles to a narrow saddle on the side of the palm.
for a, b in ((2, 5), (5, 8), (8, 11)):
    for z, y, size in ((-7, 0.5, 6), (-2, -2, 5), (2.5, -4.5, 4), (5.5, -6.5, 3)): solid.append(ball(at(bones[a], z).to_translation().lerp(at(bones[b], z).to_translation(), 0.5) + Vector((0, y, 0)), (size, size * 0.85, size)))
# The cords over the back of the hand, from the wrist to each knuckle.
for i in range(4):
    k = bones[2 + i * 3].to_translation(); a = Vector((k.x * 0.28 + 1, 14.2, WR - 14)); b = k + Vector((0, 8.6, 3))
    for t in range(13): f = t / 12; c = a.lerp(b, f); c.y += 1.6 * math.sin(math.pi * f); solid.append(ball(c, (2.7, 2.2, 4.6)))
# The forearm: narrow just behind the wrist, nearly round halfway up. And the bump of the bone on the little finger's side.
arm = [(-3, 60, 43), (12, 57.5, 43.5), (26, 56, 45), (51, 57, 49), (77, 60, 55), (103, 66, 62), (128, 73, 69), (154, 81, 74), (196, 92, 79)]
solid.append(loft([ring(Matrix.Translation((0, 0, WR + z)), w, d, sides=28, square=2.15) for z, w, d in arm])); solid.append(ball(Vector((17, 9.5, WR + 18)), (9, 9.5, 15))); solid.append(ball(Vector((22, 0, WR - 2)), (9.5, 11, 19)))  # and flesh where it meets the pad, or the skin folds there

# One skin over all of it.
bpy.ops.object.select_all(action='DESELECT')
for o in solid: o.select_set(True)
bpy.context.view_layer.objects.active = solid[0]; bpy.ops.object.join(); hand = bpy.context.object; hand.name = 'hand'
def apply(kind, **how):
    m = hand.modifiers.new(kind, kind)
    for k, v in how.items(): setattr(m, k, v)
    bpy.ops.object.modifier_apply(modifier=m.name)
apply('REMESH', mode='VOXEL', voxel_size=1.15, adaptivity=0.0); apply('SMOOTH', factor=0.5, iterations=9)
# Creases on the inside of the joints, and over the knuckles.
me = hand.data; me.update()
for i, d in enumerate(D['digits']):
    for n in (1, 2):
        m = bones[2 + i * 3 + n]; prev = bones[1 + i * 3 + n]; way = (m.to_3x3() @ Vector((0, 0, -1)) + prev.to_3x3() @ Vector((0, 0, -1))).normalized(); up = m.to_3x3() @ Vector((0, 1, 0)); c = m.to_translation(); reach = d['wide'][2 if n == 1 else 4] * 0.75
        for v in me.vertices:
            r = v.co - c; s = r.dot(way)
            if abs(s) < 5 and r.length < reach * 1.25 and (r - way * s).length < reach: k = math.exp(-(s / 1.3) ** 2); v.co += -v.normal * k * (0.75 if r.dot(up) < 0 else 0.3)
apply('SMOOTH', factor=0.4, iterations=2)
full = len(me.loop_triangles) or (me.calc_loop_triangles() or len(me.loop_triangles)); apply('DECIMATE', ratio=D['faces'] / full); me = hand.data
for p in me.polygons: p.use_smooth = True
me.update(); me.calc_loop_triangles()

# Which bones every point follows. Along a finger it goes over from one to the next across the bend.
def ease(s, w): t = max(0.0, min(1.0, (s + w) / (2 * w))); return t * t * (3 - 2 * t)
def near(p, a, b): d = b - a; t = max(0.0, min(1.0, (p - a).dot(d) / d.length_squared)); return (p - a - d * t).length
chains = []
for i, d in enumerate(D['digits']):
    B = bones[2 + i * 3: 5 + i * 3]; pts = [b.to_translation() for b in B] + [at(B[2], d['long'][2]).to_translation()]; ways = [(b - a).normalized() for a, b in zip(pts, pts[1:])]
    chains.append((pts, [(Vector((0, 0, -1)) + ways[0]).normalized() if i < 4 else ways[0], (ways[0] + ways[1]).normalized(), (ways[1] + ways[2]).normalized()], d['wide']))
weights = []
for v in me.vertices:
    p = v.co; w = [0.0] * 17; s = WR - p.z; hand_part = ease(s + 2, 16); w[0] = 1 - hand_part
    best = min(range(5), key=lambda i: min(near(p, chains[i][0][k], chains[i][0][k + 1]) - chains[i][2][k * 2] / 2 for k in range(3))); pts, planes, wide = chains[best]
    a = ease((p - pts[0]).dot(planes[0]) - (3 if best < 4 else 8), 12 if best < 4 else 20); a *= 1 - ease(min(near(p, pts[k], pts[k + 1]) for k in range(3)) - wide[0] * (0.95 if best < 4 else 0.8), 5)
    b = ease((p - pts[1]).dot(planes[1]), 6.5); c = ease((p - pts[2]).dot(planes[2]), 5)
    b *= a; c *= b; k = 2 + best * 3
    w[1] += hand_part * (1 - a); w[k] += hand_part * (a - b); w[k + 1] += hand_part * (b - c); w[k + 2] += hand_part * c; weights.append(w)
ties = [[] for _ in me.vertices]
for e in me.edges: ties[e.vertices[0]].append(e.vertices[1]); ties[e.vertices[1]].append(e.vertices[0])
for _ in range(5): weights = [[w[k] * 0.6 + 0.4 * sum(weights[j][k] for j in ties[i]) / len(ties[i]) for k in range(17)] for i, w in enumerate(weights)]

# Shade in the hollows, and pink at the knuckles and fingertips.
tree = BVHTree.FromObject(hand, bpy.context.evaluated_depsgraph_get()); rays = []
for k in range(40): y = 1 - (k + 0.5) / 40; r = math.sqrt(1 - y * y); a = k * 2.39996; rays.append(Vector((math.cos(a) * r, math.sin(a) * r, y)))
colour = []
for v in me.vertices:
    n = v.normal; q = n.to_track_quat('Z', 'Y'); open_ = 0
    for r in rays:
        d = q @ r; hit = tree.ray_cast(v.co + n * 0.4, d, 26); open_ += 1 if hit[0] is None else (hit[3] / 26) ** 0.6
    shade = 0.45 + 0.55 * min(1, open_ / 40 * 1.12); pink = 0
    for i, (pts, _, wide) in enumerate(chains):
        for k, (c, much) in enumerate(((pts[0], 0.75 if i < 4 else 0.2), (pts[1], 0.8), (pts[2], 0.6), (pts[3], 0.85))): pink = max(pink, much * math.exp(-((v.co - c).length / (wide[2] * 0.72)) ** 2) * (1 if n.y > 0 or k == 3 else 0.5))
    colour.append((shade, shade * (1 - 0.17 * pink), shade * (1 - 0.2 * pink)))

def pack(points, normals, colours, wts, faces):
    out = bytearray()
    for p, n, c, w in zip(points, normals, colours, wts):
        top = sorted(range(17), key=lambda k: -w[k])[:4]; total = sum(w[k] for k in top); q = [round(255 * w[k] / total) for k in top]; q[0] += 255 - sum(q)
        out += struct.pack('<hhhbbbBBB4B4B', *(round(x * 100) for x in p), *(round(max(-1, min(1, x)) * 127) for x in n), *(round(255 * max(0, min(1, x))) for x in c), *top, *q)
    return out, struct.pack(f'<{len(faces)}H', *faces)
faces = [k for t in me.loop_triangles for k in t.vertices]
skin = pack([v.co for v in me.vertices], [v.normal for v in me.vertices], colour, weights, faces)
pts, nor, wts, tri = [], [], [], []
for bone, grid, up in nails:
    o = len(pts); rows, cols = len(grid), len(grid[0])
    for a in range(rows):
        for b in range(cols):
            du = grid[a][min(b + 1, cols - 1)] - grid[a][max(b - 1, 0)]; dv = grid[min(a + 1, rows - 1)][b] - grid[max(a - 1, 0)][b]; n = du.cross(dv).normalized(); n = n if n.dot(up) > 0 else -n
            pts.append(grid[a][b]); nor.append(n); wts.append([1.0 if k == bone else 0.0 for k in range(17)])
    for a in range(rows - 1):
        for b in range(cols - 1):
            q = [o + a * cols + b, o + a * cols + b + 1, o + (a + 1) * cols + b + 1, o + (a + 1) * cols + b]
            for t in ((q[0], q[1], q[2]), (q[0], q[2], q[3])): n = (pts[t[1]] - pts[t[0]]).cross(pts[t[2]] - pts[t[0]]); tri += t if n.dot(up) > 0 else (t[0], t[2], t[1])
tile = pack(pts, nor, [(1, 1, 1)] * len(pts), wts, tri)
for name, part in (('skin', skin), ('nails', tile)):
    for k, blob in enumerate(part): open(f'{WORK}/{name}{k}.bin', 'wb').write(blob)
nail = bpy.data.meshes.new('nails'); nail.from_pydata([tuple(p) for p in pts], [], [tri[k:k + 3] for k in range(0, len(tri), 3)]); scene.collection.objects.link(bpy.data.objects.new('nails', nail))
for o in scene.objects: o.matrix_world = Matrix.Rotation(math.pi / 2, 4, 'X')  # standing the way Blender likes it
bpy.ops.wm.save_as_mainfile(filepath=BLEND, compress=True)
print('HAND', len(me.vertices), 'points', len(faces) // 3, 'faces', len(tri) // 3, 'on the nails')
