# escena.py: monta la figura en Blender y la retrata. Uso: python escena.py salida.png ancho alto muestras [vista] [pelo.npz]
import bpy,sys,numpy as np,math,os
from mathutils import Vector
T='/home/claude/w/far/npm2/package/assets/textures/';D=np.load('/home/claude/w/far/'+os.environ.get('CUERPO','cuerpo.npz'))
sal,W,H,N=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]);VI=sys.argv[5] if len(sys.argv)>5 else 'busto';PELO=sys.argv[6] if len(sys.argv)>6 else None
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
X=lambda v:np.c_[v[:,0],-v[:,2],v[:,1]] # y arriba -> z arriba; mira hacia -y
def malla(n,v,f,fu,uv,quita=None,suave=True,sub=1):
    if quita is not None and len(quita):
        q=np.zeros(len(v),bool);q[quita[quita<len(v)]]=1;k=~q[f].all(1);f,fu=f[k],fu[k]
    m=bpy.data.meshes.new(n);m.from_pydata(X(v).tolist(),[],f.tolist());u=m.uv_layers.new(name='UV');u.data.foreach_set('uv',uv[fu.ravel()].astype(np.float32).ravel());m.validate();m.update()
    if suave:m.polygons.foreach_set('use_smooth',[True]*len(m.polygons))
    o=bpy.data.objects.new(n,m);sc.collection.objects.link(o)
    if sub:s=o.modifiers.new('s','SUBSURF');s.levels=s.render_levels=sub
    return o
def nodo(mt):mt.use_nodes=True;nt=mt.node_tree;return nt,nt.nodes,nt.links
def imagen(ns,f,cs='sRGB'):i=ns.new('ShaderNodeTexImage');i.image=bpy.data.images.load(T+f,check_existing=True);i.image.colorspace_settings.name=cs;return i
# ---------- piel
def piel():
    m=bpy.data.materials.new('piel');nt,ns,ln=nodo(m);b=ns['Principled BSDF'];im=imagen(ns,'skin_old_caucasian_male_bare.jpg')
    i2=imagen(ns,'skin_old_caucasian_male.jpg');mx=ns.new('ShaderNodeMix');mx.data_type='RGBA';mx.inputs[0].default_value=.55;ln.new(im.outputs['Color'],mx.inputs[6]);ln.new(i2.outputs['Color'],mx.inputs[7]);hs=ns.new('ShaderNodeHueSaturation');hs.inputs['Saturation'].default_value=.88;hs.inputs['Value'].default_value=.86;ln.new(mx.outputs[2],hs.inputs['Color']);ln.new(hs.outputs['Color'],b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=.46;b.inputs['Specular IOR Level'].default_value=.42;b.inputs['Subsurface Weight'].default_value=.18;b.inputs['Subsurface Radius'].default_value=(1.,.35,.18);b.inputs['Subsurface Scale'].default_value=.006
    # relieve: arrugas del propio color y poros
    bw=ns.new('ShaderNodeRGBToBW');ln.new(im.outputs['Color'],bw.inputs['Color']);nz=ns.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=900;nz.inputs['Detail'].default_value=3
    tc=ns.new('ShaderNodeTexCoord');ln.new(tc.outputs['Object'],nz.inputs['Vector'])
    b1=ns.new('ShaderNodeBump');b1.inputs['Strength'].default_value=.55;b1.inputs['Distance'].default_value=.0035;ln.new(bw.outputs['Val'],b1.inputs['Height']);b2=ns.new('ShaderNodeBump');b2.inputs['Strength'].default_value=.16;b2.inputs['Distance'].default_value=.0006;ln.new(nz.outputs['Fac'],b2.inputs['Height']);ln.new(b1.outputs['Normal'],b2.inputs['Normal']);ln.new(b2.outputs['Normal'],b.inputs['Normal'])
    return m
C=malla('cuerpo',D['cv'],D['cf'],D['cfu'],D['cuv'],D['trajed'],sub=2);C.data.materials.append(piel())
def simple(n,col,ro,**k):
    m=bpy.data.materials.new(n);nt,ns,ln=nodo(m);b=ns['Principled BSDF'];b.inputs['Base Color'].default_value=(*col,1);b.inputs['Roughness'].default_value=ro
    for a,v in k.items():b.inputs[a].default_value=v
    return m
# ---------- ojos
def ojo():
    m=bpy.data.materials.new('ojo');nt,ns,ln=nodo(m);b=ns['Principled BSDF'];im=imagen(ns,'eyes_grey.png');hs=ns.new('ShaderNodeHueSaturation');hs.inputs['Value'].default_value=.80;hs.inputs['Saturation'].default_value=1.05;ln.new(im.outputs['Color'],hs.inputs['Color']);ln.new(hs.outputs['Color'],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.05;b.inputs['Coat Weight'].default_value=1.;b.inputs['Coat Roughness'].default_value=.02;
    fr=ns.new('ShaderNodeFresnel');fr.inputs['IOR'].default_value=1.38;tr=ns.new('ShaderNodeBsdfTransparent');gl=ns.new('ShaderNodeBsdfGlossy');gl.inputs['Roughness'].default_value=.03;m1=ns.new('ShaderNodeMixShader');ln.new(fr.outputs[0],m1.inputs[0]);ln.new(tr.outputs[0],m1.inputs[1]);ln.new(gl.outputs[0],m1.inputs[2]);m2=ns.new('ShaderNodeMixShader');ln.new(im.outputs['Alpha'],m2.inputs[0]);ln.new(m1.outputs[0],m2.inputs[1]);ln.new(b.outputs[0],m2.inputs[2]);ln.new(m2.outputs[0],ns['Material Output'].inputs['Surface']);b.inputs['Coat Weight'].default_value=0.;b.inputs['Roughness'].default_value=.25;return m
O=malla('ojo',D['ojov'],D['ojof'],D['ojofu'],D['ojouv'],sub=1);O.data.materials.append(ojo())
def pelillo(n,f,k):
    m=bpy.data.materials.new(n);nt,ns,ln=nodo(m);b=ns['Principled BSDF'];im=imagen(ns,f);b.inputs['Base Color'].default_value=(*k,1);b.inputs['Roughness'].default_value=.6;ln.new(im.outputs['Alpha'],b.inputs['Alpha']);return m
for n,f,k in(('ceja','eyebrows_eyebrow010.png',(.16,.13,.105)),('pest','eyelashes_eyelashes01.png',(.05,.04,.03))):
    o=malla(n,D[n+'v'],D[n+'f'],D[n+'fu'],D[n+'uv'],sub=0);o.data.materials.append(pelillo(n,f,k))
# ---------- ropa
exec(open(os.path.dirname(os.path.abspath(__file__))+'/ropa.py').read())
if PELO:exec(open(os.path.dirname(os.path.abspath(__file__))+'/pon_pelo.py').read())
# ---------- luz del laboratorio: la ventana, a un lado; los tubos del techo; la pared, detrás de la cámara
def area(n,p,m,sx,sy,w,c=(1,1,1)):
    l=bpy.data.lights.new(n,'AREA');l.shape='RECTANGLE';l.size,l.size_y,l.energy,l.color=sx,sy,w,c;o=bpy.data.objects.new(n,l);sc.collection.objects.link(o);o.location=p;o.rotation_euler=(Vector(m)-Vector(p)).to_track_quat('-Z','Y').to_euler();return o
ES=-1 if VI=='todo' else 1 # en el definitivo, la ventana al otro lado: luego se le da la vuelta, porque es un reflejo
area('ventana',(-2.6*ES,-1.5,2.0),(0,-.3,1.45),1.6,2.0,95,(1,.985,.96));area('techo',(.5*ES,-1.1,2.75),(0,-.3,1.4),1.2,.5,26);area('contra',(1.7*ES,1.3,2.3),(0,-.2,1.5),1.2,1.2,22)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.80,.83,.88,1);w.node_tree.nodes['Background'].inputs[1].default_value=.42
# ---------- cámara
c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);sc.collection.objects.link(o);sc.camera=o
P={'busto':((0,-2.75,1.40),(0,-.2,1.245),1.10),'cara':((0,-2.2,1.58),(0,-.2,1.585),.34),'lado':((1.7,-1.7,1.60),(0,-.2,1.58),.36),'atras':((.4,2.2,1.66),(0,-.2,1.60),.40),'cabeza':((0,-2.4,1.60),(0,-.2,1.62),.52),'todo':((0,-2.75,1.34),(0,-.15,1.36),1.04)}[VI]
o.location=P[0];o.rotation_euler=(Vector(P[1])-Vector(P[0])).to_track_quat('-Z','Y').to_euler();d=(Vector(P[1])-Vector(P[0])).length;c.sensor_fit='VERTICAL';c.sensor_height=24;c.lens=12/((P[2]/2)/d)
r=sc.render;r.engine='CYCLES';r.resolution_x,r.resolution_y=W,H;r.film_transparent=True;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA';r.image_settings.color_depth='8';sc.cycles.samples=N;sc.cycles.use_denoising=True;sc.cycles.device='CPU';sc.view_settings.view_transform='Standard';sc.view_settings.exposure=0
sc.cycles.max_bounces=6;sc.cycles.transparent_max_bounces=24;r.filepath=sal
if os.environ.get('TROZO'): # solo la cabeza: x0,x1,y0,y1 en partes del cuadro, desde abajo
    r.use_border=r.use_crop_to_border=True;r.border_min_x,r.border_max_x,r.border_min_y,r.border_max_y=[float(q) for q in os.environ['TROZO'].split(',')]
bpy.ops.render.render(write_still=True)
