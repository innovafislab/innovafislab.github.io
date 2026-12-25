# manga.py: la manga de la bata: un tubo de tela que cae sobre el antebrazo (simulación de tela de Blender) → manga.npz (mm, en el marco de la mano con la muñeca recta: el antebrazo va hacia −y)
import bpy,numpy as np,math,sys,time
H_='/home/claude/w/hand/';S=.01 # 1 unidad = 100 mm
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
def malla(n,V,F):
    m=bpy.data.meshes.new(n);m.from_pydata([tuple(v) for v in V],[],F);m.update();o=bpy.data.objects.new(n,m);sc.collection.objects.link(o);return o
# el brazo que va dentro
def ell(s):
    k=np.clip((s-50)/130,0,1.6);return (-4-.035*s,-3-.01*s,26.5+11*k,24.5+11.5*k) # centro x, z y semiejes
def tubo(ss,nt,rf):
    V=[];F=[]
    for s in ss:
        for j in range(nt):
            t=2*math.pi*j/nt;V.append(rf(s,t))
    for i in range(len(ss)-1):
        for j in range(nt):a=i*nt+j;b=i*nt+(j+1)%nt;F.append((a,b,b+nt,a+nt))
    return V,F
def brazo(s,t):cx,cz,a,b=ell(max(s,30));return ((cx+a*math.cos(t))*S,-s*S,(cz+b*math.sin(t))*S)
V,F=tubo(np.linspace(-30,420,60),64,brazo);A=malla('brazo',V,F);cm=A.modifiers.new('c','COLLISION');A.collision.thickness_outer=.012;A.collision.cloth_friction=9;A.collision.damping=.6
NT,NS=100,112;s0,s1=26.,352.;rng=np.random.default_rng(5);ph=rng.uniform(0,6.28,8)
def rm(s):return 45.5+(s-s0)/(s1-s0)*17
def man(s,t):
    cx,cz,_,_=ell(s);r=rm(s)+.5*math.sin(3*t+s*.05+ph[0])+.4*math.sin(5*t-s*.08+ph[1]);return ((cx+3+r*math.cos(t))*S,-s*S,(cz-3+r*math.sin(t))*S)
ss=np.linspace(s0,s1,NS);V,F=tubo(ss,NT,man);M=malla('manga',V,F)
# el extremo de arriba manda: baja un poco hacia la mano y gira, y la tela que sobra hace los pliegues
g=M.vertex_groups.new(name='pin')
for i in range(NS):
    w=max(0,(ss[i]-(s1-26))/26);
    if w>0:g.add(list(range(i*NT,(i+1)*NT)),min(1,w*1.3),'REPLACE')
M.shape_key_add(name='b');k=M.shape_key_add(name='e');CX=ell(s1)
for i in range(NS):
    w=max(0,(ss[i]-(s1-60))/60);w=w*w*(3-2*w)
    if w<=0:continue
    a=math.radians(30)*w
    for j in range(NT):
        v=np.array(V[i*NT+j]);x=v[0]-CX[0]*S;z=v[2]-CX[1]*S;k.data[i*NT+j].co=(CX[0]*S+x*math.cos(a)-z*math.sin(a)+.03*w,v[1]+.62*w,CX[1]*S+x*math.sin(a)+z*math.cos(a))
k.value=0;k.keyframe_insert('value',frame=1);k.value=1;k.keyframe_insert('value',frame=58)
c=M.modifiers.new('t','CLOTH');q=c.settings;q.quality=7;q.mass=.22;q.air_damping=2.2;q.tension_stiffness=q.compression_stiffness=28;q.shear_stiffness=9;q.bending_stiffness=.9;q.tension_damping=q.compression_damping=8;q.shear_damping=8;q.bending_damping=1.2;q.vertex_group_mass='pin';q.pin_stiffness=1
c.collision_settings.collision_quality=3;c.collision_settings.distance_min=.012;c.collision_settings.use_self_collision=True;c.collision_settings.self_distance_min=.010
G=np.array([.82,.08,-.52]);G/=np.linalg.norm(G);sc.gravity=tuple(G*9.81);N=int(sys.argv[-1]) if sys.argv[-1].isdigit() else 95;c.point_cache.frame_start=1;c.point_cache.frame_end=N
t=time.time()
for f in range(1,N+1):sc.frame_set(f)
d=bpy.context.evaluated_depsgraph_get();e=M.evaluated_get(d).to_mesh();P=np.array([v.co for v in e.vertices])/S
np.savez(H_+'manga0.npz',P=P,NT=NT,NS=NS);print('manga',P.shape,P.min(0).round(),P.max(0).round(),'t %.1f'%(time.time()-t))
