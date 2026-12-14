"""Open the Astra mo-realistic.blend in Blender and run this script."""
import bpy,os
rig=bpy.data.objects['Mo_Rig']
bpy.ops.object.select_all(action='DESELECT')
rig.select_set(True)
for o in rig.children:
 if o.name in ('Mo_Hair','Mo_Head','Mo_Portrait_Face'):continue
 o.select_set(True)
 for m in o.data.materials:
  if 'linen' in m.name or 'jersey' in m.name:
   for node in list(m.node_tree.nodes):
    if node.type=='TEX_IMAGE':m.node_tree.nodes.remove(node)
bpy.context.view_layer.objects.active=rig
bpy.ops.export_scene.gltf(filepath=os.path.join(os.path.dirname(os.path.abspath(__file__)),'body.glb'),export_format='GLB',use_selection=True,export_animations=True,export_animation_mode='NLA_TRACKS',export_force_sampling=True,export_frame_range=False,export_anim_slide_to_zero=True,export_skins=True,export_yup=True,export_materials='EXPORT',export_image_format='JPEG',export_extras=True)
