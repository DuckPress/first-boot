# Packs what was modelled in Blender into src/things.js. Run it after every change to the .blend file, then `npm run build`:
#   blender --background models/shop.blend --python tools/things.py
# Every collection at the top of the file becomes one thing, called after the collection. Blender's z is up and -y is the front, and one unit is
# about 20 cm. The colour, roughness and metal come from the Principled BSDF of each material. Two colour attributes are optional: `shade`, the
# light that reaches each corner (bake "Ambient Occlusion" into it), and `tint`, for colours that change within one material.
import base64
import json
import os
import struct
import bpy

UNIT = 2000  # steps in one unit: 0.1 mm
DARKEST = 0.85  # how much of the baked shade is used, because the game has soft shadows of its own


def srgb(v):
    v = max(0.0, min(1.0, v))
    return round(255 * (v * 12.92 if v <= 0.0031308 else 1.055 * v ** (1 / 2.4) - 0.055))


def look_of(mat):
    b = next((n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None) if mat and mat.node_tree else None
    if not b:
        return (0.6, 0.6, 0.6), 0.7, 0.0
    # What is typed into the box counts, also when a preview has plugged something into it.
    return tuple(b.inputs['Base Color'].default_value)[:3], round(b.inputs['Roughness'].default_value, 1), round(b.inputs['Metallic'].default_value, 1)


data = bytearray()


def put(blob):
    at = len(data)
    data.extend(blob)
    data.extend(b'\0' * (-len(data) % 4))
    return at


plan = {}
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
            base, rough, metal = look_of(slot)
            g = groups.setdefault((rough, metal), {'index': {}, 'verts': bytearray(), 'faces': []})
            for corner in (reversed(tri.loops) if flip else tri.loops):
                p = turn @ mesh.vertices[mesh.loops[corner].vertex_index].co
                n = (flat @ normals[corner].vector).normalized()
                shade, tint = light[(mesh.loops[corner].vertex_index, tuple(round(c * 20) for c in normals[corner].vector))], colour('tint', corner)
                rgb = [srgb(base[i] * tint[i] * (1 - DARKEST + DARKEST * shade[i])) for i in range(3)]
                v = struct.pack('<hhhbbbBBB', *(round(c * UNIT) for c in (p.x, p.z, -p.y)), *(round(c * 127) for c in (n.x, n.z, -n.y)), *rgb)
                if v not in g['index']:
                    g['index'][v] = len(g['index'])
                    g['verts'].extend(v)
                g['faces'].append(g['index'][v])
        seen.to_mesh_clear()
    parts = []
    for (rough, metal), g in groups.items():
        count = len(g['index'])
        assert count < 65536, f'{coll.name} has too many corners in one finish'
        parts.append([rough, metal, put(bytes(g['verts'])), count, put(struct.pack(f"<{len(g['faces'])}H", *g['faces'])), len(g['faces'])])
    plan[coll.name] = parts
    print(f"{coll.name}: {sum(p[5] for p in parts) // 3} triangles in {len(parts)} finishes")

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
with open(os.path.join(root, 'src', 'things.js'), 'w', encoding='utf8', newline='\n') as f:
    f.write('// Made by tools/things.py from models/shop.blend. Do not edit. For each thing and finish: roughness, metal, where its corners start, how many, where its faces start, how many.\n')
    f.write(f'export const UNIT = {UNIT};\nexport const THINGS = {json.dumps(plan, separators=(",", ":"))};\nexport const DATA = \'{base64.b64encode(bytes(data)).decode()}\';\n')
print(f'src/things.js: {len(data) * 4 // 3 // 1024} KB')
