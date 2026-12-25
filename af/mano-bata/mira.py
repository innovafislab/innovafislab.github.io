# mira.py vista… : la mano con su piel, con luz de verdad, para juzgarla. POSE=archivo.npy (vértices de alta.npz ya en su postura)
import bpy,sys,os,math,numpy as np
from mathutils import Vector
H_='/home/claude/w/hand/';z=np.load(H_+'alta.npz');P,Q,UV=z['P'],z['Q'],z['UV']
if os.environ.get('POSE'):P=np.load(os.environ['POSE'])
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;S=.01
me=bpy.data.meshes.new('m');me.from_pydata([tuple(v) for v in P*S],[],[tuple(int(i) for i in q) for q in Q]);me.update();l=me.uv_layers.new(name='uv');l.data.foreach_set('uv',UV.reshape(-1))
for q in me.polygons:q.use_smooth=True
o=bpy.data.objects.new('m',me);sc.collection.objects.link(o)
m=bpy.data.materials.new('p');m.use_nodes=True;k=m.node_tree;b=k.nodes['Principled BSDF']
def im(f,cs):
    t=k.nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(H_+f);t.image.colorspace_settings.name=cs;t.interpolation='Cubic';return t
c=im('piel_c.png','sRGB');r=im('piel_r.png','Non-Color');n=im('piel_n.png','Non-Color');nm=k.nodes.new('ShaderNodeNormalMap');nm.inputs[0].default_value=float(os.environ.get('NM','1'));k.links.new(n.outputs[0],nm.inputs[1]);k.links.new(c.outputs[0],b.inputs['Base Color']);k.links.new(r.outputs[0],b.inputs['Roughness']);k.links.new(nm.outputs[0],b.inputs['Normal'])
b.inputs['Subsurface Weight'].default_value=.45;b.inputs['Subsurface Radius'].default_value=(1.,.32,.16);b.inputs['Subsurface Scale'].default_value=.022;b.inputs['Specular IOR Level'].default_value=.42;me.materials.append(m)
if os.environ.get('TACO'):
    from mathutils import Matrix
    q=np.load(os.environ['TACO']);p_,f_=q['p'],q['f'];f_=f_-(f_@p_)*p_;f_/=np.linalg.norm(f_);l_=np.cross(p_,f_);md='mando' in q and bool(q['mando']);w_=float(q['w'])
    # la pieza: su eje z sale hacia la mano, inclinado TAU grados respecto de los dedos
    ta=np.radians(float(os.environ.get('TAU','25')));z_=-np.cos(ta)*f_-np.sin(ta)*l_;x_=np.cross(p_,z_);M_=Matrix(((x_[0],p_[0],z_[0],0),(x_[1],p_[1],z_[1],0),(x_[2],p_[2],z_[2],0),(0,0,0,1)));M_.translation=Vector(q['c']*S+z_*(-2 if md else 3)*S)
    if md:bpy.ops.mesh.primitive_cylinder_add(radius=.5,depth=1,vertices=64);dm=(w_,w_,23)
    else:bpy.ops.mesh.primitive_cube_add(size=1);dm=(38 if w_>20 else 10.6,w_,16 if w_>20 else 28)
    t_=bpy.context.object;t_.matrix_world=M_@Matrix.Diagonal((dm[0]*S,dm[1]*S,dm[2]*S,1));mt=bpy.data.materials.new('t');mt.use_nodes=True;mt.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.03,.03,.035,1) if md else (.35,.02,.03,1);t_.data.materials.append(mt)
    # la cámara de la práctica: el eje x del laboratorio, a lo largo de la pinza; el panel, inclinado PAN grados hacia arriba (0: de pie; 90: tumbado); a EL grados de altura
    pn=np.radians(float(os.environ.get('PAN','0')));el=np.radians(32);up=lambda a:np.cos(a)*z_+np.sin(a)*x_  # dirección a 'a' grados por encima de la normal del panel
    global_cam=up(el-pn)
W=bpy.data.worlds.new('w');sc.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=(.80,.86,.95,1);W.node_tree.nodes['Background'].inputs[1].default_value=.42
def sol(d,e,t,col=(1,1,1),at=(0,1,0)):
    l=bpy.data.lights.new('s','AREA');l.energy=e;l.size=t;l.color=col;q=bpy.data.objects.new('s',l);sc.collection.objects.link(q);q.location=Vector(at)+Vector(d);q.rotation_euler=(-Vector(d)).to_track_quat('-Z','Y').to_euler()
sol((-4.5,1.2,3.6),330,2.6,(1,.985,.95));sol((3.5,3,2.5),70,3,(.9,.95,1))
sc.render.engine='CYCLES';sc.cycles.samples=int(os.environ.get('MU','40'));sc.cycles.use_denoising=True;A=int(os.environ.get('AN','760'));sc.render.resolution_x=A;sc.render.resolution_y=A;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast';sc.view_settings.exposure=.35
ca=bpy.data.cameras.new('c');ca.lens=85;co=bpy.data.objects.new('c',ca);sc.collection.objects.link(co);sc.camera=co
# punto al que mira (mm), dirección desde la que se mira y distancia
VI={'dorso':((0,75,0),(-.15,-.35,1),8.6),'dedos':((0,140,-15),(-.35,.35,1),4.0),'pulgar':((-55,70,-30),(-1,.25,.35),4.6),'indice':((-33,160,-25),(-.3,.5,1),1.9),'palma':((0,75,0),(.1,.2,-1),8.6),'uñapul':((-68,88,-50),(-1,.15,.3),1.7),'nudillos':((0,100,0),(-.4,-.6,.8),4.2),'pz1':((-30,95,-40),(-1,.35,.45),5.2),'pz2':((-30,95,-40),(-.3,.5,1),5.2),'pz3':((-30,95,-40),(-.5,1,-.1),5.2),'pz4':((-30,95,-40),(-.6,-.5,.7),6.2)}
if os.environ.get('TACO'):VI['cam']=((tuple((q['c']+np.array([10,-28,30])))),tuple(global_cam),6.4)
if os.environ.get('VI'):VI.update(eval(os.environ['VI']))
for v in sys.argv[1:]:
    t,d,D=VI[v];d=Vector(d).normalized();co.location=Vector(t)*S+d*D;co.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler()
    if v=='cam':
        r_=Vector(p_);u_=d.cross(r_);r_=u_.cross(d);co.rotation_euler=Matrix(((r_[0],u_[0],d[0]),(r_[1],u_[1],d[1]),(r_[2],u_[2],d[2]))).to_euler();sc.render.filepath='/tmp/res/m_%s.png'%v;bpy.ops.render.render(write_still=True)
