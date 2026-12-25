# alta.py: de la jaula (jaula.npz, con la escultura de escultura.py si la hay) a la superficie lisa, dos niveles más fina. Deja alta.npz: P, N, T (triángulos), UV por esquina, pesos por dedo
import bpy,sys,numpy as np,os
H_='/home/claude/w/hand/';z=np.load(H_+'jaula.npz');P,Q,UV,W=z['P'],z['Q'],z['UV'],z['W'];B=list(z['B'])
if os.path.exists(H_+'jaula_e.npy'):P=np.load(H_+'jaula_e.npy')
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;me=bpy.data.meshes.new('m');me.from_pydata([tuple(p) for p in P],[],[tuple(int(i) for i in q) for q in Q]);me.update();o=bpy.data.objects.new('m',me);sc.collection.objects.link(o);bpy.context.view_layer.objects.active=o;o.select_set(True)
l=me.uv_layers.new(name='uv');l.data.foreach_set('uv',UV.reshape(-1))
fi=[W[:,[B.index('finger%d-%d.R'%(f,j)) for j in(1,2,3)]].sum(1) for f in range(1,6)]
for f in range(5):a=me.attributes.new('f%d'%f,'FLOAT','POINT');a.data.foreach_set('value',fi[f])
for i in range(len(B)):a=me.attributes.new('w%d'%i,'FLOAT','POINT');a.data.foreach_set('value',W[:,i])
s=o.modifiers.new('s','SUBSURF');s.levels=2;s.quality=4;s.use_limit_surface=True;s.uv_smooth='NONE';bpy.ops.object.modifier_apply(modifier='s');me=o.data
n=len(me.vertices);V=np.zeros(3*n,np.float32);me.vertices.foreach_get('co',V);V=V.reshape(-1,3);N=np.zeros(3*n,np.float32);me.vertices.foreach_get('normal',N);N=N.reshape(-1,3)
q=np.zeros(4*len(me.polygons),np.int32);me.loops.foreach_get('vertex_index',q);q=q.reshape(-1,4);t=np.zeros(2*len(me.loops),np.float32);me.uv_layers.active.data.foreach_get('uv',t);t=t.reshape(-1,4,2)
F=np.zeros((n,5),np.float32)
for f in range(5):a=np.zeros(n,np.float32);me.attributes['f%d'%f].data.foreach_get('value',a);F[:,f]=a
WW=np.zeros((n,len(B)),np.float32)
for i in range(len(B)):a=np.zeros(n,np.float32);me.attributes['w%d'%i].data.foreach_get('value',a);WW[:,i]=a
WW/=WW.sum(1,keepdims=True)
np.savez(H_+'alta.npz',P=V,N=N,Q=q,UV=t,F=F,W=WW);print('alta',V.shape,q.shape)
