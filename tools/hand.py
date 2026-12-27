# Models the player's right hand in Blender: see tools/hand.mjs. In millimetres, in the game's own directions: x to the right, y up out of the back of the hand, z to the elbow.
import bpy, bmesh, math, json, struct, sys
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
WORK, BLEND = sys.argv[sys.argv.index('--') + 1:]
D = json.load(open(f'{WORK}/hand.json')); WR = D['wrist']
bpy.ops.wm.read_homefile(use_empty=True, use_factory_startup=True); scene = bpy.context.scene
bones = [Matrix([m[i::4] for i in range(4)]) for m in D['bones']]  # three.js writes them down by columns

# The hand is modelled as a sculptor of low shapes would: a block for the palm, whose front is divided into four fingers with a narrow strip between them, fingers and a thumb
# pulled out of it ring by ring, and then the whole cage rounded off at once (Catmull-Clark). So the rows of faces run from the wrist into every finger, and nothing is glued on.
at = lambda m, z: m @ Matrix.Translation((0, 0, -z))
lerp = lambda a, b, t: a + (b - a) * t
def along(table, f):
    for (a, x), (b, y) in zip(table, table[1:]):
        if f <= b: t = (f - a) / (b - a); return lerp(x, y, t * t * (3 - 2 * t))
    return table[-1][1]
FULL = 1.1  # rounding a cage of eight sides off makes it this much thinner
def eight(m, w, d, up=0.0, belly=1.0):
    """Eight corners round a bone, from the back on the left, over the back, to the palm side and round again. `belly` is how full the palm side is."""
    x, y = w / 2 * FULL, d / 2 * FULL; k = 0.74
    return [m @ Vector((a, b + up, 0)) for a, b in ((-x * k, y * k), (0, y), (x * k, y * k), (x, 0), (x * k, -y * k * belly), (0, -y * belly), (-x * k, -y * k * belly), (-x, 0))]
bm = bmesh.new(); put = lambda points: [bm.verts.new(p) for p in points]
def skin(a, b):
    """Joins two rings of eight, turned so that nothing twists."""
    best = min(((k, way) for k in range(8) for way in (1, -1)), key=lambda o: sum((a[n].co - b[(o[0] + o[1] * n) % 8].co).length for n in range(8)))
    c = [b[(best[0] + best[1] * n) % 8] for n in range(8)]
    for n in range(8): bm.faces.new((a[n], a[(n + 1) % 8], c[(n + 1) % 8], c[n]))
def half(a, b): return Matrix.Translation(b.to_translation()) @ a.to_quaternion().slerp(b.to_quaternion(), 0.5).to_matrix().to_4x4()

# The rings of a finger or the thumb, from `first` (how far along its first piece it leaves the palm) to the tip.
def digit(i, first):
    d = D['digits'][i]; B = bones[2 + i * 3: 5 + i * 3]; L = d['long']; w, h = d['wide'], d['deep']; thumb = i == 4; out = []
    if thumb: out += [eight(at(B[0], L[0] * 0.62), w[0] * 0.98, h[0] * 0.98), eight(at(B[0], L[0] - 7), w[2] * 1.04, h[2] * 1.04)]
    else: out += [eight(at(B[0], first), w[0] * 0.93, h[0] * 0.88), eight(at(B[0], L[0] * 0.56), w[1] * 0.98, h[1] * 0.98, belly=1.06), eight(at(B[0], L[0] - 6), w[2] * 0.95, h[2] * 0.94)]
    out += [eight(half(B[0], B[1]), w[2] * 0.98, h[2] * 0.99, up=0.8), eight(at(B[1], 6), w[2] * 0.93, h[2] * 0.92), eight(at(B[1], L[1] * 0.55), w[3] * 0.98, h[3] * 0.98, belly=1.08), eight(at(B[1], L[1] - 5), w[4] * 0.98, h[4] * 0.96)]
    out += [eight(half(B[1], B[2]), w[4] * 0.99, h[4] * 0.99, up=0.5), eight(at(B[2], 5), w[4] * 0.98, h[4] * 0.95), eight(at(B[2], L[2] * 0.52), w[5] * 1.03, h[5] * 1.0, up=-0.3, belly=1.12), eight(at(B[2], L[2] * 0.8), w[5] * 0.93, h[5] * 0.84, up=-0.7, belly=1.12), eight(at(B[2], L[2] * 0.975), w[5] * 0.6, h[5] * 0.5, up=-1.2)]
    return out, at(B[2], L[2] * 1.03) @ Vector((0, -1.4, 0))
def pull(ring, rings, tip):
    for r in rings: r = put(r); skin(ring, r); ring = r
    c = bm.verts.new(tip)
    for n in range(0, 8, 2): bm.faces.new((c, ring[n], ring[n + 1], ring[(n + 2) % 8]))

# The palm. Three columns of corners run up to every finger, on the back and on the inside, and one along each edge of the hand.
FIRST = 10  # the skin between the fingers, in millimetres past the knuckles
F = [digit(i, FIRST) for i in range(4)]; starts = [bones[2 + i * 3].to_translation() for i in range(4)]
xw = [lerp(-24, 24, c / 11) for c in range(12)]  # the columns at the wrist
ROWS = (0.0, 0.13, 0.30, 0.47, 0.64, 0.82, 1.0)
def column(c):
    i, part = divmod(c, 3); s = starts[i]; side = (-1, 0, 1)[part]; far = WR - s.z; half_w = D['digits'][i]['wide'][0] * 0.385
    return s.x + side * half_w, s.y, far, side, abs(c - 5.5) / 5.5
def palm(f):
    top, low = [], []
    for c in range(12):
        x, y, far, side, edge = column(c); z = WR - far * f; g = along(((0, 0), (0.3, 0.36), (0.64, 0.8), (1, 1)), f); px = lerp(xw[c], x, g)
        back = along(((0, 19.5), (0.13, 17.5), (0.3, 15.2), (0.64, 13.2), (0.82, 12.4), (1, 12.8)), f) + y * f
        back += (1.5 if side == 0 else -2.1) * along(((0, 0), (0.47, 0.2), (0.82, 0.55), (1, 1)), f)  # a cord runs to each knuckle, and the hand dips between them
        back -= edge ** 4 * along(((0, 7), (0.5, 5), (1, 2.4)), f)
        u = c / 11; thenar = math.exp(-((u - 0.1) / 0.24) ** 2) * along(((0, 0.2), (0.25, 1), (0.6, 0.55), (1, 0)), f); hypo = math.exp(-((u - 0.93) / 0.24) ** 2) * along(((0, 0.3), (0.3, 1), (0.75, 0.5), (1, 0)), f)
        inside = along(((0, 17), (0.13, 15), (0.47, 11), (0.82, 11.5), (1, 12)), f) + thenar * 7 + hypo * 6 - edge ** 4 * along(((0, 6), (1, 2.5)), f) - y * f * 0.6
        top.append(Vector((px, back, z))); low.append(Vector((px, -inside, z)))
    out = along(((0, 5.5), (0.5, 4.6), (1, 2.6)), f)
    return top, low, (top[0] + low[0]) / 2 + Vector((-out, 0.5, 0)), (top[11] + low[11]) / 2 + Vector((out, 0, 0))
def loop(top, low, left, right): return put([*top, right, *reversed(low), left])  # 26 corners: 0-11 the back, 12 the edge at the little finger, 13-24 the inside, 25 the edge at the thumb
sections = []
for z, w, d in ((154, 81, 74), (103, 67, 62), (62, 58.5, 53), (32, 55.5, 45.5), (13, 55.5, 41)):  # the forearm, narrow just behind the wrist
    pts = []
    for n in range(26):
        if n < 12: a = lerp(155, 25, n / 11)
        elif n == 12: a = 0
        elif n < 25: a = lerp(-25, -155, (n - 13) / 11)
        else: a = 180
        a = math.radians(a); bump = 2.2 * math.exp(-((z - 15) / 11) ** 2) * math.exp(-((math.degrees(a) - 42) / 26) ** 2); pts.append(Vector((math.cos(a) * (w / 2 * 1.02 + bump), math.sin(a) * (d / 2 * 1.02 + bump), WR + z)))
    sections.append(put(pts))
sections += [loop(*palm(f)) for f in ROWS]
# The front row belongs to the fingers already: the first ring of each.
base = [put(rings[0]) for rings, _ in F]
front = [v for b in base for v in b[0:3]] + [base[3][3]] + [v for b in reversed(base) for v in b[4:7]] + [base[0][7]]
sections.append(front); THUMB = (6, 8)  # the two rows that the thumb grows out of
for r, (a, b) in enumerate(zip(sections, sections[1:])):
    for n in range(26):
        if r in range(*THUMB) and n in (24, 25): continue
        bm.faces.new((a[n], a[(n + 1) % 26], b[(n + 1) % 26], b[n]))
for a, b in zip(base, base[1:]): bm.faces.new((a[2], b[0], b[7], a[3])); bm.faces.new((a[3], b[7], b[6], a[4]))  # the strips between the fingers
end = bm.verts.new(sum((v.co for v in sections[0]), Vector()) / 26)
for n in range(0, 26, 2): bm.faces.new((end, sections[0][n], sections[0][n + 1], sections[0][(n + 2) % 26]))
for b, (rings, tip) in zip(base, F): pull(b, rings[1:], tip)
a, b, c = (sections[THUMB[0] + k] for k in range(3)); pull([a[0], b[0], c[0], c[25], c[24], b[24], a[24], a[25]], *digit(4, 0))
bm.verts.remove(b[25]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
if bm.calc_volume(signed=True) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
me = bpy.data.meshes.new('hand'); bm.to_mesh(me); bm.free(); hand = bpy.data.objects.new('hand', me); scene.collection.objects.link(hand)
bpy.ops.object.select_all(action='DESELECT'); hand.select_set(True); bpy.context.view_layer.objects.active = hand
m = hand.modifiers.new('round', 'SUBSURF'); m.levels = m.render_levels = 1; m.use_limit_surface = True; bpy.ops.object.modifier_apply(modifier=m.name)
me = hand.data
for p in me.polygons: p.use_smooth = True
me.update(); me.calc_loop_triangles()

# The nails lie on the finished skin: each corner is dropped on to it from above, and the rim sinks in a little.
under = BVHTree.FromObject(hand, bpy.context.evaluated_depsgraph_get()); nails = []
for i, d in enumerate(D['digits']):
    B = bones[4 + i * 3]; L = d['long'][2]; nw = d['wide'][5] * (0.36 if i == 4 else 0.345); start, stop = L * 0.5, L * 0.89; grid = []; up = B.to_3x3() @ Vector((0, 1, 0))
    for a in range(7):
        f = a / 6; row = []
        for b in range(9):
            u = b / 4 - 1; x = nw * u * (0.9 + 0.1 * math.sin(math.pi * f)); z = lerp(start, stop, f) - (1 - abs(u) ** 2.2) * (1.9 if a == 0 else 0) + (1 - abs(u) ** 2.2) * (1.5 if a == 6 else 0)
            hit = under.ray_cast(at(B, z) @ Vector((x, 30, 0)), -up); rim = max(abs(u) ** 6, 1.0 if a == 0 else 0.0); q = hit[0] if hit[0] is not None else at(B, z) @ Vector((x, d['deep'][5] * 0.4, 0))
            row.append(q + (hit[1] if hit[1] is not None else up) * lerp(0.55, 0.3 if a > 4 else 0.2, rim))  # the rim stays just above the skin: dipping in and out of it, it looked frayed
        grid.append(row)
    nails.append((4 + i * 3, grid, up))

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
