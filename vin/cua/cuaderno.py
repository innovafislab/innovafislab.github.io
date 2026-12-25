# cuaderno.py: la mesa, los dos lápices y la espiral de la página de errores, vistos recto desde arriba. 1 mm = 4 puntos de la página
#   v/bin/python cuaderno.py mesa|lapices|espiral puntos_por_mm muestras
import sys,math,os;sys.path.insert(0,'/home/claude/bl')
from com import *
import bmesh
from mathutils import Vector
Q,PP,MU=sys.argv[1],float(sys.argv[2]),int(sys.argv[3]);SAL='/home/claude/bl/out/%s.png'%Q
sc=nueva();sc.view_settings.look='None';sc.view_settings.view_transform='Khronos PBR Neutral'
def plano(n,x0,x1,y0,y1,z,m):
    e=bpy.data.meshes.new(n);e.from_pydata([(x0*S,y0*S,z*S),(x1*S,y0*S,z*S),(x1*S,y1*S,z*S),(x0*S,y1*S,z*S)],[],[(0,1,2,3)]);e.materials.append(m);return enl(bpy.data.objects.new(n,e))
def mesa():
    # listones de roble claro: la misma madera de la viñeta
    k=Nd('mesa');co=k.co.outputs['Object'];br=k.nodo('TexBrick',offset=.37,offset_frequency=2,squash=1.);mp=k.nodo('Mapping');mp.inputs['Scale'].default_value=(1/S,)*3;k.l(co,mp.inputs[0]);k.l(mp.outputs[0],br.inputs['Vector'])
    for q,v in(('Scale',1.),('Mortar Size',.10),('Mortar Smooth',.5),('Bias',0.),('Brick Width',420.),('Row Height',62.)):br.inputs[q].default_value=v
    br.inputs['Color1'].default_value=(0,0,0,1);br.inputs['Color2'].default_value=(1,1,1,1);br.inputs['Mortar'].default_value=(.5,.5,.5,1)
    ton=k.nodo('SeparateColor');k.l(br.outputs['Color'],ton.inputs[0]);t=ton.outputs[0]
    ds=k.nodo('CombineXYZ');k.l(k.mat(t,'MULTIPLY',37.),ds.inputs[0]);k.l(k.mat(t,'MULTIPLY',91.),ds.inputs[1]);ad=k.nodo('VectorMath',operation='ADD');k.l(co,ad.inputs[0]);k.l(ds.outputs[0],ad.inputs[1]);V=ad.outputs[0]
    g=k.ruido((.045,.95,.95),5,.62,V,.6);v=k.ruido((.10,5.5,5.5),4,.6,V,.2);po=k.ruido((.55,17,17),2,.5,V)
    b=k.rampa(g,(.28,lin('#a8743f')),(.45,lin('#c4935b')),(.60,lin('#d6aa72')),(.78,lin('#ba864e')));b=k.mez(k.mat(k.rampa(v,(.38,0.),(.70,1.)),'MULTIPLY',.42),b,lin('#94622f'));b=k.mez(k.mat(k.rampa(po,(.60,0.),(.70,1.)),'MULTIPLY',.50),b,lin('#6c431f'))
    b=k.mez(k.mat(t,'MULTIPLY',.30),b,lin('#a4703c'));b=k.mez(k.mat(br.outputs['Fac'],'MULTIPLY',.75),b,lin('#5a3819'));k.l(b,k.b.inputs['Base Color'])
    ro=k.mat(k.mat(v,'MULTIPLY',.16),'ADD',.40);k.l(ro,k.b.inputs['Roughness']);k.b.inputs['Coat Weight'].default_value=.06;k.b.inputs['Coat Roughness'].default_value=.35;h=k.mat(k.mat(po,'MULTIPLY',-.5),'SUBTRACT',k.mat(br.outputs['Fac'],'MULTIPLY',1.2));k.l(k.relieve(h,.25,.10),k.b.inputs['Normal']);return k.m
def lapiz(col,mina,pos,ang,L=112,z=.05,gir=0):
    # hexagonal, afilado; el cono corta el lacado y salen solas las ondas. Atrás, el corte plano con la mina
    ri,rc,ta=3.45,1.55,.180;nt,ss=264,[];s=0
    while s<27:ss.append(s);s+=.045 if s<1 else .11 if s<11.5 else .055 if s<24 else .3
    ss+=[30,60,L-.2];FI=[(L+.25,.985),(L+.7,.93),(L+1.1,.80),(L+1.35,.60),(L+1.5,.32)];V=[];F=[];mi=[];fi=[2*math.pi*i/nt for i in range(nt)]
    def hx(a):
        u=(a+math.pi/6)%(math.pi/3)-math.pi/6;return (( ri/math.cos(u))**-26+(ri*1.105)**-26)**(-1/26)
    def co(s):return math.sqrt((s*ta)**2+.30**2)-(.30-.24 if s>0 else .06)
    RH=[hx(a) for a in fi]
    for s in ss:
        for a,h in zip(fi,RH):q=min(h,co(s));V.append((s*S,q*math.cos(a)*S,q*math.sin(a)*S))
    for s,q in FI:
        for a,h in zip(fi,RH):V.append((s*S,q*h*math.cos(a)*S,q*h*math.sin(a)*S))
    ss+=[q for q,_ in FI]
    for j in range(len(ss)-1):
        for i in range(nt):
            b=(i+1)%nt;F.append((j*nt+i,(j+1)*nt+i,(j+1)*nt+b,j*nt+b));sm=(ss[j]+ss[j+1])/2;cr=co(sm);mi.append(0 if RH[i]<cr else 2 if cr<rc else 1)
    F.append(tuple(range(nt)));mi.append(2);n0=(len(ss)-1)*nt;F.append(tuple(n0+i for i in range(nt)));mi.append(0);e=bpy.data.meshes.new('lap');e.from_pydata(V,[],F)
    lac=liso('laca',col,.20);p=lac.node_tree.nodes['Principled BSDF'];p.inputs['Coat Weight'].default_value=.7;p.inputs['Coat Roughness'].default_value=.08
    k=Nd('cedro');g=k.ruido((.35,7,7),4,.6);b=k.rampa(g,(.30,lin('#c79566')),(.55,lin('#ddb283')),(.75,lin('#cb9a69')));k.l(b,k.b.inputs['Base Color']);k.set(Roughness=.62);k.l(k.relieve(k.ruido((1.2,20,20),2,.5),.3,.05),k.b.inputs['Normal']);mn=liso('mina',mina,.42,0,.03,30)
    for m in(lac,k.m,mn):e.materials.append(m)
    for q,m in zip(e.polygons,mi):q.material_index=m;q.use_smooth=True
    bm=bmesh.new();bm.from_mesh(e);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(e);bm.free();o=enl(bpy.data.objects.new('lap',e));o.modifiers.new('es','EDGE_SPLIT').split_angle=math.radians(24)
    o.rotation_euler=(0,0,math.radians(ang));o.location=tuple(v*S for v in(pos[0],pos[1],ri+z));return o
def luces(k=1.):
    mundo((.55,.57,.60),(.22,.22,.24),.55);luz('ventana',(-330,420,420),(0,0,0),300,220,15500*k,(1,.985,.96));luz('panel',(160,60,620),(0,0,0),420,340,4200*k,(.97,.985,1));luz('rebote',(420,-230,260),(0,0,0),220,160,1500*k,(1,.97,.93))
if Q=='mesa':
    sc.render.film_transparent=False;plano('mesa',-900,900,-700,900,0,mesa());luces();foto(SAL,-250,250,-160,160,PP,MU,float(os.environ.get('EX','1.0')))
if Q=='lapices':
    # sobre el papel, con su sombra: todo lo demás, transparente
    recoge(0,-200,200,-200,200);lapiz('#1d3f9e','#173480',(-52,-9),float(os.environ.get('A1','17')),108);lapiz('#b9191c','#a81518',(-38,-24),float(os.environ.get('A2','11')),96)
    luces();foto(SAL,-62,72,-34,38,PP,MU,float(os.environ.get('EX','1.0')))
if Q=='espiral':
    # una vuelta cada 10 mm. El canto del papel está en x=0; los agujeros, en x=8. Del alambre solo se ve la mitad de arriba
    recoge(0,0,60,-80,80,'papel');recoge(-6.4,-60,0,-80,80,'mesa_')
    al=acero('alambre',col=(.62,.63,.65,1),rug=.22);ne=liso('hueco','#1a1410',.9)
    for n in range(-7,8):
        torno('ag%d'%n,[[0,0],[2.05,0],[2.05,.02],[0,.02]],ne,(8,n*10-.2,.01),'z',48)
        # la vuelta sigue por debajo hasta meterse bajo el papel
        c=bpy.data.curves.new('al','CURVE');c.dimensions='3D';c.bevel_depth=.62*S;c.bevel_resolution=10;s=c.splines.new('POLY');P=[];N=90;R=6.6;cx=1.6
        for i in range(N+1):
            g=-6+262*i/N;a=math.radians(g);dy=4.2*g/180 if g<180 else 4.2+5.8*(g-180)/180;P.append((cx+R*math.cos(a),n*10+dy-.2,(R*.78)*math.sin(a)-.4))
        s.points.add(len(P)-1)
        for q,p in zip(s.points,P):q.co=(p[0]*S,p[1]*S,p[2]*S,1)
        c.materials.append(al);enl(bpy.data.objects.new('al',c))
    luces();foto(SAL,-8,14,-10,10,PP,MU,float(os.environ.get('EX','1.0')))
