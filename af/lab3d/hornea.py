# hornea.py [carpeta] [muestras] : fotografía cada cara de la versión ligera de modelo.py (lo que se ve en ella desde el sitio de la mesa) y lo deja todo en una sola imagen, luz.exr, con dónde está cada trozo en trozos.json. VAR=2: solo el suelo con la isla C corrida
# Se hace al doble de tamaño y luego se reduce, para que los bordes salgan suaves. SS: cuántas veces mayor; FI: para probar, cuántos puntos por metro respecto a los de modelo.py
# Después, empaca.py escribe common/lab3d_d.js. Con un python que tenga bpy (pip install bpy); con dos núcleos, una media hora
import sys,os,json,time
A=sys.argv[1:];SAL=A[0] if A else '/home/claude/w/l3d';SPP=int(A[1]) if len(A)>1 else 12;SS=int(os.environ.get('SS','2'));FI=float(os.environ.get('FI','1'));os.makedirs(SAL,exist_ok=True)
AQ=os.path.dirname(os.path.abspath(__file__));sys.argv=['x'];exec(compile(open(AQ+'/modelo.py',encoding='utf8').read(),'modelo.py','exec'),globals())
import numpy as np
TODO=[p for p in PCH if p['de'] is None]
for m in MOL.values():
    for p in m['P']:
        if p['de'] is None:p['W']=[m['M']@v for v in p['V']];TODO.append(p)
for p in TODO:p.setdefault('W',p['V'])
if FI!=1:
    for p in TODO:p['w'],p['h']=max(2,round(p['w']*FI)),max(2,round(p['h']*FI))
# ---------------- a cada parche, su sitio en la imagen: el hueco en el que mejor encaja (rectángulos máximos), con MG puntos libres alrededor
MG,AN=3,2048
def coloca(P,H):
    F=[(0,0,AN,H)];alt=0
    for p in sorted(P,key=lambda p:(-max(p['w'],p['h']),-min(p['w'],p['h']))):
        w,h=p['w']+2*MG,p['h']+2*MG;b=None
        for x,y,W_,H_ in F:
            if W_>=w and H_>=h:
                q=(y+h,x) if h>40 else (min(W_-w,H_-h),y)
                if b is None or q<b[0]:b=(q,x,y)
        if b is None:return None
        _,x,y=b;p['x'],p['y']=x+MG,y+MG;alt=max(alt,y+h);N=[]
        for f in F:
            X,Y,W_,H_=f
            if x>=X+W_ or x+w<=X or y>=Y+H_ or y+h<=Y:N.append(f);continue
            if x>X:N.append((X,Y,x-X,H_))
            if x+w<X+W_:N.append((x+w,Y,X+W_-x-w,H_))
            if y>Y:N.append((X,Y,W_,y-Y))
            if y+h<Y+H_:N.append((X,y+h,W_,Y+H_-y-h))
        F=[f for i,f in enumerate(N) if not any(j!=i and g[0]<=f[0] and g[1]<=f[1] and g[0]+g[2]>=f[0]+f[2] and g[1]+g[3]>=f[1]+f[3] and (g!=f or j<i) for j,g in enumerate(N))]
    return alt
T0=[p for p in TODO if p.get('g')!='F2'];s0=sum((p['w']+2*MG)*(p['h']+2*MG) for p in T0);J=SAL+'/trozos.json'
if VAR==1:
    # el suelo de la otra disposición (F2) lleva el mismo tamaño que este: se le guarda el sitio
    f1=next(p for p in TODO if p.get('g')=='F1');f2=dict(w=f1['w'],h=f1['h']);al=coloca(T0+[f2],16384);ALT=(al+15)//16*16;print('parches',len(TODO),'imagen',AN,'x',ALT,'ocupado %.0f %%'%(100*s0/AN/ALT))
    json.dump(dict(an=AN,al=ALT,f2=[f2['x'],f2['y'],f2['w'],f2['h']],p=[[p['x'],p['y'],p['w'],p['h']] for p in TODO]),open(J,'w'))
else:
    q=json.load(open(J))['f2'];TODO=[p for p in TODO if p.get('g')=='F2'];TODO[0].update(x=MG,y=MG,w=q[2],h=q[3]);AN,ALT=q[2]+2*MG,q[3]+2*MG # en una imagen aparte, de su tamaño
# ---------------- la malla ligera, la jaula (la misma, separada de cada cara la distancia e: de ahí salen los rayos) y la imagen
IM=bpy.data.images.new('luz',AN*SS,ALT*SS,alpha=False,float_buffer=True);IM.colorspace_settings.name='Non-Color'
ML=bpy.data.materials.new('ligera');ML.use_nodes=True;nt=ML.node_tree;ti=nt.nodes.new('ShaderNodeTexImage');ti.image=IM;nt.nodes.active=ti
HI=[o for o in S.objects if o.type=='MESH'];V=[];VJ=[];F=[];U=[]
for p in TODO:
    o=len(V);W_=p['W'];n=[Vector((0,0,0)) for _ in W_]
    for a,b_,c in p['F']:
        k=(W_[b_]-W_[a]).cross(W_[c]-W_[a])
        for i in(a,b_,c):n[i]+=k
    V+=[tuple(v) for v in W_];VJ+=[tuple(v+m.normalized()*p['e']) for v,m in zip(W_,n)]
    for f in p['F']:F.append([o+i for i in f]);U+=[((p['x']+p['ST'][i][0]*p['w'])/AN,1-(p['y']+(1-p['ST'][i][1])*p['h'])/ALT) for i in f]
def malla_(n,V):
    me=bpy.data.meshes.new(n);me.from_pydata(V,[],F);uv=me.uv_layers.new(name='u');uv.data.foreach_set('uv',[c for u in U for c in u]);me.materials.append(ML);o=bpy.data.objects.new(n,me);S.collection.objects.link(o);return o
LG=malla_('ligera',V);JA=malla_('jaula',VJ);JA.hide_render=True
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);S.collection.objects.link(co);S.camera=co;co.location=(0,-.7,1.62) if VAR==1 else (0,Y0+2.6,1.62) # desde donde se mira la mesa: los brillos, los que se ven desde ahí
C.samples=SPP;C.use_denoising=False;C.use_adaptive_sampling=False;b=r.bake;b.use_selected_to_active=True;b.use_clear=False;b.margin=0;b.max_ray_distance=0;b.view_from='ACTIVE_CAMERA';b.target='IMAGE_TEXTURES'
for k in('use_pass_direct','use_pass_indirect','use_pass_diffuse','use_pass_glossy','use_pass_transmission','use_pass_emit'):setattr(b,k,True)
b.use_cage=True;b.cage_object=JA;t0=time.time();bpy.ops.object.select_all(action='DESELECT')
for h in HI:h.select_set(True)
LG.select_set(True);bpy.context.view_layer.objects.active=LG;bpy.ops.object.bake(type='COMBINED')
a=np.empty(AN*SS*ALT*SS*4,np.float32);IM.pixels.foreach_get(a);np.save(SAL+('/luz.npy' if VAR==1 else '/luz2.npy'),a.reshape(ALT*SS,AN*SS,4)[::-1,:,:3]);print('hecho',round(time.time()-t0),'s')
