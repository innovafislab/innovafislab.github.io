# calibre2.py: el calibre de Recursos, visto por alguien sentado delante (la cámara, inclinada TH hacia el sur y sin perspectiva: en x todo está a escala exacta, y la corredera se puede mover sin que cambie nada)
import sys;sys.path.insert(0,'/home/claude/w/bl')
from com import *
import bmesh
from mathutils import Vector
from marcas2 import RX,RY,NX,NY,D0
TH=math.radians(18);CT,ST=math.cos(TH),math.sin(TH);Z1=4.2          # Z1: cara de delante de la regla
A=sys.argv[1:];Q=[a for a in A if '=' not in a] or ['prueba'];KV=dict(a.split('=') for a in A if '=' in a);MU=int(KV.get('mu',48));PPM=float(KV.get('ppm',5));PP=float(KV.get('p',23.65));Z='Z' if 'det' in Q[0] else ''
sc=nueva();sc.view_settings.view_transform=KV.get('vt','Khronos PBR Neutral').replace('_',' ')
if 'look' in KV:sc.view_settings.look=KV['look'].replace('_',' ')
sc.view_settings.exposure=0;T='/home/claude/w/bl/tex/';O='/home/claude/w/bl/out/'
# ---------------- acero ----------------
def acero2(n,col=.70,rug=.28,tono=(.985,.995,1.),fina=.10,dir=0,lin_=.5,marcas=None,roce=1.,desl=0.,ani=0.,mancha=.05,sem=0.):
    # col, rug: color y brillo; fina: grano sin dirección; dir: hacia dónde van las líneas del mecanizado (grados), y lin_, cuánto se notan; roce, desl: rayitas del uso y las que deja la corredera; mancha: huellas de la mano
    k=Nd(n);ob=k.co.outputs['Object']
    def giro(a,s=(1,1,1),d=(0,0,0)):
        m=k.nodo('Mapping');m.inputs['Rotation'].default_value=(0,0,math.radians(a));m.inputs['Scale'].default_value=s;m.inputs['Location'].default_value=d;k.l(ob,m.inputs[0]);return m.outputs[0]
    v=giro(-dir,d=(sem,sem*.7,sem*.3));gr=k.ruido((70,70,70),2,.6,vec=v);l1=k.ruido((.8,150,150),2,.55,vec=v);l2=k.ruido((.35,46,46),2,.5,vec=v);gm=k.ruido((.55,.75,.6),3,.55,vec=v);gm2=k.ruido((2.6,3.4,3.),3,.6,vec=v)
    def tex(f,w,h,d):
        i=k.nodo('TexImage',extension='REPEAT',interpolation='Cubic');i.image=bpy.data.images.load(f,check_existing=True);i.image.colorspace_settings.name='Non-Color';k.l(giro(0,(1/(S*w),1/(S*h),1),d),i.inputs[0]);return i.outputs[0]
    ro=k.mat(tex(T+'roces.png',90,45,(sem*.37,sem*.61,0)),'MULTIPLY',roce)
    if desl:ro=k.mat(ro,'ADD',k.mat(tex(T+'desliza.png',120,30,(sem*.13,sem*.27,0)),'MULTIPLY',desl))
    h=k.mat(k.mat(gr,'MULTIPLY',fina*10),'ADD',k.mat(k.mat(l1,'MULTIPLY',lin_*1.2),'ADD',k.mat(l2,'MULTIPLY',lin_*.7)));h=k.mat(h,'SUBTRACT',k.mat(ro,'MULTIPLY',.55))
    c=tuple(col*t for t in tono)+(1,);base=k.mez(k.mat(gm,'MULTIPLY',.30),c,tuple(x*.88 for x in c[:3])+(1,));r=k.mat(k.mat(k.mat(gm,'SUBTRACT',.5),'MULTIPLY',mancha*2),'ADD',rug);r=k.mat(r,'ADD',k.mat(k.mat(gm2,'SUBTRACT',.5),'MULTIPLY',mancha));r=k.mat(r,'ADD',k.mat(ro,'MULTIPLY',.10))
    nor=k.relieve(h,.30,.006);k.set(Metallic=1.)
    if marcas:
        im=k.imagen(*marcas);g=k.mat(im.outputs[0],'MULTIPLY',k.arriba(.6));ng=k.mat(1,'SUBTRACT',g);base=k.mez(g,base,(.010,.0105,.0115,1));r=k.mat(k.mat(r,'MULTIPLY',ng),'ADD',k.mat(g,'MULTIPLY',.42));k.l(ng,k.b.inputs['Metallic']);nor=k.relieve(ng,1.,.045,nor)
    if ani:
        t=k.nodo('Tangent',direction_type='RADIAL',axis='Z');cv=k.nodo('CombineXYZ');a=math.radians(dir);cv.inputs[0].default_value=math.cos(a);cv.inputs[1].default_value=math.sin(a);k.l(cv.outputs[0],k.b.inputs['Tangent']);k.b.inputs['Anisotropic'].default_value=ani
    k.l(base,k.b.inputs['Base Color']);k.l(r,k.b.inputs['Roughness']);k.l(nor,k.b.inputs['Normal']);return k.m
SAT=dict(col=float(KV.get('col',.74)),rug=float(KV.get('rug',.23)),fina=.11,lin_=.35,ani=float(KV.get('ani',.7)))
REG=acero2('regla',marcas=(T+'regla2'+Z+'.png',*RX,*RY),desl=.35,roce=.22,sem=1.,**SAT);NON=acero2('nonio',marcas=(T+'nonio2'+Z+'.png',*NX,*NY),roce=.12,sem=2.,**SAT);MAR=acero2('marco',roce=.40,sem=3.3,**SAT)
BOC=acero2('bocas',col=.973*SAT['col'],rug=SAT['rug']+.01,fina=.07,dir=78,lin_=.5,roce=.40,ani=.5,sem=4.1);REC=acero2('rectificado',col=.78,rug=.14,fina=.03,dir=8,lin_=.75,roce=.8,ani=.6,sem=5.7)
PUL=acero2('pulido',col=.76,rug=.13,fina=.03,dir=0,lin_=.25,roce=.7,sem=6.2);MOL=acero2('moleteado',col=.66,rug=.21,fina=.12,lin_=.1,roce=.3,sem=7.7);NEG=liso('negro','#08090a',.6)
# ---------------- piezas ----------------
FIJ=enl(bpy.data.objects.new('fij',None));MOV=enl(bpy.data.objects.new('mov',None));VAR=enl(bpy.data.objects.new('var',None));PIE=enl(bpy.data.objects.new('pie',None));AUX=enl(bpy.data.objects.new('aux',None))
def suave(P,n=9):
    # contorno: por los puntos marcados con 'c' la curva pasa sin esquina
    N=len(P);R=[]
    for i in range(N):
        a,b,c,d=(P[(i+j)%N] for j in(-1,0,1,2));cb,cc=len(b)>2,len(c)>2;R.append((b[0],b[1]))
        if not(cb or cc):continue
        L=math.hypot(c[0]-b[0],c[1]-b[1]);e=lambda p,q:(lambda m:((q[0]-p[0])/m,(q[1]-p[1])/m))(math.hypot(q[0]-p[0],q[1]-p[1]) or 1)
        t0=e(a,c) if cb else e(b,c);t1=e(b,d) if cc else e(b,c)
        for j in range(1,n):
            t=j/n;h0=2*t**3-3*t*t+1;h1=t**3-2*t*t+t;h2=-2*t**3+3*t*t;h3=t**3-t*t;R.append(tuple(h0*b[q]+h1*L*t0[q]+h2*c[q]+h3*L*t1[q] for q in(0,1)))
    return R
def malla(n,bm,m,bis,seg,par,cort=(),ang=32):
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-6);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);e=bpy.data.meshes.new(n);bm.to_mesh(e);bm.free();e.materials.append(m)
    for p in e.polygons:p.use_smooth=True
    o=enl(bpy.data.objects.new(n,e));o.parent=par
    for c in cort:
        q=o.modifiers.new('corte','BOOLEAN');q.operation='DIFFERENCE';q.object=c;q.solver='EXACT'
        try:q.material_mode='TRANSFER'
        except Exception as x:print('material',x)
    if bis:
        q=o.modifiers.new('canto','BEVEL');q.width=bis*S;q.segments=seg;q.limit_method='ANGLE';q.angle_limit=math.radians(ang);q.harden_normals=True;q.miter_outer='MITER_ARC'
        q=o.modifiers.new('normales','WEIGHTED_NORMAL');q.keep_sharp=True
    return o
def solido(n,cont,z0,z1,m,bis=.16,seg=3,par=None,cort=(),hue=()):
    # contorno subido de z0 a z1; hue: agujeros (contornos)
    P=suave(cont);bm=bmesh.new()
    def aro(P):
        a=[bm.verts.new((x*S,y*S,z0*S)) for x,y in P];b=[bm.verts.new((x*S,y*S,z1*S)) for x,y in P];N=len(P)
        for i in range(N):bm.faces.new((a[i],a[(i+1)%N],b[(i+1)%N],b[i]))
        return a,b
    a,b=aro(P)
    if not hue:bm.faces.new(a);bm.faces.new(b)
    else:
        ho=[aro(suave(h)) for h in hue]
        for q in(0,1):
            ed=[]
            for r in[(a,b)]+ho:
                w=r[q]
                for i in range(len(w)):ed.append(bm.edges.get((w[i],w[(i+1)%len(w)])))
            bmesh.ops.triangle_fill(bm,use_beauty=True,edges=ed)
        bmesh.ops.dissolve_limit(bm,angle_limit=.001,verts=bm.verts,edges=bm.edges)
    return malla(n,bm,m,bis,seg,par,cort)
def perfilx(n,P,x0,x1,m,bis=.08,seg=2,par=None):
    # perfil [y, z] llevado de x0 a x1
    bm=bmesh.new();a=[bm.verts.new((x0*S,y*S,z*S)) for y,z in P];b=[bm.verts.new((x1*S,y*S,z*S)) for y,z in P];N=len(P)
    for i in range(N):bm.faces.new((a[i],a[(i+1)%N],b[(i+1)%N],b[i]))
    bm.faces.new(a);bm.faces.new(b);return malla(n,bm,m,bis,seg,par,ang=10)
def cuna(n,P,m,par=None):
    # pieza que corta: la envoltura de unos puntos
    bm=bmesh.new()
    for p in P:bm.verts.new(tuple(v*S for v in p))
    bmesh.ops.convex_hull(bm,input=bm.verts);o=malla('corta_'+n,bm,m,0,0,par or AUX);o.hide_render=True;o.hide_viewport=False;o.display_type='WIRE';return o
def red(x0,y0,x1,y1,r,k=6):return rect(x0,y0,x1,y1,r,k)
esp=lambda P:[[-p[0],*p[1:]] for p in reversed(P)]
# --- cuerpo: la cabeza con la pata larga y la regla son una sola pieza
def filo(s,z=Z1):return cuna('filo%d'%s,[(s*x,y,q) for x,y,q in((-2.5,-42,z),(.7,-42,z-3.1),(-2.5,-23.0,z),(.7,-19.6,z-3.1),(-2.5,-42,z+3),(.7,-42,z+3),(-2.5,-23.0,z+.01),(-2.5,-23.0,z+3),(.7,-17.4,z+.01),(.7,-17.4,z+3))],REC,FIJ if s>0 else MOV)
PATA=[[0,-3.9],[0,-36.2],[-.35,-37.3,'c'],[-1.3,-38.0,'c'],[-2.7,-37.9,'c'],[-3.9,-36.9,'c'],[-5.3,-33.2,'c'],[-7.9,-25.6,'c'],[-10.4,-17.8,'c'],[-12.7,-9.6,'c'],[-14,-1.6,'c'],[-14,0]]
solido('cuerpo',PATA+[[-14,12.0],[-13.8,12.42,'c'],[-13.4,12.6],[RX[1]-.6,12.6],[RX[1]-.18,12.42,'c'],[RX[1],12.0],[RX[1],-1.8],[RX[1]-.18,-2.22,'c'],[RX[1]-.6,-2.4],[-.8,-2.4],[-.8,-3.9]],.9,Z1,REG,.17,3,FIJ,(filo(1),))
solido('corta',[[-5,12.3],[-5,12.6],[-2.2,12.8,'c'],[-.5,13.7,'c'],[0,15.0],[0,22.2],[.3,24.1,'c'],[.95,24.9,'c'],[1.6,24.2,'c'],[2.7,21.2,'c'],[4.5,17.2,'c'],[6.8,14.5,'c'],[10.0,12.8,'c'],[11.2,12.6],[11.2,12.3]],.9,2.5,BOC,.10,2,FIJ,(cuna('filo3',[(1.5,14,2.5),(-.4,14.6,1.0),(1.5,27,2.5),(-.4,27,1.0),(1.5,14,5),(-.4,14.6,5),(1.5,27,5),(-.4,27,5)],REC),))
# --- corredera
MARCO=[[0,15.0],[0,-10.2],[22.6,-10.2],[23.6,-10.9,'c'],[24.1,-12.2,'c'],[25.4,-12.95,'c'],[27,-13.0],[30.2,-13.0],[31.9,-12.8,'c'],[33.1,-11.8,'c'],[34.4,-10.4,'c'],[35,-9.2],[35,15.0],[34.77,15.57,'c'],[34.2,15.8],[.8,15.8],[.23,15.57,'c']]
solido('marco',MARCO,4.28,5.70,MAR,.20,3,MOV,hue=(red(2.4,-7.36,31.2,9.8,.8),))
perfilx('riel',[[12.66,.1],[15.8,.1],[15.8,4.6],[12.66,4.6]],.05,34.95,MAR,.16,3,MOV)
solido('faldon',[[0,-10.15],[23.7,-10.15],[23.7,-2.46],[0,-2.46]],.1,4.6,BOC,.14,2,MOV);solido('faldon2',[[23.8,-6.0],[34.9,-6.0],[34.9,-2.46],[23.8,-2.46]],.1,4.6,BOC,.1,2,MOV);solido('tapa',[[23.8,-9.9],[34.6,-9.9],[34.6,-6.1],[23.8,-6.1]],4.10,4.6,BOC,.05,1,MOV)
solido('pataM',[[0,-9.4],[0,-36.2],[.35,-37.3,'c'],[1.3,-38.0,'c'],[2.7,-37.9,'c'],[3.9,-36.9,'c'],[5.3,-33.2,'c'],[7.9,-25.6,'c'],[10.3,-18.8,'c'],[13.2,-13.9,'c'],[17.2,-11.45,'c'],[20.8,-10.85,'c'],[23.75,-10.75],[23.75,-9.4]],.9,Z1,BOC,.17,3,MOV,(filo(-1),))
solido('cortaM',[[7,12.72],[7,15.7],[2.0,15.72,'c'],[.5,16.2,'c'],[0,17.4],[0,22.2],[-.3,24.1,'c'],[-.95,24.9,'c'],[-1.6,24.2,'c'],[-2.7,21.2,'c'],[-4.5,17.2,'c'],[-6.8,14.7,'c'],[-9.8,13.1,'c'],[-11,12.72]],2.62,Z1,BOC,.10,2,MOV,(cuna('filo4',[(-1.5,15.6,Z1),(.4,16.2,Z1-1.5),(-1.5,27,Z1),(.4,27,Z1-1.5),(-1.5,15.6,7),(.4,16.2,7),(-1.5,27,7),(.4,27,7)],REC,MOV),))
# placa del nonio, con el canto en bisel hasta la regla
perfilx('placa',[[NY[0],4.30],[0,4.30],[0,4.36],[-4.5,5.66],[NY[0],5.66]],NX[0],NX[1],NON,.05,2,MOV)
def tornillo(x,y,z,r,a,par=MOV):
    torno('tor',[[0,z-.3],[r+.22,z-.3],[r+.22,z+.002],[r+.05,z+.004],[r,z-.12]],NEG,(x,y,0),par=par);solido('cab',circ(x,y,r,40),z-.5,z+.10,PUL,.09,3,par,(cuna('ran',[(x+u*math.cos(a)*r*1.3-v*math.sin(a)*.13*r/.85,y+u*math.sin(a)*r*1.3+v*math.cos(a)*.13*r/.85,z+w) for u in(-1,1) for v in(-1,1) for w in(-.28,.6)],NEG,par),))
tornillo(NX[0]+1.7,-5.9,5.66,.78,.5);tornillo(NX[1]-1.7,-5.9,5.66,.78,2.3)
# rueda de avance: asoma por debajo del marco
def molet(n,x,y,r,nd,a,z0,z1,m,par,bis=.10):
    P=[]
    for i in range(nd):
        for t,q in((0,r-a),(.36,r),(.56,r),(.92,r-a)):w=2*math.pi*(i+t)/nd;P.append([x+q*math.cos(w),y+q*math.sin(w)])
    return solido(n,P,z0,z1,m,bis,2,par)
RU=(28.55,-11.5);molet('rueda',*RU,4.7,58,.24,1.3,4.05,MOL,MOV);tornillo(RU[0],-10.0,5.70,1.15,1.1)
# tornillo que fija la corredera: cabeza moleteada, con el eje hacia arriba en la imagen
def cabeza(x,z,y0,y1,r,nd,a,par):
    prof=[(r-.55,y0),(r-.02,y0+.42),(r,y0+.55),(r,y1-.75),(r-.02,y1-.6),(r-.62,y1)];bm=bmesh.new();n=nd*4;R=[]
    for h,(q,y) in enumerate(prof):
        f=[]
        for i in range(nd):
            for t,c in((0,-a),(.36,0),(.56,0),(.92,-a)):w=2*math.pi*(i+t)/nd;u=q+(c if 0<h<5 else 0);f.append(bm.verts.new(((x+u*math.cos(w))*S,y*S,(z+u*math.sin(w))*S)))
        R.append(f)
    for h in range(5):
        for i in range(n):bm.faces.new((R[h][i],R[h][(i+1)%n],R[h+1][(i+1)%n],R[h+1][i]))
    bm.faces.new(R[0]);bm.faces.new(R[-1]);return malla('cabeza',bm,MOL,.05,2,par,ang=25)
torno('cuello',[[1.75,0],[1.75,.35],[1.25,.55],[1.25,1.7]],PUL,(19.5,15.75,2.9),'y',par=MOV);cabeza(19.5,2.9,17.2,21.9,2.75,46,.20,MOV)
# varilla de profundidad
solido('varilla',[[-72,4.1],[-1.4,4.1],[-1.1,4.4],[0,4.4],[0,6.0],[-72,6.0]],1.0,2.4,PUL,.12,2,VAR)
# --- la pieza: un cilindro de haya de 12 mm
def madera():
    k=Nd('haya');g=k.ruido((.16,2.6,2.6),5,.6,dist=.5);v=k.ruido((.55,17,17),3,.55);p=k.ruido((1.5,30,30),2,.5);m=k.ruido((.5,.5,.5),2,.5)
    b=k.rampa(g,(.30,lin('#c08a55')),(.47,lin('#d9ab76')),(.62,lin('#e6c08e')),(.78,lin('#cc9a63')));b=k.mez(k.mat(k.rampa(v,(.40,0),(.68,1)),'MULTIPLY',.40),b,lin('#a9713f'));b=k.mez(k.mat(k.rampa(p,(.60,0),(.72,1)),'MULTIPLY',.55),b,lin('#7c4c26'));b=k.mez(k.mat(m,'MULTIPLY',.30),b,lin('#b98350'))
    k.l(b,k.b.inputs['Base Color']);k.set(Roughness=.50);k.b.inputs['Coat Weight'].default_value=.12;k.b.inputs['Coat Roughness'].default_value=.4;k.l(k.relieve(k.mat(p,'ADD',v),.22,.05),k.b.inputs['Normal']);return k.m
torno('pieza',[[0,-3],[6,-3],[6,60],[0,60]],madera(),(0,-22.5,6),'x',160,par=PIE)
# ---------------- mesa, techo y luces ----------------
def mesa():
    # tablero claro del laboratorio: laminado con un moteado muy fino
    k=Nd('mesa');a=k.ruido((14,14,14),2,.6);b=k.ruido((34,34,34),2,.6);g=k.ruido((.10,.13,.1),3,.5);c=k.mez(k.mat(a,'MULTIPLY',.5),lin('#e4e7ea'),lin('#d3d8dd'));c=k.mez(k.mat(k.rampa(b,(.62,0),(.74,1)),'MULTIPLY',.22),c,lin('#b3bac2'));c=k.mez(k.mat(g,'MULTIPLY',.14),c,lin('#c3cad1'));k.l(c,k.b.inputs['Base Color']);k.l(k.mat(k.mat(g,'MULTIPLY',.10),'ADD',.38),k.b.inputs['Roughness']);k.l(k.relieve(b,.10,.02),k.b.inputs['Normal']);return k.m
MESA=mesa()
def plano(z,x0,x1,y0,y1,m,n='plano'):
    e=bpy.data.meshes.new(n);e.from_pydata([(x0*S,y0*S,z*S),(x1*S,y0*S,z*S),(x1*S,y1*S,z*S),(x0*S,y1*S,z*S)],[],[(0,1,2,3)]);e.materials.append(m);return enl(bpy.data.objects.new(n,e))
BAN={'a':((-34,40,1.),(30,22,.55),(74,34,.9),(150,46,1.)),'b':((-20,26,1.),(16,16,.8),(60,40,.9),(118,20,.7),(168,30,1.))}
YL=tuple(float(v) for v in KV.get('yl','95,165,.60').split(','))
def techo(H=150,bandas=BAN[KV.get('ban','a')],fondo=.16,fz=1.):
    # techo con sus luces alargadas, que son las que se ven reflejadas en el acero. (centro, ancho, fuerza), en el sitio de la mesa en el que se reflejan
    k=Nd('techo');s=k.nodo('SeparateXYZ');k.l(k.co.outputs['Object'],s.inputs[0]);x=s.outputs[0];y=s.outputs[1];t=None
    for c,w,f in bandas:
        d=k.mat(k.mat(k.mat(x,'SUBTRACT',c*S),'ABSOLUTE',None),'DIVIDE',w/2*S);u=k.nodo('MapRange',interpolation_type='SMOOTHSTEP');u.inputs[1].default_value=1.25;u.inputs[2].default_value=.75;k.l(d,u.inputs[0]);v=k.mat(u.outputs[0],'MULTIPLY',f);t=v if t is None else k.mat(t,'ADD',v)
    u=k.nodo('MapRange',interpolation_type='SMOOTHSTEP');u.inputs[1].default_value=YL[0]*S;u.inputs[2].default_value=YL[1]*S;u.inputs[3].default_value=1;u.inputs[4].default_value=YL[2];k.l(y,u.inputs[0]);t=k.mat(k.mat(k.mat(t,'ADD',fondo),'MULTIPLY',fz),'MULTIPLY',u.outputs[0]);e=k.nodo('Emission');e.inputs[0].default_value=(1,.998,.99,1);k.l(t,e.inputs[1]);k.l(e.outputs[0],k.out.inputs[0]);o=plano(H,-420,560,-160,520,k.m,'techo');o.visible_camera=False;o.visible_shadow=False;return o
def luces():
    mundo((.16,.165,.175),(.05,.053,.06),1.)
    techo(float(KV.get('h',150)),fondo=float(KV.get('fon',.16)),fz=float(KV.get('techo',1.6)));o=luz('ventana',(-330,300,300),(60,-10,0),230,170,float(KV.get('ven',9500)),(1,.995,.985));luz('rebote',(330,-260,160),(60,-10,0),180,120,float(KV.get('reb',500)),(.96,.98,1))
def ver(*g):
    for o in bpy.data.objects:
        if o.parent in(FIJ,MOV,VAR,PIE) and not o.name.startswith('corta_'):o.hide_render=o.parent not in g
def foto2(f,x0,x1,y0,y1,ppm,mu,fondo=False,exp=0.):
    # y: en el plano de la imagen, con el cero en la línea en que se juntan la regla y el nonio
    s=bpy.context.scene;cam=bpy.data.cameras.new('c');cam.type='ORTHO';cam.ortho_scale=max(x1-x0,y1-y0)*S;cam.clip_end=2000;o=enl(bpy.data.objects.new('c',cam));o.rotation_euler=(TH,0,0);yc=(y0+y1)/2+Z1*ST;o.location=((x0+x1)/2*S,(yc*CT-300*ST)*S,(yc*ST+300*CT)*S);s.camera=o
    s.render.resolution_x=round((x1-x0)*ppm);s.render.resolution_y=round((y1-y0)*ppm);s.render.resolution_percentage=100;s.cycles.samples=mu;s.view_settings.exposure=exp;s.render.image_settings.file_format='PNG';s.render.image_settings.color_mode='RGBA';s.render.image_settings.compression=30;s.render.filepath=f;t=time.time();bpy.ops.render.render(write_still=True);print('FOTO',f,s.render.resolution_x,s.render.resolution_y,'%.0f s'%(time.time()-t),flush=True)
luces()
def fondo(regla):
    # la mesa y la regla están, para que se vean en los reflejos, pero no se dibujan; la regla tapa lo que queda detrás de ella
    k=Nd('recoge');k.set(Roughness=.9);k.b.inputs['Base Color'].default_value=(.72,.73,.74,1);R=[plano(0,-300,420,-300,300,k.m,'recoge')];R[0].visible_camera=False
    if regla:R.append(perfilx('recoge2',[[RY[0],.9],[RY[1],.9],[RY[1],Z1],[RY[0],Z1]],RX[0],RX[1],k.m,0,0));R[1].is_holdout=True
    return R
def sombra(f,R,ob,h,mu=96):
    # cuánta luz les quita la pieza a la mesa y a la regla: lo que reciben con ella y sin ella, sin dibujarla (a 4 puntos por milímetro: no tiene detalle fino)
    s=bpy.context.scene;v=(s.view_settings.view_transform,s.render.film_transparent);s.view_settings.view_transform='Raw';s.render.film_transparent=False;s.render.image_settings.color_depth='16'
    for r in R:r.visible_camera=True;r.is_holdout=False
    for o in bpy.data.objects:
        if o.parent in(FIJ,MOV,VAR,PIE):o.visible_camera=False
    foto2(f+'_con.png',*h,4,mu,exp=-2.);ver();foto2(f+'_sin.png',*h,4,mu,exp=-2.);ver(ob);s.view_settings.view_transform,s.render.film_transparent=v;s.render.image_settings.color_depth='8'
def corre(p):
    # la corredera, a mitad de la regla, para que la cabeza no le quite luz; el techo va con ella, y así refleja lo mismo que cuando mide PP
    MOV.location.x=p*S;bpy.data.objects['techo'].location.x=(p-PP)*S
XV=RX[1]+50;HOJA={'cuerpo':(-21,176,-44,30,12),'corredera':(-16,46,-44,30,12),'varilla':(RX[1]-3,XV+6,-2,9,12),'pieza':(-3,56,-37,-9,12),'mesa':(-24,226,-84,34,8),'detR':(D0-7,D0+80,-.4,5.6,44),'detN':(D0-5.5,D0+23.1,-5.0,.35,44)}
if "prueba" in Q:
    MOV.location.x=PP*S;VAR.location.x=(RX[1]+PP)*S;PIE.hide_render=True;plano(0,-300,420,-300,300,MESA,'mesa');ver(FIJ,MOV,VAR);foto2(O+'p.png',float(KV.get('x0',-20)),float(KV.get('x1',200)),float(KV.get('y0',-44)),float(KV.get('y1',30)),PPM,MU)
for q in Q:
    if q not in HOJA:continue
    x0,x1,y0,y1,pp=HOJA[q];pp*=float(KV.get('esc',1)) # esc=2.5: las imágenes grandes, las que se ven al acercar la página
    if q=='mesa':ver();plano(0,-300,420,-300,300,MESA,'mesa');foto2(O+'mesa.png',x0,x1,y0,y1,pp,MU);continue
    d=q in('corredera','detN');R=fondo(d);ob={'cuerpo':FIJ,'detR':FIJ,'corredera':MOV,'detN':MOV,'varilla':VAR,'pieza':PIE}[q];ver(ob);e=0
    if d:e=60;corre(60)
    if q=='detN': # en el detalle, los tornillos de la placa saldrían cortados
        for o in bpy.data.objects:
            if o.name.startswith(('tor','cab')):o.hide_render=True
    if q=='varilla':VAR.location.x=XV*S;bpy.data.objects['techo'].location.x=34*S
    if 'solosombra' not in KV:foto2(O+q+'2.png',x0+e,x1+e,y0,y1,pp,MU)
    if q!='detR':sombra(O+q+'2',R,ob,(x0+e,x1+e,y0,y1))
