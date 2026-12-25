# pesos.py : articulaciones puestas donde la piel tiene sus arrugas y pesos nuevos por difusión de calor (Blender), con los metacarpianos aparte -> hueso.npz
import bpy,numpy as np
from mv import *
m=Mano(corte=.09,hueso=False);H={k:(v if k=='w' else [np.array(x) for x in v]) for k,v in m.H.items()}
# distancia de cada articulación a la punta (mm), por el hueso: por las arrugas del dorso y las proporciones de una mano adulta
A={1:(29.5,57,102),2:(21.5,45,86.5),3:(20.5,48.5,89.5),4:(21.5,46.5,87),5:(17.8,40,70)}
for f,(a,b,c) in A.items():
    L=m.H[f][::-1];cum=np.r_[0,np.cumsum([np.linalg.norm(L[i+1]-L[i]) for i in range(3)])]*1000
    def P(t):
        if t>=cum[-1]:u=N(L[3]-L[2]);return L[3]+u*(t-cum[-1])/1000
        i=np.searchsorted(cum,t)-1;return L[i]+(L[i+1]-L[i])*(t-cum[i])/(cum[i+1]-cum[i])
    H[f]=[P(c),P(b),P(a),L[0]]
# la base del pulgar, en el trapecio: hacia la muñeca y algo hacia la palma
H[1][0]=H[1][0]+.35*((H['w']+m.pal*.004)-H[1][0])*.55
print('metacarpiano del pulgar',np.linalg.norm(H[1][1]-H[1][0])*1000)
w=H['w'];ac=N(H[5][0]-H[2][0])
base={f:w+.016*N(H[f][0]-w)+ac*((f-3.4)*.0085) for f in(2,3,4,5)}
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
me=bpy.data.meshes.new('m');me.from_pydata((m.V*100).tolist(),[],m.F.tolist());me.update();o=bpy.data.objects.new('m',me);S.collection.objects.link(o)
ar=bpy.data.armatures.new('a');ao=bpy.data.objects.new('a',ar);S.collection.objects.link(ao);bpy.context.view_layer.objects.active=ao;bpy.ops.object.mode_set(mode='EDIT')
def hueso(n,a,b):
    e=ar.edit_bones.new(n);e.head=(a*100).tolist();e.tail=(b*100).tolist()
hueso('fa',w+m.e*.12,w+m.e*.004);
for f in(2,3,4,5):hueso(f'm{f}',base[f],H[f][0])
hueso('mc',w,(w+H[3][0])/2)
for f in range(1,6):
    for i in(1,2,3):hueso(f'f{f}-{i}',H[f][i-1],H[f][i] if i<3 else H[f][3])
bpy.ops.object.mode_set(mode='OBJECT')
o.select_set(True);ao.select_set(True);bpy.context.view_layer.objects.active=ao;print(bpy.ops.object.parent_set(type='ARMATURE_AUTO'))
W=np.zeros((len(m.V),17));B=['h']+[f'f{f}-{i}' for f in range(1,6) for i in(1,2,3)]+['fa']
for v in me.vertices:
    for g in v.groups:
        n=o.vertex_groups[g.group].name;W[v.index,0 if n[0]=='m' else B.index(n)]+=g.weight
print('sin peso',(W.sum(1)<1e-6).sum());W/=W.sum(1,keepdims=True)
np.savez('hueso.npz',W=W,**{f'f{f}':np.array(H[f]) for f in range(1,6)},w=w)
