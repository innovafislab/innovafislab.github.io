# manga2.py [fotogramas]: la manga de la bata, de la muñeca al hombro, con el codo algo doblado: un tubo de tela que cae sobre el brazo (simulación de tela de Blender) → manga2.npz. En mm y en los ejes de la manga: el antebrazo, hacia −y desde la muñeca (0,0,0); z, arriba; el codo dobla hacia +x (y un poco hacia arriba)
import bpy,numpy as np,math,sys,time,os
PV=lambda k,d:float(os.environ.get(k,d));SAL=os.environ.get('SAL','manga2.npz')
S_='/home/claude/w/hand/sti/';S=.01
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
AL_=18.
LC,RCO,BE,AL=250.,60.,math.radians(27),math.radians(AL_) # el codo: a 250 mm de la muñeca, con el eje curvado en un radio de 60/BE; BE: lo que dobla; AL: hacia arriba
dB=np.array([math.cos(AL),0,math.sin(AL)]) # hacia dónde dobla
def eje(s,b):
    # punto y marco del eje del brazo a s mm de la muñeca, con el codo doblado b: a lo largo (t) y dos direcciones de lado (u hacia el codo doblado, v)
    L=2*RCO;s0=LC-RCO;Y=np.array([0,-1.,0]);V=np.cross(Y,dB)
    if s<=s0:a=0;p=Y*s
    elif s>=s0+L:a=b;R=L/max(b,1e-6);p=Y*s0+(Y*math.sin(a)+dB*(1-math.cos(a)))*R if b>1e-4 else Y*(s0+L);p=p+(Y*math.cos(a)+dB*math.sin(a))*(s-s0-L)
    else:
        a=b*(s-s0)/L
        if b<1e-4:p=Y*s
        else:R=L/b;p=Y*s0+(Y*math.sin(a)+dB*(1-math.cos(a)))*R
    t=Y*math.cos(a)+dB*math.sin(a);U=-Y*math.sin(a)+dB*math.cos(a);return p,t,U,V
def malla(n,V,F):m=bpy.data.meshes.new(n);m.from_pydata([tuple(v) for v in V],[],F);m.update();o=bpy.data.objects.new(n,m);sc.collection.objects.link(o);return o
def caras(ns,nt):return [(i*nt+j,i*nt+(j+1)%nt,(i+1)*nt+(j+1)%nt,(i+1)*nt+j) for i in range(ns-1) for j in range(nt)]
def rb(s):
    # el brazo, con un jersey debajo de la bata: semiejes
    k=np.interp(s,[-40,20,60,150,230,262,330,460,620],[0,.05,.25,.75,.95,1.02,1.05,1.12,1.18]);return 28+18*k,25.5+18.5*k
def tubo(ss,nt,b,rf,off=(0,0)):
    V=[]
    for i,s in enumerate(ss):
        p,t,U,W=eje(s,b)
        for j in range(nt):a=2*math.pi*j/nt;x,y=rf(s,a);V.append((p+U*(x+off[0])+W*(y+off[1]))*S)
    return V
def brazo(s,a):x,y=rb(s);return x*math.cos(a),y*math.sin(a)
sb=np.linspace(-34,716,107);A=malla('brazo',tubo(sb,56,0,brazo),caras(107,56));A.shape_key_add(name='b');
NK=8;KA=[]
for q in range(1,NK+1):
    k=A.shape_key_add(name='k%d'%q);V=tubo(sb,56,BE*q/NK,brazo)
    for i,v in enumerate(V):k.data[i].co=tuple(v)
    KA.append(k)
F0,F1=14,58 # el codo se dobla entre estos dos fotogramas
def anima(K):
    # pasa de una forma a la siguiente
    for q,k in enumerate(K):
        a=F0+(F1-F0)*q/NK;b=F0+(F1-F0)*(q+1)/NK
        for f,v in((1,0),(a,0),(b,1)):k.value=v;k.keyframe_insert('value',frame=f)
        if q<NK-1:k.value=0;k.keyframe_insert('value',frame=F0+(F1-F0)*(q+2)/NK)
    for k in K:
        try:
            for c in k.id_data.animation_data.action.fcurves:
                for p in c.keyframe_points:p.interpolation='LINEAR'
        except Exception:pass
anima(KA)
cm=A.modifiers.new('c','COLLISION');A.collision.thickness_outer=.012;A.collision.cloth_friction=PV('FR',7);A.collision.damping=.6
NT,NS=int(PV('NT',112)),int(PV('NS',196));s0,s1=PV('S0',104),PV('S0',104)+586.;rng=np.random.default_rng(11);ph=rng.uniform(0,6.28,8)
def rm(s):return np.interp(s-s0,[0,90,220,310,592],[PV('R0',41),45.5,53.5,56.5,63])
CA=PV('CA',8.) # lo que cuelga la boca de la manga
sV=1 if eje(0,0)[3][2]>0 else -1 # V mira hacia arriba (1) o hacia abajo
def man(s,a):
    r=rm(s)+.5*math.sin(3*a+s*.05+ph[0])+.4*math.sin(5*a-s*.08+ph[1])+.35*math.sin(2*a+s*.021+ph[2]);k=np.interp(s-s0,[0,110],[1,0.35]);w=math.radians(AL_);return r*math.cos(a)-CA*k*math.sin(w),r*math.sin(a)-sV*CA*k*math.cos(w)
OFF=(1.5,3.0) # cuelga un poco (V mira hacia abajo o hacia arriba según el codo; se corrige con la gravedad)
ss=np.linspace(s0,s1,NS);M=malla('manga',tubo(ss,NT,0,man),caras(NS,NT));g=M.vertex_groups.new(name='pin')
for i in range(NS):
    w=max(0,(ss[i]-(s1-30))/30)
    if w>0:g.add(list(range(i*NT,(i+1)*NT)),min(1,w*1.3),'REPLACE')
    elif ss[i]<s0+12 and PV('PU',0)>0:g.add(list(range(i*NT,(i+1)*NT)),PV('PU',0),'REPLACE')
gs=M.vertex_groups.new(name='sh');gd=M.vertex_groups.new(name='do')
for i in range(NS):
    a=float(np.interp(ss[i]-s0,[0,22,65],[1,1,0]));b=1. if ss[i]-s0<22 else 0.
    if a>0:gs.add(list(range(i*NT,(i+1)*NT)),a,'REPLACE')
    if b>0:gd.add(list(range(i*NT,(i+1)*NT)),b,'REPLACE')
M.shape_key_add(name='b');KM=[]
AP,GI=PV('AP',44),math.radians(PV('GI',24)) # la tela que sobra: el extremo de arriba baja AP mm hacia la mano y gira
for q in range(1,NK+1):
    k=M.shape_key_add(name='k%d'%q);b=BE*q/NK;f=q/NK
    for i in range(NS):
        w=max(0,(ss[i]-(s1-90))/90);w=w*w*(3-2*w);p,t,U,W=eje(ss[i]-AP*w*f,b);gi=GI*w*f
        for j in range(NT):a=2*math.pi*j/NT;x,y=man(ss[i],a);k.data[i*NT+j].co=tuple((p+U*(x*math.cos(gi)-y*math.sin(gi))+W*(x*math.sin(gi)+y*math.cos(gi)))*S)
    KM.append(k)
anima(KM)
c=M.modifiers.new('t','CLOTH');q=c.settings;q.quality=8;q.mass=.20;q.air_damping=2.4;q.tension_stiffness=q.compression_stiffness=30;q.shear_stiffness=10;q.bending_model='ANGULAR';q.bending_stiffness=PV('BS',.75);q.shrink_min=PV('SH',0);q.shrink_max=0;q.vertex_group_shrink='sh';q.vertex_group_bending='do';q.bending_stiffness_max=PV('BM',60);q.vertex_group_structural_stiffness='do';q.tension_stiffness_max=q.compression_stiffness_max=60;q.tension_damping=q.compression_damping=8;q.shear_damping=8;q.bending_damping=1.0;q.vertex_group_mass='pin';q.pin_stiffness=1
c.collision_settings.collision_quality=3;c.collision_settings.distance_min=.012;c.collision_settings.use_self_collision=True;c.collision_settings.self_distance_min=.010
el=math.radians(12);G=np.array([0,math.sin(el),-math.cos(el)]);sc.gravity=tuple(G*9.81*PV('GR',.6));N=int(sys.argv[-1]) if sys.argv[-1].isdigit() else 120;c.point_cache.frame_start=1;c.point_cache.frame_end=N
t=time.time()
for f in range(1,N+1):
    sc.frame_set(f)
    if f in(60,90) or f==N:
        d=bpy.context.evaluated_depsgraph_get();e=M.evaluated_get(d).to_mesh();P=np.array([v.co for v in e.vertices])/S;np.savez(S_+SAL,P=P,NT=NT,NS=NS,ss=ss,f=f);print('f',f,'t %.0f'%(time.time()-t),P.min(0).round(),P.max(0).round(),flush=True)
d=bpy.context.evaluated_depsgraph_get();e=A.evaluated_get(d).to_mesh();PB=np.array([v.co for v in e.vertices])/S;np.savez(S_+'brazo2.npz',P=PB,NT=56,NS=107)
