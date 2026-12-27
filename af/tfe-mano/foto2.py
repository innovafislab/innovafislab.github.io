# foto2.py caso.npz prefijo "vx,vy,vz;..." lado muestras [R] : como foto.py, sin texturas (rápida)
import bpy,numpy as np,sys,mathutils
from mathutils import Vector
a=sys.argv[1:];d=np.load(a[0]);v,f=d['v'],d['f'];pre=a[1];lado=int(a[3]);R=float(a[5]) if len(a)>5 else .085
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
def malla(n,v,f,sub=0,col=(.8,.55,.45),ru=.5,sm=True):
    me=bpy.data.meshes.new(n);me.from_pydata(v.tolist(),[],[[int(x) for x in q] if len(set(q.tolist()))==len(q) else list(dict.fromkeys(int(x) for x in q)) for q in f]);me.update();o=bpy.data.objects.new(n,me);S.collection.objects.link(o)
    for p in me.polygons:p.use_smooth=sm
    if sub:s=o.modifiers.new('s','SUBSURF');s.levels=s.render_levels=sub
    m=bpy.data.materials.new(n);m.use_nodes=True;x=m.node_tree.nodes['Principled BSDF'];x.inputs['Base Color'].default_value=(*col,1);x.inputs['Roughness'].default_value=ru;me.materials.append(m);return o
malla('mano',v,f,1)
for i in range(int(d['np'])):malla(f'p{i}',d[f'pv{i}'],d[f'pf{i}'],0,[float(k) for k in d[f'pc{i}']],.3,False)
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.85,.9,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.6
S.render.engine='CYCLES';S.cycles.device='CPU';S.cycles.samples=int(a[4]);S.cycles.use_denoising=True;S.cycles.max_bounces=2;S.render.resolution_x=S.render.resolution_y=lado;S.view_settings.view_transform='Standard'
C=Vector(d['mira']) if 'mira' in d else Vector((0,0,0));cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);S.collection.objects.link(co);S.camera=co;cam.lens=85;cam.clip_start=.002
L=bpy.data.lights.new('l','AREA');lo=bpy.data.objects.new('l',L);S.collection.objects.link(lo);L.energy=2.6*(R/.12)**2;L.size=.35
def look(ob,p,t):e=(Vector(t)-Vector(p)).normalized();ob.location=p;ob.rotation_euler=e.to_track_quat('-Z','Y').to_euler()
def camara(p,t):
    e=(Vector(p)-Vector(t)).normalized();u=Vector((0,1,0))
    if abs(e.dot(u))>.97:u=Vector((0,0,-1))
    x=u.cross(e).normalized();y=e.cross(x);M=mathutils.Matrix((x,y,e)).transposed().to_4x4();M.translation=Vector(p);co.matrix_world=M
for i,t in enumerate(a[2].split(';')):
    q=Vector([float(x) for x in t.split(',')]).normalized();camara(C+q*R*6.,C);look(lo,C+(q*.7+Vector((-.9,1.3,.5)))*R*4,C);S.render.filepath=f'/tmp/{pre}{i}.png';bpy.ops.render.render(write_still=True)
