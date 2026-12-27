import bpy,numpy as np
bpy.ops.wm.open_mainfile(filepath='/home/claude/w/vit_src/vit/char.blend',use_scripts=False,load_ui=False)
o=bpy.data.objects['cm_vitruvian'];print('modo',o.mode);bpy.context.view_layer.objects.active=o
if o.mode!='OBJECT':bpy.ops.object.mode_set(mode='OBJECT')
me=o.data
n=len(me.vertices);v=np.zeros(n*3);me.vertices.foreach_get('co',v);v=v.reshape(-1,3)
F=np.array([list(p.vertices) if len(p.vertices)==4 else list(p.vertices)+[-1] for p in me.polygons]);print('caras no cuadradas',(F[:,3]<0).sum())
q=np.load('/home/claude/w/vit_src/vit/faces.npy');print('faces.npy igual',(q==F).all())
U={}
for u in('VitruvianUV','VitruvianUV.UDIM'):
    a=np.zeros(len(me.loops)*2);me.uv_layers[u].uv.foreach_get('vector',a);U[u]=a.reshape(-1,4,2);print(u,a.reshape(-1,2).min(0),a.reshape(-1,2).max(0))
print('mundo',np.array(o.matrix_world),[k.name for k in me.shape_keys.key_blocks][:5] if me.shape_keys else None)
np.savez('/tmp/vit_todo.npz',v=v,f=F,uv=U['VitruvianUV.UDIM'],uv0=U['VitruvianUV'])
