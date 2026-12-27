# Packs what was modelled in Blender: models/shop.blend into src/things.js, models/cases.blend into src/casings.js, and models/parts.blend into
# src/components.js. Run it after every change
# to a .blend file, then `npm run build`:
#   blender --background models/shop.blend --python tools/things.py
# Every collection at the top of the file becomes one thing, called after the collection. Blender's z is up and -y is the front, and one unit is
# about 20 cm. The colour, roughness and metal come from the Principled BSDF of each material. Two colour attributes are optional: `shade`, the
# light that reaches each corner (bake "Ambient Occlusion" into it), and `tint`, for colours that change within one material.
# A material with the custom property `tex` gets that surface of src/textures.js, such as wood, over the object's UV map. `bump` says how deep it is.
# A material with the property `paint` gets its colour in the game, and its own colour is laid over that.
# With `tex` = `skin` the game chooses the whole surface, such as the print of a motherboard, and with `tex` = `clear` it is glass: `bump` says how solid.
# An object with the property `times` = [n, x, y, z, turn] is packed once and drawn n times, each one step further and turned a little more round z,
# all before it is stood up by its own matrix. Its array modifier only shows that in Blender.
import base64
import json
import os
import struct
import zlib
import bpy

UNIT = 2000  # steps in one unit: 0.1 mm
FINE = 4096  # steps in one repeat of a surface
DARKEST = 0.85  # how much of the baked shade is used, because the game has soft shadows of its own


def srgb(v):
    v = max(0.0, min(1.0, v))
    return round(255 * (v * 12.92 if v <= 0.0031308 else 1.055 * v ** (1 / 2.4) - 0.055))


def on_map(tex):  # whether it needs a place on a picture
    return bool(tex) and tex[0] not in ('paint', 'clear')


def look_of(mat):
    b = next((n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None) if mat and mat.node_tree else None
    if not b:
        return (0.6, 0.6, 0.6), 0.7, 0.0, None
    # What is typed into the box counts, also when a preview has plugged something into it.
    base = tuple(b.inputs['Base Color'].default_value)[:3]
    tex = mat.get('tex') and (mat['tex'], sum(srgb(c) << s for c, s in zip(base, (16, 8, 0))), round(mat.get('bump', 0.6), 2))
    if mat.get('paint'):
        tex = ('paint',)
    if tex and tex[0] == 'clear':
        tex = ('clear', None, tex[2])
    # A surface is drawn in its own colour already.
    return (1, 1, 1) if on_map(tex) else base, round(b.inputs['Roughness'].default_value, 2 if tex else 1), round(b.inputs['Metallic'].default_value, 1), tex


data = bytearray()


kept = {}


def put(blob):  # what is there already is not kept twice: two colours of one shape share their faces
    if blob not in kept:
        kept[blob] = len(data)
        data.extend(blob)
        data.extend(b'\0' * (-len(data) % 4))
    return kept[blob]


plan = {}
for obj in bpy.data.objects:
    for mod in obj.modifiers:
        mod.show_viewport = mod.show_viewport and mod.type != 'ARRAY'
deps = bpy.context.evaluated_depsgraph_get()
for coll in bpy.context.scene.collection.children:
    groups = {}  # one for each finish, because the game draws each of them in one go
    for obj in coll.all_objects:
        if obj.type not in {'MESH', 'CURVE', 'SURFACE', 'META', 'FONT'}:
            continue
        seen = obj.evaluated_get(deps)
        mesh = seen.to_mesh()
        mesh.calc_loop_triangles()
        turn = obj.matrix_world
        again = tuple(round(v, 5) for v in obj.get('times', ()))
        flat = turn.to_3x3().inverted().transposed()
        flip = turn.determinant() < 0
        colours = {name: mesh.color_attributes.get(name) for name in ('shade', 'tint')}
        normals = mesh.corner_normals

        def colour(name, corner):
            at = colours[name]
            if not at:
                return (1, 1, 1)
            return at.data[corner if at.domain == 'CORNER' else mesh.loops[corner].vertex_index].color[:3]

        # Baked light differs a little at every corner. Corners that share a point and a direction share their light too, or each would have to be kept.
        light = {}
        for loop in mesh.loops:
            light.setdefault((loop.vertex_index, tuple(round(c * 20) for c in normals[loop.index].vector)), []).append(colour('shade', loop.index))
        light = {key: [sum(c[i] for c in list_) / len(list_) for i in range(3)] for key, list_ in light.items()}

        for tri in mesh.loop_triangles:
            slot = obj.material_slots[tri.material_index].material if tri.material_index < len(obj.material_slots) else None
            base, rough, metal, tex = look_of(slot)
            g = groups.setdefault((rough, metal, tex, again), {'index': {}, 'verts': bytearray(), 'faces': []})
            for corner in (reversed(tri.loops) if flip else tri.loops):
                p = turn @ mesh.vertices[mesh.loops[corner].vertex_index].co
                n = (flat @ normals[corner].vector).normalized()
                shade, tint = light[(mesh.loops[corner].vertex_index, tuple(round(c * 20) for c in normals[corner].vector))], colour('tint', corner)
                rgb = [srgb(base[i] * tint[i] * (1 - DARKEST + DARKEST * shade[i])) for i in range(3)]
                v = struct.pack('<hhhbbbBBB', *(round(c * UNIT) for c in (p.x, p.z, -p.y)), *(round(c * 127) for c in (n.x, n.z, -n.y)), *rgb)
                if on_map(tex):
                    v += struct.pack('<hh', *(round(c * FINE) for c in (mesh.uv_layers.active.data[corner].uv if mesh.uv_layers.active else (0, 0))))
                if v not in g['index']:
                    g['index'][v] = len(g['index'])
                    g['verts'].extend(v)
                g['faces'].append(g['index'][v])
        seen.to_mesh_clear()
    parts = []
    for (rough, metal, tex, again), g in groups.items():
        count = len(g['index'])
        assert count < 65536, f'{coll.name} has too many corners in one finish'
        parts.append([rough, metal, put(bytes(g['verts'])), count, put(struct.pack(f"<{len(g['faces'])}H", *g['faces'])), len(g['faces']), *((*(tex or ()), None, None, None)[:3] + (again,) if again else tex or ())])
    plan[coll.name] = parts
    print(f"{coll.name}: {sum(p[5] for p in parts) // 3} triangles in {len(parts)} finishes")

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
source = os.path.splitext(os.path.basename(bpy.data.filepath))[0]
target = {'cases': 'casings.js', 'parts': 'components.js'}.get(source, 'things.js')
packed = zlib.compress(bytes(data), 9)
with open(os.path.join(root, 'src', target), 'w', encoding='utf8', newline='\n') as f:
    f.write('// Made by tools/things.py from models/' + source + '.blend. Do not edit. For each thing and finish: roughness, metal, where its corners start, how many, where its faces start, how many. Then, if it has one, its surface, the colour of that and how deep it is, and how often it is repeated.\n')
    f.write(f'export const UNIT = {UNIT};\nexport const FINE = {FINE};\nexport const THINGS = {json.dumps(plan, separators=(",", ":"))};\nexport const DATA = \'{base64.b64encode(packed).decode()}\';\n')
print(f'src/{target}: {len(packed) * 4 // 3 // 1024} KB, {len(data) // 1024} KB unpacked')
