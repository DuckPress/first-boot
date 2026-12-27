# Puts all groups in one file.
import glob, sys
import bpy
work, target = sys.argv[sys.argv.index('--') + 1:]
bpy.ops.wm.read_homefile(use_empty=True, use_factory_startup=True)
for f in sorted(glob.glob(f'{work}/*.blend')):
    with bpy.data.libraries.load(f, link=False) as (there, here): here.collections = list(there.collections)
    for c in here.collections: bpy.context.scene.collection.children.link(c); c.hide_render = False
bpy.ops.outliner.orphans_purge(do_recursive=True)
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=target, compress=True)
