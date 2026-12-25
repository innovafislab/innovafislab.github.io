# malla.py: de la malla base (base.npz) a la jaula de la mano: corta el antebrazo, reparte la piel en dos piezas (dorso y palma) para pintarla, y subdivide una vez. Deja jaula.npz
import bpy,bmesh,sys,json,numpy as np
z=np.load('/home/claude/w/hand/base.npz');P,Q,H,E,B,W=z['P'].copy(),z['Q'],z['H'].copy(),z['E'].copy(),list(z['B']),z['W']
u=lambda v:v/np.linalg.norm(v)
w=H[B.index('wrist.R')].copy()
# marco de la mano: x, del índice al meñique (el pulgar queda en −x); y, hacia los dedos; z, hacia el dorso. Sin reflejos: si el determinante fuera −1, saldría una mano izquierda
i1,l1,m1=[H[B.index('finger%d-1.R'%f)] for f in(2,5,3)];y=u(m1-w);n=-u(np.cross(i1-w,l1-w));x=u(np.cross(y,n));n=u(np.cross(x,y));R=np.stack([x,y,n])
assert (l1-i1)@x>0 and np.linalg.det(R)>.99
print('det',round(float(np.linalg.det(R)),3))
ESC=.955
P=(P-w)@R.T*ESC;H=(H-w)@R.T*ESC;E=(E-w)@R.T*ESC
# uñas: las caras de la lámina de cada dedo y las de su borde libre
UN={1:([858,859,860,861],[856,857]),2:([184,185,186,187,906,907],[182,183]),3:([370,371,372,373,944,945],[368,369]),4:([556,557,558,559,982,983],[554,555]),5:([742,743,744,745,1020,1021],[740,741])}
FN=np.array([np.cross(P[q[2]]-P[q[0]],P[q[3]]-P[q[1]]) for q in Q]);FA=np.linalg.norm(FN,axis=1)/2;FN/=np.linalg.norm(FN,axis=1)[:,None];FC=P[Q].mean(1)
DOR={}
for f,(a,b) in UN.items():
    g=a+b;d=u(E[B.index('finger%d-3.R'%f)]-H[B.index('finger%d-3.R'%f)]);v=u((FN[a]*FA[a][:,None]).sum(0));DOR[f]=u(v-(v@d)*d);print(f,'uña',np.round(DOR[f],2),'eje',np.round(d,2),'ancho y largo',[round(float(np.ptp(P[np.unique(Q[a])]@k)),1) for k in(np.cross(d,DOR[f]),d)])
# caras que se quedan: hasta 56 mm por encima de la muñeca
keep=FC[:,1]>-56
# dorso o palma. En los dedos, por el ángulo alrededor de su eje; en la mano, por hacia dónde mira la cara
fing=np.zeros(len(Q),int);wf=np.stack([W[:,[B.index('finger%d-%d.R'%(f,j)) for j in(1,2,3)]].sum(1) for f in range(1,6)],1);wq=wf[Q].mean(1);fing=np.where(wq.max(1)>.5,wq.argmax(1)+1,0)
dor=FN[:,2]>-.12
for f in range(1,6):
    for k in np.where(fing==f)[0]:
        c=FC[k];b=None
        for j in(3,2,1):
            i=B.index('finger%d-%d.R'%(f,j))
            if (c-H[i])@u(E[i]-H[i])>0 or j==1:b=i;break
        d=u(E[b]-H[b]);r=(c-H[b]);r=r-(r@d)*d;D=u(DOR[f]-(DOR[f]@d)*d);dor[k]=np.degrees(np.arccos(np.clip(u(r)@D,-1,1)))<104
# el pulgar mira a otro lado: su base se decide con su propio dorso
wt=W[:,B.index('finger1-1.R')];kt=(W[Q].mean(1)[:,B.index('finger1-1.R')]>.35)
D1=DOR[1];dor=np.where(kt&(fing==0),FN@u(D1+np.array([0,0,1.]))>-.1,dor)
# se quitan los dientes de la frontera
E2={}
for k,q in enumerate(Q):
    for a in range(4):E2.setdefault(tuple(sorted((int(q[a]),int(q[(a+1)%4])))),[]).append(k)
nb=[[] for _ in Q]
for ks in E2.values():
    if len(ks)==2:nb[ks[0]].append(ks[1]);nb[ks[1]].append(ks[0])
nails={k for a,b in UN.values() for k in a+b}
for _ in range(6):
    new=dor.copy()
    for k in range(len(Q)):
        s=sum(1 if dor[j] else -1 for j in nb[k])
        if s>=2:new[k]=True
        elif s<=-2 and k not in nails:new[k]=False
    dor=new
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
kk=np.where(keep)[0];vs=np.unique(Q[kk]);iv={int(v):n for n,v in enumerate(vs)}
me=bpy.data.meshes.new('m');me.from_pydata([tuple(p) for p in P[vs]],[],[tuple(iv[int(i)] for i in Q[k]) for k in kk]);me.update();o=bpy.data.objects.new('m',me);sc.collection.objects.link(o);bpy.context.view_layer.objects.active=o;o.select_set(True)
for b in range(len(B)):
    g=o.vertex_groups.new(name=B[b])
    for n,v in enumerate(vs):
        if W[v,b]>0:g.add([n],float(W[v,b]),'REPLACE')
a=me.attributes.new('dor','FLOAT','FACE');a.data.foreach_set('value',[float(dor[k]) for k in kk])
ua=me.attributes.new('una','FLOAT','FACE');nu={k:f for f,(p,q) in UN.items() for k in p};nl={k:f+.5 for f,(p,q) in UN.items() for k in q};ua.data.foreach_set('value',[float(nu.get(int(k),nl.get(int(k),0))) for k in kk])
# costuras
ed={tuple(sorted(e.vertices)):e for e in me.edges};fd={}
for q in me.polygons:
    for e in q.edge_keys:fd.setdefault(tuple(sorted(e)),[]).append(q.index)
dv=[float(dor[k]) for k in kk]
for e,ks in fd.items():
    if len(ks)==2 and dv[ks[0]]!=dv[ks[1]]:ed[e].use_seam=True
s=o.modifiers.new('s','SUBSURF');s.levels=1;s.use_limit_surface=False;bpy.ops.object.modifier_apply(modifier='s');me=o.data
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.unwrap(method='MINIMUM_STRETCH',margin=.004,iterations=60);bpy.ops.uv.average_islands_scale();bpy.ops.uv.pack_islands(rotate=True,margin=.006);bpy.ops.object.mode_set(mode='OBJECT')
me=o.data;P1=np.zeros(len(me.vertices)*3);me.vertices.foreach_get('co',P1);P1=P1.reshape(-1,3);Q1=np.array([list(q.vertices) for q in me.polygons]);L=me.uv_layers.active.data;UV=np.array([[L[i].uv[:] for i in q.loop_indices] for q in me.polygons])
W1=np.zeros((len(P1),len(B)))
for v in me.vertices:
    for g in v.groups:W1[v.index,g.group]=g.weight
W1/=W1.sum(1,keepdims=True)
rd=lambda n:np.array([d.value for d in me.attributes[n].data])
np.savez('/home/claude/w/hand/jaula.npz',P=P1,Q=Q1,UV=UV,W=W1,dor=rd('dor'),una=rd('una'),H=H,E=E,B=np.array(B),par=z['par'],DOR=np.array([DOR[f] for f in range(1,6)]))
print('jaula',P1.shape,Q1.shape,'uv',UV.min((0,1)),UV.max((0,1)))
from PIL import Image,ImageDraw
im=Image.new('RGB',(1100,1100),(255,255,255));dr=ImageDraw.Draw(im);dq=rd('dor');nq=rd('una')
for q in range(len(Q1)):
    c=(236,205,185) if dq[q]>.5 else (190,215,235)
    if nq[q]>0:c=(250,170,150)
    dr.polygon([(t[0]*1100,1100-t[1]*1100) for t in UV[q]],fill=c,outline=(120,120,120))
im.save('/tmp/res/uv.png')
