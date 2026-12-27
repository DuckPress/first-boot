# Helpers to model PC parts, used by the other files here: see tools/parts.mjs. Everything is written in the game's own coordinates (1 unit = 90 mm); finish() stands it up for Blender.
import bpy, bmesh, math, random, json, time, sys
from mathutils import Matrix, Vector, noise
WORK, GROUP, *_rest = sys.argv[sys.argv.index('--') + 1:]  # a folder for the results, and which group to model
bpy.ops.wm.read_homefile(use_empty=True, use_factory_startup=True)
scene = bpy.context.scene
mats, things = {}, {}
def srgb(h):
    c = [((h >> s) & 255) / 255 for s in (16, 8, 0)]
    return [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in c]

def material(name, color, rough=0.7, metal=0.0):
    if name in mats: return mats[name]
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*srgb(color), 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    m.diffuse_color = (*srgb(color), 1)
    mats[name] = m
    return m

def thing(name):
    c = bpy.data.collections.new(name); scene.collection.children.link(c); things[name] = c
    return c

def add(coll, name, mesh, mt, smooth=True, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1)):
    o = bpy.data.objects.new(f'{coll.name}.{name}', mesh); coll.objects.link(o)
    o.location = loc; o.rotation_euler = rot; o.scale = scale
    for m in (mt if isinstance(mt, (list, tuple)) else [mt]): mesh.materials.append(m)
    for p in mesh.polygons: p.use_smooth = smooth
    return o

def from_bm(bm, name):
    me = bpy.data.meshes.new(name); bm.normal_update(); bm.to_mesh(me); bm.free(); return me

def lathe(coll, name, profile, mt, sides=24, loc=(0, 0, 0), rot=(0, 0, 0), wobble=0.0, dents=(), inner=False, open_top=False):
    bm = bmesh.new(); rings = []
    for r, z in profile:
        ring = []
        for i in range(sides):
            a = 2 * math.pi * i / sides; k = r
            if wobble: k += min(1, r / 0.25) * wobble * noise.noise(Vector((math.cos(a) * 1.3, math.sin(a) * 1.3, z * 1.6)))
            for da, dz, depth in dents:
                d = math.hypot(math.atan2(math.sin(a - da), math.cos(a - da)) * r, z - dz); k -= depth * math.exp(-(d / 0.09) ** 2)
            ring.append(bm.verts.new((math.cos(a) * k, math.sin(a) * k, z + (wobble * 0.7 * math.sin(a * 2 + 1) * min(1, r / 0.25) if wobble else 0))))
        rings.append(ring)
    for a, b in zip(rings, rings[1:]):
        for i in range(sides): bm.faces.new((a[i], a[(i + 1) % sides], b[(i + 1) % sides], b[i]))
    if inner: bm.faces.new(rings[-1])
    else:
        bm.faces.new(list(reversed(rings[0])))
        if not open_top: bm.faces.new(rings[-1])
    return add(coll, name, from_bm(bm, name), mt, loc=loc, rot=rot)

def tube(coll, name, points, radius, mt, sides=8, steps=6, closed=False, taper=None):
    """A round bar along a smooth line through the points."""
    pts = [Vector(p) for p in points]; line = []
    n = len(pts)
    for i in range(n if closed else n - 1):
        p0, p1, p2, p3 = [pts[(i + k) % n] if closed else pts[min(max(i + k, 0), n - 1)] for k in (-1, 0, 1, 2)]
        for s in range(steps):
            t = s / steps; line.append(0.5 * ((2 * p1) + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
    if not closed: line.append(pts[-1])
    bm = bmesh.new(); rings = []; side = Vector((0.3, 0.9, 0.2))
    for i, p in enumerate(line):
        way = (line[(i + 1) % len(line)] if closed or i + 1 < len(line) else p) - (line[i - 1] if closed or i else p)
        way.normalize(); side = (side - way * side.dot(way)).normalized(); up = way.cross(side)
        f = i / (len(line) - 1); r = radius * (taper(f) if taper else 1)
        rings.append([bm.verts.new(p + (side * math.cos(2 * math.pi * k / sides) + up * math.sin(2 * math.pi * k / sides)) * r) for k in range(sides)])
    for a, b in list(zip(rings, rings[1:])) + ([(rings[-1], rings[0])] if closed else []):
        for k in range(sides): bm.faces.new((a[k], a[(k + 1) % sides], b[(k + 1) % sides], b[k]))
    if not closed: bm.faces.new(list(reversed(rings[0]))); bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return add(coll, name, from_bm(bm, name), mt)

DATA = json.load(open(f'{WORK}/parts.json')); PARTS = DATA['parts']; BOARDS = DATA['boards']
PI = math.pi; HALF = PI / 2; TAU = math.tau; rnd = random.Random(3); mm = lambda n: n / 90
def col(c, rough=0.5, metal=0.0, **more):
    m = material(f'{c:06x} {rough} {metal}' + ''.join(f' {k}{v}' for k, v in more.items()), c, rough, metal)
    for k, v in more.items(): m[k] = v
    return m
P = lambda c: col(c, 0.5, 0.0)      # plastic
R = lambda c: col(c, 0.9, 0.0)      # rubber, paper, holes
D = lambda c: col(c, 0.4, 0.6)      # painted or dark metal
SH = lambda c: col(c, 0.3, 0.9)     # bare metal
G = lambda c: col(c, 0.2, 0.7)      # polished
BLACK = R(0x050607); COPPER = SH(0xb87a48); STEEL = SH(0xc3cbd0); GOLD = SH(0xc9a54a); PAPER = R(0xf4f1e8)
def coat(rough=0.5, metal=0.0, k=1.0):
    c = round(255 * k); m = material(f'coat {rough} {metal} {k}', c << 16 | c << 8 | c, rough, metal); m['paint'] = 1; return m
CP, CR, CD, CS = coat(), coat(0.9), coat(0.4, 0.6), coat(0.3, 0.9); CB = coat(0.4, 0.2)  # the game gives these their colour
def clear(c=0xeaf6fa, opacity=0.2):
    m = material(f'clear {c:06x} {opacity}', c, 0.1); m['tex'] = 'clear'; m['bump'] = opacity; return m
def skin(rough=0.5, metal=0.1):
    m = material(f'skin {rough} {metal}', 0xffffff, rough, metal); m['tex'] = 'skin'; return m
def grain(name, c, rough=0.6, tex='wood', bump=0.6):
    m = material(name, c, rough); m['tex'] = tex; m['bump'] = bump; return m

def put(o, x=0, y=0, z=0, rot=None):  # moves the shape itself, so that objects stay easy to join
    M = Matrix.Translation((x, y, z))
    if rot is not None: M = M @ (rot if isinstance(rot, Matrix) else (Matrix.Rotation(rot[2], 4, 'Z') @ Matrix.Rotation(rot[1], 4, 'Y') @ Matrix.Rotation(rot[0], 4, 'X')))
    o.matrix_world = M; return o
def times(o, n, dx=0, dy=0, dz=0, turn=0):  # the same piece again and again: stored once
    o['times'] = [n, dx, dy, dz, turn]; return o
def box(c, w, h, d, x, y, z, mt, edge=0.01, seg=1, rot=None):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.scale(bm, vec=Vector((w, h, d)), verts=bm.verts); edge = min(edge, min(w, h, d) * 0.45)
    if edge > 0.0005: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=edge, segments=seg, affect='EDGES', profile=0.5)
    return put(add(c, 'b', from_bm(bm, 'b'), mt), x, y, z, rot)
def quad(c, w, h, x, y, z, mt, way='+z'):  # a flat mark: a hole, a contact, a print
    bm = bmesh.new(); bm.faces.new([bm.verts.new(p) for p in ((-w / 2, -h / 2, 0), (w / 2, -h / 2, 0), (w / 2, h / 2, 0), (-w / 2, h / 2, 0))])
    turn = {'+z': (0, 0, 0), '-z': (PI, 0, 0), '+x': (HALF, 0, HALF), '-x': (HALF, 0, -HALF), '+y': (-HALF, 0, 0), '-y': (HALF, 0, 0)}[way]
    return put(add(c, 'q', from_bm(bm, 'q'), mt), x, y, z, turn)
AXIS = {'z': None, 'x': (0, HALF, 0), 'y': (-HALF, 0, 0), '-x': (0, -HALF, 0), '-y': (HALF, 0, 0), '-z': (PI, 0, 0)}
def turned(c, profile, x, y, z, mt, axis='z', sides=20, open_top=False, **kw):  # a lathe profile of (radius, height along the axis). `open_top` leaves out both lids
    o = lathe(c, 't', profile, mt, sides=sides, **kw)
    if open_top: bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.delete(bm, geom=[f for f in bm.faces if len(f.verts) > 4], context='FACES'); bm.to_mesh(o.data); bm.free()
    return put(o, x, y, z, AXIS.get(axis, axis) if isinstance(axis, str) else axis)
def cyl(c, r, h, x, y, z, mt, axis='z', sides=20, edge=0.01, top=None):
    e = min(edge, h * 0.3, r * 0.4); t = r if top is None else top
    return turned(c, [(r, -h / 2), (t, h / 2 - e), (t - e, h / 2)] if e < 0.001 or h < 0.03 else [(r - e, -h / 2), (r, -h / 2 + e), (t, h / 2 - e), (t - e, h / 2)], x, y, z, mt, axis, sides)
def ringy(c, r, t, x, y, z, mt, axis='z', sides=32, minor=6, squash=1):
    bm = bmesh.new(); rings = []
    for i in range(sides):
        a = TAU * i / sides; rings.append([bm.verts.new((math.cos(a) * (r + math.cos(b) * t), math.sin(a) * (r + math.cos(b) * t), math.sin(b) * t * squash)) for b in (TAU * k / minor for k in range(minor))])
    for i in range(sides):
        for k in range(minor): p, q = rings[i], rings[(i + 1) % sides]; bm.faces.new((p[k], q[k], q[(k + 1) % minor], p[(k + 1) % minor]))
    return put(add(c, 'r', from_bm(bm, 'r'), mt), x, y, z, AXIS[axis])
def wire(c, pts, r, mt, sides=6, steps=5, closed=False, taper=None): return tube(c, 'w', pts, r, mt, sides=sides, steps=steps, closed=closed, taper=taper)
def rr(w, h, r=0.03, x=0, y=0, n=3):  # a rectangle with round corners
    out = []
    for i, (a, b) in enumerate(((1, 1), (-1, 1), (-1, -1), (1, -1))):
        for k in range(n + 1): t = HALF * (i + k / n); out.append((x + a * (w / 2 - r) + math.cos(t) * r, y + b * (h / 2 - r) + math.sin(t) * r))
    return out
def circ(r, x=0, y=0, n=32, turn=0.0): return [(x + math.cos(TAU * k / n + turn) * r, y + math.sin(TAU * k / n + turn) * r) for k in range(n)]
FRAMES = {'z': None, 'y': Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, 1, 0, 0), (0, 0, 0, 1))), 'x': Matrix(((0, 0, 1, 0), (1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 0, 1)))}
def plate(c, outline, holes, thick, mt, x=0, y=0, z=0, edge=0.008, axis='z', seg=0):
    """A sheet with holes, its edges eased. With axis y the outline is in (x, z), with axis x in (y, z)."""
    cu = bpy.data.curves.new('p', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'; e = min(edge, thick * 0.4); cu.extrude = thick / 2 - e; cu.bevel_depth = e; cu.bevel_resolution = seg; cu.offset = -e
    for pts in [outline, *holes]:
        s = cu.splines.new('POLY'); s.points.add(len(pts) - 1); s.use_cyclic_u = True
        for q, (a, b) in zip(s.points, pts): q.co = (a, b, 0, 1)
    t = bpy.data.objects.new('p', cu); scene.collection.objects.link(t); bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(t.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(t); bpy.data.curves.remove(cu)
    bm = bmesh.new(); bm.from_mesh(me); bpy.data.meshes.remove(me); [bm.loops.layers.uv.remove(l) for l in list(bm.loops.layers.uv.values())]; bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); F = FRAMES[axis]
    if F: bm.transform(F)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if bm.calc_volume(signed=True) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    if not any(len(f.verts) > 4 or f.calc_area() > 1e-5 for f in bm.faces): print('note: empty sheet in', c.name)
    return put(add(c, 'p', from_bm(bm, 'p'), mt), x, y, z)
def grid(c, spots, mt, smooth=True, wrap=False, flip=False, caps=False):  # a skin over rows of points
    bm = bmesh.new(); g = [[bm.verts.new(p) for p in row] for row in spots]; m = len(g[0])
    for a, b in zip(g, g[1:]):
        for k in range(m if wrap else m - 1): f = (a[k], a[(k + 1) % m], b[(k + 1) % m], b[k]); bm.faces.new(tuple(reversed(f)) if flip else f)
    if caps: bm.faces.new(g[0]); bm.faces.new(g[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return add(c, 'g', from_bm(bm, 'g'), mt, smooth=smooth)
def planks(c, w, h, d, x, y, z, mt, along='x', edge=0.012, rot=None):  # a piece of wood, its grain running along one axis
    o = box(c, w, h, d, x, y, z, mt, edge, 2, rot); uv = o.data.uv_layers.new(name='UVMap'); shift = rnd.uniform(0, 3); k = 'xyz'.index(along)
    for l in o.data.loops: v = o.data.vertices[l.vertex_index].co; a, b = [v[i] for i in range(3) if i != k]; uv.data[l.index].uv = ((v[k] + shift) / 1.5, (a + b + shift) / 1.5)
    return o
def cut(o, *cutters):
    for k in cutters: m = o.modifiers.new('cut', 'BOOLEAN'); m.object = k; m.operation = 'DIFFERENCE'; m.solver = 'EXACT'; k['cutter'] = 1
    return o
def words(c, text, size, x, y, z, mt, way='+z', deep=0.003, font_turn=0):
    cu = bpy.data.curves.new('w', 'FONT'); cu.body = text; cu.size = size; cu.extrude = 0; cu.resolution_u = 2; cu.align_x = 'CENTER'; cu.align_y = 'CENTER'
    t = bpy.data.objects.new('w', cu); scene.collection.objects.link(t); bpy.context.view_layer.update(); me = bpy.data.meshes.new_from_object(t.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(t)
    me.materials.clear(); turn = {'+z': (0, 0, 0), '+x': (HALF, 0, HALF), '-x': (HALF, 0, -HALF), '-y': (HALF, 0, 0), '+y': (-HALF, 0, 0)}[way]
    return put(add(c, 'w', me, mt), x, y, z, Matrix.Rotation(turn[2], 4, 'Z') @ Matrix.Rotation(turn[0], 4, 'X') @ Matrix.Rotation(font_turn, 4, 'Z') @ Matrix.Translation((0, 0, deep + 0.0008)))

STAND = Matrix.Rotation(HALF, 4, 'X')
def finish(group, reach=0.3):
    t0 = time.time(); bpy.context.view_layer.update(); deps = bpy.context.evaluated_depsgraph_get(); colls = list(things.values()); total = 0
    done = {o.name: bpy.data.meshes.new_from_object(o.evaluated_get(deps), preserve_all_data_layers=True, depsgraph=deps) for c in colls for o in c.objects if o.modifiers and not o.get('cutter')}
    for c in colls:
        for o in list(c.objects):
            if o.name in done: o.modifiers.clear(); o.data = done[o.name]
    for c in colls:
        for o in list(c.objects):
            if o.get('cutter'): bpy.data.objects.remove(o)
        by = {}
        for o in c.objects: o.data.transform(o.matrix_world); o.matrix_world = Matrix(); by.setdefault((o.data.materials[0].name, tuple(o.get('times', ()))), []).append(o)
        for (name, t), objs in by.items():
            if len(objs) > 1:
                with bpy.context.temp_override(active_object=objs[0], object=objs[0], selected_objects=objs, selected_editable_objects=objs): bpy.ops.object.join()
            o = objs[0]; o.name = f'{c.name}.{name}' + ('.again' if t else ''); me = o.data
            for p in me.polygons: p.use_smooth = True
            me.set_sharp_from_angle(angle=math.radians(20 if 'flint' in c.name else 50)); w = o.modifiers.new('normals', 'WEIGHTED_NORMAL'); w.keep_sharp = True
            with bpy.context.temp_override(active_object=o, object=o, selected_objects=[o], selected_editable_objects=[o]): bpy.ops.object.modifier_apply(modifier='normals')
            total += sum(len(p.vertices) - 2 for p in me.polygons)
    if not scene.world: scene.world = bpy.data.worlds.new('w')
    scene.render.engine = 'CYCLES'; scene.cycles.device = 'CPU'; scene.cycles.samples = 10; scene.world.light_settings.distance = reach
    for c in colls: c.hide_render = True
    for c in colls:
        c.hide_render = False; extra = []; real = list(c.objects)
        for o in real:
            t = o.get('times')
            if t:
                n, dx, dy, dz, turn = t
                for k in (range(1, min(8, int(n))) if turn else (-2, -1, 1, 2)): q = bpy.data.objects.new('near', o.data); c.objects.link(q); q.matrix_world = Matrix.Translation((dx * k, dy * k, dz * k)) @ Matrix.Rotation(turn * k, 4, 'Z'); extra.append(q)
            o.data.color_attributes.active_color = o.data.color_attributes.new('shade', 'BYTE_COLOR', 'CORNER')
        for o in real:
            m = o.data.materials[0]
            if m.get('tex') == 'clear' or m is BLACK:
                for d in o.data.color_attributes['shade'].data: d.color = (1, 1, 1, 1)
                continue
            with bpy.context.temp_override(active_object=o, object=o, selected_objects=[o], selected_editable_objects=[o]): bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
            for d in o.data.color_attributes['shade'].data: k = max(0.62, min(1, d.color[0] * 1.15)); d.color = (k, k, k, 1)
        for q in extra: bpy.data.objects.remove(q)
        for o in real:
            o.matrix_world = STAND; t = o.get('times')
            if t:
                a = o.modifiers.new('again', 'ARRAY'); a.count = int(t[0]); a.use_relative_offset = False
                if t[4]:
                    e = bpy.data.objects.new(f'{c.name}.step', None); c.objects.link(e); e.empty_display_size = 0.05; e.matrix_world = STAND @ Matrix.Translation(t[1:4]) @ Matrix.Rotation(t[4], 4, 'Z'); a.use_object_offset = True; a.offset_object = e
                else: a.use_constant_offset = True; a.constant_offset_displace = t[1:4]
        c.hide_render = True
    bpy.ops.wm.save_as_mainfile(filepath=f'{WORK}/{group}.blend', compress=True)
    print('GROUP', group, len(colls), 'things', total, 'triangles stored,', round(time.time() - t0), 's')
