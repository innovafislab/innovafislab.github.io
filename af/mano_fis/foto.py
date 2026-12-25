# foto.py caso.npz prefijo "vx,vy,vz;..." lado muestras [R] : la mano con la pieza, en el sitio en que va a estar (x, eje de la pieza)
import bpy,numpy as np,sys
from mathutils import Vector
a=sys.argv[1:];d=np.load(a[0]);v,f,uv=d['v'],d['f'],d['uv'];pre=a[1];lado=int(a[3]);R=float(a[5]) if len(a)>5 else .085
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
def malla(n,v,f,uv=None,sub=0):
    me=bpy.data.meshes.new(n);me.from_pydata(v.tolist(),[],f.tolist())
    if uv is not None:l=me.uv_layers.new(name='u');l.uv.foreach_set('vector',(uv-np.array([2.,0.])).reshape(-1).astype(np.float32))
    me.update();o=bpy.data.objects.new(n,me);S.collection.objects.link(o)
    for p in me.polygons:p.use_smooth=True
    if sub:s=o.modifiers.new('s','SUBSURF');s.levels=s.render_levels=sub
    return o,me
o,me=malla('mano',v,f,uv,2)
T='/home/claude/w/mano/vit/';mt=bpy.data.materials.new('c');mt.use_nodes=True;n=mt.node_tree;b=n.nodes['Principled BSDF']
def im(x,c):
    q=n.nodes.new('ShaderNodeTexImage');q.image=bpy.data.images.load(T+x);q.image.colorspace_settings.name=c;return q
c=im('col_1003.exr','Linear Rec.709');h=im('alt_1003.exr','Non-Color');r=im('rug_1003.exr','Non-Color');bu=n.nodes.new('ShaderNodeBump');bu.inputs['Distance'].default_value=.010;bu.inputs['Strength'].default_value=1.
n.links.new(c.outputs[0],b.inputs['Base Color']);n.links.new(h.outputs[0],bu.inputs['Height']);n.links.new(bu.outputs[0],b.inputs['Normal']);n.links.new(r.outputs[0],b.inputs['Roughness'])
b.inputs['Subsurface Weight'].default_value=1.;b.inputs['Subsurface Radius'].default_value=(1.,.35,.2);b.inputs['Subsurface Scale'].default_value=.0022;me.materials.append(mt)
for i in range(int(d['np'])):
    q,mq=malla(f'p{i}',d[f'pv{i}'],d[f'pf{i}']);m=bpy.data.materials.new(f'p{i}');m.use_nodes=True;x=m.node_tree.nodes['Principled BSDF'];x.inputs['Base Color'].default_value=(*[float(k) for k in d[f'pc{i}']],1);x.inputs['Roughness'].default_value=.25;mq.materials.append(m)
    for p in mq.polygons:p.use_smooth=False
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.85,.9,1,1);w.node_tree.nodes['Background'].inputs[1].default_value=.75
S.render.engine='CYCLES';S.cycles.device='CPU';S.cycles.samples=int(a[4]);S.cycles.use_denoising=True;S.render.resolution_x=S.render.resolution_y=lado;S.view_settings.view_transform='Standard'
C=Vector(d['mira']) if 'mira' in d else Vector((0,0,0))
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);S.collection.objects.link(co);S.camera=co;cam.lens=85;cam.clip_start=.002
L=bpy.data.lights.new('l','AREA');lo=bpy.data.objects.new('l',L);S.collection.objects.link(lo);L.energy=2.6*(R/.12)**2;L.size=.35
def look(ob,p,t):
    e=(Vector(t)-Vector(p)).normalized();ob.location=p;ob.rotation_euler=e.to_track_quat('-Z','Y').to_euler()
def camara(p,t):                                                    # y es la vertical
    e=(Vector(p)-Vector(t)).normalized();u=Vector((0,1,0))
    if abs(e.dot(u))>.97:u=Vector((0,0,-1))
    x=u.cross(e).normalized();y=e.cross(x);import mathutils;M=mathutils.Matrix((x,y,e)).transposed().to_4x4();M.translation=Vector(p);co.matrix_world=M
for i,t in enumerate(a[2].split(';')):
    q=Vector([float(x) for x in t.split(',')]).normalized();camara(C+q*R*6.,C);look(lo,C+(q*.7+Vector((-.9,1.3,.5)))*R*4,C);S.render.filepath=f'/tmp/{pre}{i}.png';bpy.ops.render.render(write_still=True)
