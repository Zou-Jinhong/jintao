"""Import static poses from the web models. Animation remains in the TypeScript files."""
import bpy,os
from mathutils import Vector
bpy.ops.wm.read_factory_settings(use_empty=True)
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
bpy.ops.import_scene.gltf(filepath=root+'/.work/Figures-v8.glb')
scene=bpy.context.scene
roots=[o for o in scene.objects if o.parent is None]
assert len(roots)==10,len(roots)
meshes=[o for o in scene.objects if o.type=='MESH']
assert len(meshes)>45
assert any(o.data.color_attributes for o in meshes)
for o in meshes:
    if o.data.color_attributes:
        o.data.color_attributes.active_color_index=0
for ob in roots:
    ob.empty_display_size=.09
for ob in scene.objects:
    if ob.type=='EMPTY':ob.empty_display_size=.09
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        v=area.spaces.active;v.shading.type='SOLID';v.shading.color_type='VERTEX'
        v.overlay.show_overlays=False;v.shading.show_cavity=True
        v.region_3d.view_location=Vector((0,-3,1.65))
        v.region_3d.view_rotation=Vector((0,1,-.512)).to_track_quat('-Z','Y')
        v.region_3d.view_distance=21
bpy.ops.object.select_all(action='DESELECT')
print('Root groups',len(roots),'Meshes',len(meshes))
bpy.ops.wm.save_as_mainfile(filepath=root+'/art/Figures-v8.blend',compress=True)
