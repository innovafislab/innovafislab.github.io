# escena.py: monta el gato en Blender y lo retrata. Uso: python escena.py salida.png ancho alto muestras vista [pelo.npz] [pupila]
import bpy,sys,os,math,numpy as np
from mathutils import Vector
sys.path.insert(0,'/home/claude/w/gato/py')
from forma import *
S='/home/claude/w/gato/';sal,W,H,N,VI=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5];PELO=sys.argv[6] if len(sys.argv)>6 and sys.argv[6]!='-' else None;PU=float(sys.argv[7]) if len(sys.argv)>7 else .35
D=np.load(S+'malla.npz');bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
X=lambda v:np.c_[v[:,0],-v[:,2],v[:,1]]*.1 # de cm a dm; y arriba -> z arriba; mira hacia −y
def malla(n,v,f,col=None,suave=True,sub=0):
    m=bpy.data.meshes.new(n);m.from_pydata(X(v).tolist(),[],f.tolist());m.update()
    if suave:m.polygons.foreach_set('use_smooth',[True]*len(m.polygons))
    if col is not None:a=m.attributes.new('col','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.c_[col,np.ones(len(col))].astype(np.float32).ravel())
    o=bpy.data.objects.new(n,m);sc.collection.objects.link(o)
    if sub:s=o.modifiers.new('s','SUBSURF');s.levels=s.render_levels=sub
    return o
def nuevo(n):m=bpy.data.materials.new(n);m.use_nodes=True;nt=m.node_tree;return m,nt.nodes,nt.links,nt.nodes['Principled BSDF']
def simple(n,c,r,**k):
    m,ns,ln,b=nuevo(n);b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r
    for a,v in k.items():b.inputs[a.replace('_',' ')].default_value=v
    return m
def porvert(n,r,**k):
    m=simple(n,(1,1,1),r,**k);nt=m.node_tree;a=nt.nodes.new('ShaderNodeAttribute');a.attribute_name='col';nt.links.new(a.outputs['Color'],nt.nodes['Principled BSDF'].inputs['Base Color']);return m
P=np.load(PELO) if PELO else None
for n in('1','2'):
    o=malla('piel'+n,D['v'+n],D['f'+n],P['c'+n] if P is not None else None);o.data.materials.append(porvert('piel'+n,.7) if P is not None else simple('b'+n,(.5,.47,.44),.6))
o=malla('nariz',D['v3'],D['f3'],P['c3'] if P is not None else None);m=porvert('nariz',.42,Subsurface_Weight=.25,Subsurface_Radius=(1.,.35,.2),Subsurface_Scale=.01) if P is not None else simple('n',(.55,.25,.2),.4);o.data.materials.append(m)
if P is not None: # relieve de la nariz: granitos
    nt=m.node_tree;v=nt.nodes.new('ShaderNodeTexVoronoi');v.inputs['Scale'].default_value=95;b=nt.nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=.5;b.inputs['Distance'].default_value=.002;nt.links.new(v.outputs['Distance'],b.inputs['Height']);nt.links.new(b.outputs['Normal'],nt.nodes['Principled BSDF'].inputs['Normal'])
for s in(1,-1):
    v=D['O']*np.array([s,1,1]);f=D['fo'] if s>0 else D['fo'][:,::-1];o=malla('oreja%d'%s,v,f,P['co'] if P is not None else None);q=o.modifiers.new('g','SOLIDIFY');q.thickness=.012;q.offset=1.;o.data.materials.append(porvert('oreja%d'%s,.55,Subsurface_Weight=.35,Subsurface_Radius=(1.,.4,.25),Subsurface_Scale=.02) if P is not None else simple('o',(.6,.4,.35),.5))
# ---------- ojos: el iris, hundido, con su pupila; encima, la córnea
def iris():
    m,ns,ln,b=nuevo('iris');b.inputs['Roughness'].default_value=.45;b.inputs['Specular IOR Level'].default_value=.2
    tc=ns.new('ShaderNodeTexCoord');sp=ns.new('ShaderNodeSeparateXYZ');ln.new(tc.outputs['Object'],sp.inputs[0]) # objeto: x, a lo ancho; y, a lo alto; en radios del iris
    def M(op,a,b_=None,c=None):
        n=ns.new('ShaderNodeMath');n.operation=op
        for i,v in enumerate((a,b_,c)):
            if v is None:continue
            if isinstance(v,(int,float)):n.inputs[i].default_value=v
            else:ln.new(v,n.inputs[i])
        return n.outputs[0]
    x,y=sp.outputs[0],sp.outputs[1];r=M('SQRT',M('ADD',M('MULTIPLY',x,x),M('MULTIPLY',y,y)));an=M('ARCTAN2',y,x)
    nz=ns.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=1.;nz.inputs['Detail'].default_value=4.;co=ns.new('ShaderNodeCombineXYZ');ln.new(M('MULTIPLY',M('COSINE',an),9.),co.inputs[0]);ln.new(M('MULTIPLY',M('SINE',an),9.),co.inputs[1]);ln.new(M('MULTIPLY',r,1.6),co.inputs[2]);ln.new(co.outputs[0],nz.inputs['Vector'])
    ra=ns.new('ShaderNodeValToRGB');ln.new(M('ADD',r,M('MULTIPLY',M('SUBTRACT',nz.outputs['Fac'],.5),.42)),ra.inputs[0]);e=ra.color_ramp.elements
    e[0].position=.18;e[0].color=(.34,.25,.05,1);e[1].position=1.;e[1].color=(.040,.042,.014,1)
    for p,c in((.34,(.52,.43,.10)),(.60,(.42,.40,.11)),(.84,(.23,.24,.07))):q=e.new(p);q.color=(*c,1)
    # la pupila: una elipse de pie; PU, su medio ancho (en radios del iris)
    al=max(.80,PU);pd=M('SQRT',M('ADD',M('POWER',M('ABSOLUTE',M('DIVIDE',x,PU)),2.),M('POWER',M('ABSOLUTE',M('DIVIDE',y,al if PU<.6 else max(PU*1.06,.80))),2.)));mr=ns.new('ShaderNodeMapRange');ln.new(pd,mr.inputs[0]);mr.inputs[1].default_value=.97;mr.inputs[2].default_value=1.06
    mx=ns.new('ShaderNodeMix');mx.data_type='RGBA';ln.new(mr.outputs[0],mx.inputs[0]);mx.inputs[6].default_value=(.0015,.0015,.002,1);ln.new(ra.outputs[0],mx.inputs[7]);ln.new(mx.outputs[2],b.inputs['Base Color']);return m
def cornea():
    m,ns,ln,b=nuevo('cornea');ns.remove(b);t=ns.new('ShaderNodeBsdfTransparent');g=ns.new('ShaderNodeBsdfGlossy');g.inputs['Roughness'].default_value=.02;f=ns.new('ShaderNodeFresnel');f.inputs['IOR'].default_value=1.40;x=ns.new('ShaderNodeMixShader');ln.new(f.outputs[0],x.inputs[0]);ln.new(t.outputs[0],x.inputs[1]);ln.new(g.outputs[0],x.inputs[2]);ln.new(x.outputs[0],ns['Material Output'].inputs['Surface']);return m
MI,MC_=iris(),cornea()
for s in(1,-1):
    e=EJ*[s,1,1];e1=E1*[s,1,1];e2=E2;c=OJ*[s,1,1]
    # el iris, un disco algo cóncavo a .62 del centro
    n,k=64,16;V=[];F=[]
    for i in range(k+1):
        for j in range(n):r=i/k;a=2*np.pi*j/n;V.append((r*np.cos(a),r*np.sin(a),-.05*(1-r*r)))
    for i in range(k):
        for j in range(n):q=i*n+j;w=i*n+(j+1)%n;F.append((q,w,w+n,q+n))
    m=bpy.data.meshes.new('iris');m.from_pydata(V,[],F);m.polygons.foreach_set('use_smooth',[True]*len(F));o=bpy.data.objects.new('iris',m);sc.collection.objects.link(o);o.data.materials.append(MI)
    from mathutils import Matrix
    b1=Vector(X(np.array([e1*1.]))[0]).normalized()*.1*1.10;b2=Vector(X(np.array([e2*1.]))[0]).normalized()*.1*1.10;b3=Vector(X(np.array([e*1.]))[0]).normalized()*.1*1.10;p=Vector(X((c+e*.36)[None])[0])
    o.matrix_world=Matrix(((b1.x,b2.x,b3.x,p.x),(b1.y,b2.y,b3.y,p.y),(b1.z,b2.z,b3.z,p.z),(0,0,0,1)))
    bpy.ops.mesh.primitive_uv_sphere_add(segments=96,ring_count=64,radius=RO*.1,location=X(c[None])[0]);o=bpy.context.object;o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons));o.data.materials.append(MC_)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=32,radius=RO*.1*.74,location=X((c-e*.60)[None])[0]);o=bpy.context.object;o.data.materials.append(simple('fondo',(.01,.008,.006),.5))
    # el borde oscuro de los párpados
    L=D['bo']*np.array([s,1,1]);n=len(L);V=[];F=[];T=np.roll(L,-1,0)-np.roll(L,1,0);T/=np.linalg.norm(T,axis=1,keepdims=True);A=L-c;A/=np.linalg.norm(A,axis=1,keepdims=True);B=np.cross(T,A)
    for i in range(n):
        for j in range(10):q=2*np.pi*j/10;V.append(L[i]+(A[i]*np.cos(q)*.075+B[i]*np.sin(q)*.085))
    for i in range(n):
        for j in range(10):F.append((i*10+j,i*10+(j+1)%10,((i+1)%n)*10+(j+1)%10,((i+1)%n)*10+j))
    o=malla('borde',np.array(V),np.array(F));o.data.materials.append(simple('borde',(.016,.011,.009),.32))
# ---------- pelo
if P is not None:
    for nm in('p','b'):
        if nm+'p' not in P:continue
        pp=P[nm+'p'];n,k,_=pp.shape;hc=bpy.data.hair_curves.new(nm);hc.add_curves([k]*n);hc.points.foreach_set('position',X(pp.reshape(-1,3)).astype(np.float32).ravel());hc.points.foreach_set('radius',(P[nm+'r']*.1).astype(np.float32).ravel());hc.set_types(type='CATMULL_ROM' if k<12 else 'POLY')
        c=P[nm+'c'];at=hc.attributes.new('col','FLOAT_COLOR','CURVE');at.data.foreach_set('color',np.c_[c[:,:3],np.ones(n)].astype(np.float32).ravel());at=hc.attributes.new('pun','FLOAT_COLOR','CURVE');at.data.foreach_set('color',np.c_[c[:,3:6],np.ones(n)].astype(np.float32).ravel())
        ho=bpy.data.objects.new(nm,hc);sc.collection.objects.link(ho);m,ns,ln,b=nuevo('pelo'+nm);ns.remove(b);b=ns.new('ShaderNodeBsdfHairPrincipled');b.parametrization='COLOR';b.inputs['Roughness'].default_value=.38 if nm=='p' else .25;b.inputs['Radial Roughness'].default_value=.5;hi=ns.new('ShaderNodeHairInfo');ln.new(hi.outputs['Random'],b.inputs['Random'])
        a1=ns.new('ShaderNodeAttribute');a1.attribute_name='col';a2=ns.new('ShaderNodeAttribute');a2.attribute_name='pun';mx=ns.new('ShaderNodeMix');mx.data_type='RGBA';mr=ns.new('ShaderNodeMapRange');ln.new(hi.outputs['Intercept'],mr.inputs[0]);mr.inputs[1].default_value=.45;mr.inputs[2].default_value=.90;ln.new(mr.outputs[0],mx.inputs[0]);ln.new(a1.outputs['Color'],mx.inputs[6]);ln.new(a2.outputs['Color'],mx.inputs[7]);ln.new(mx.outputs[2],b.inputs['Color']);ln.new(b.outputs[0],ns['Material Output'].inputs['Surface']);hc.materials.append(m)
# ---------- la luz del laboratorio: ventana a un lado, tubos en el techo y algo de contraluz
def area(n,p,m,sx,sy,w,c=(1,1,1)):
    l=bpy.data.lights.new(n,'AREA');l.shape='RECTANGLE';l.size,l.size_y,l.energy,l.color=sx,sy,w,c;o=bpy.data.objects.new(n,l);sc.collection.objects.link(o);o.location=p;o.rotation_euler=(Vector(m)-Vector(p)).to_track_quat('-Z','Y').to_euler();return o
area('ventana',(-6.5,-6.0,4.6),(0,-.2,-.3),4.6,5.2,900,(1,.985,.96));area('techo',(1.5,-3.2,7.5),(0,0,-.4),3.5,1.2,170);area('contra',(4.6,5.0,4.6),(0,0,-.3),3.,3.,190);area('mesa',(0,-3.0,-3.4),(0,0,-.2),5,3,30,(.62,.78,1))
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.80,.83,.88,1);w.node_tree.nodes['Background'].inputs[1].default_value=.32
# ---------- cámara: a 42 cm de la cara, sin inclinar; el encuadre se corre hacia abajo. Vista: [centro x, y; alto] en cm, en el plano de los ojos
c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);sc.collection.objects.link(o);sc.camera=o;DC=4.2
V={'cara':(0,1.2,16.),'todo':(0,-9.4,38.5),'ojos':(0,-.9,8.),'lado':(0,1.2,16.),'cab':(0,1.0,22.)}[VI];cx,cy,al=V
if VI=='lado':a=math.radians(50);o.location=(math.sin(a)*DC,-math.cos(a)*DC+.1,.12);o.rotation_euler=(math.pi/2,0,a);c.sensor_fit='VERTICAL';c.sensor_height=24;c.lens=12/((al*.1/2)/DC)
else:o.location=(0,-DC,0);o.rotation_euler=(math.pi/2,0,0);c.sensor_fit='VERTICAL';c.sensor_height=24;c.lens=12/((al*.1/2)/DC);c.shift_x=cx/al;c.shift_y=cy/al
r=sc.render;r.engine='CYCLES';r.resolution_x,r.resolution_y=W,H;r.film_transparent=True;r.image_settings.file_format='PNG';r.image_settings.color_mode='RGBA';r.image_settings.color_depth='8';cy_=sc.cycles;cy_.samples=N;cy_.use_denoising=True;cy_.device='CPU';sc.view_settings.view_transform='Standard';sc.view_settings.exposure=float(os.environ.get('EXP','0'))
cy_.max_bounces=10;cy_.transmission_bounces=10;cy_.glossy_bounces=6;cy_.diffuse_bounces=3;cy_.transparent_max_bounces=24;r.filepath=sal
bpy.ops.render.render(write_still=True)
