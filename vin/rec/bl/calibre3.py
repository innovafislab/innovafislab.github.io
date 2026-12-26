# calibre3.py: el calibre de clase (el de las fotos del laboratorio: tornillo arriba, apoyo para el pulgar abajo, nonio de 39 mm), sobre la mesa azul, con luz clara y repartida
# La cámara mira desde arriba, inclinada TH hacia el sur y sin perspectiva: en x todo está a escala exacta, y la corredera se puede mover sin que cambie nada
# En milímetros. x = 0, la cara de medir de la boca fija; y = 0, la línea en que se juntan la regla y el nonio; z = 0, la mesa
import sys;sys.path.insert(0,'/home/claude/w/bl')
from com import *
import bmesh
from mathutils import Vector
from marcas3 import RX,RY,NX,NY,UX,UY,D0
TH=math.radians(18);CT,ST=math.cos(TH),math.sin(TH);Z0,Z1=.9,4.4      # Z0, Z1: caras de atrás y de delante de la regla
A=sys.argv[1:];Q=[a for a in A if '=' not in a] or ['prueba'];KV=dict(a.split('=') for a in A if '=' in a);MU=int(KV.get('mu',48));PPM=float(KV.get('ppm',5));PP=float(KV.get('p',23.65));Z=KV.get('esc_','Z' if 'det' in Q[0] else '')
sc=nueva();sc.view_settings.view_transform=KV.get('vt','Khronos PBR Neutral').replace('_',' ')
if 'look' in KV:sc.view_settings.look=KV['look'].replace('_',' ')
sc.view_settings.exposure=0;T='/home/claude/w/bl/tex/';O='/home/claude/w/bl/'+KV.get('sal','out')+'/' # sal=outg: otra carpeta, para las grandes
# ---------------- acero ----------------
def acero2(n,col=.70,rug=.28,tono=(.985,.995,1.),fina=.10,dir=0,lin_=.5,marcas=None,roce=1.,desl=0.,ani=0.,mancha=.05,sem=0.,negro=.013,veta=0.):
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
    c=tuple(col*t for t in tono)+(1,);base=k.mez(k.mat(gm,'MULTIPLY',.22),c,tuple(x*.92 for x in c[:3])+(1,));r=k.mat(k.mat(k.mat(gm,'SUBTRACT',.5),'MULTIPLY',mancha*2),'ADD',rug);r=k.mat(r,'ADD',k.mat(k.mat(gm2,'SUBTRACT',.5),'MULTIPLY',mancha));r=k.mat(r,'ADD',k.mat(ro,'MULTIPLY',.10))
    if veta:
        l3=k.ruido((.10,30,30),2,.5,vec=v);q=k.mat(k.mat(k.mat(l1,'SUBTRACT',.5),'MULTIPLY',1.3),'ADD',k.mat(k.mat(k.mat(l2,'SUBTRACT',.5),'MULTIPLY',1.1),'ADD',k.mat(k.mat(l3,'SUBTRACT',.5),'MULTIPLY',.8)));q=k.mat(k.mat(q,'MULTIPLY',veta),'ADD',1.);cx=k.nodo('CombineColor')
        for i in range(3):k.l(q,cx.inputs[i])
        base=k.mez(1.,base,cx.outputs[0],'MULTIPLY')
    nor=k.relieve(h,.30,.006);k.set(Metallic=1.)
    if marcas:
        im=k.imagen(*marcas);g=k.mat(im.outputs[0],'MULTIPLY',k.arriba(.6));ng=k.mat(1,'SUBTRACT',g);base=k.mez(g,base,(negro,negro*1.05,negro*1.15,1));r=k.mat(k.mat(r,'MULTIPLY',ng),'ADD',k.mat(g,'MULTIPLY',.45));k.l(ng,k.b.inputs['Metallic']);nor=k.relieve(ng,1.,.040,nor)
    if ani:
        cv=k.nodo('CombineXYZ');a=math.radians(dir);cv.inputs[0].default_value=math.cos(a);cv.inputs[1].default_value=math.sin(a);k.l(cv.outputs[0],k.b.inputs['Tangent']);k.b.inputs['Anisotropic'].default_value=ani
    k.l(base,k.b.inputs['Base Color']);k.l(r,k.b.inputs['Roughness']);k.l(nor,k.b.inputs['Normal']);return k.m
# cromado mate en la regla y en la corredera; las bocas, rectificadas
SAT=dict(col=float(KV.get('col',.70)),rug=float(KV.get('rug',.36)),fina=.13,lin_=.22,ani=float(KV.get('ani',.35)),mancha=.03,tono=(.952,.980,1.),veta=.05)
GRA='prueba' in Q or 'esc_' in KV # solo la prueba y la viñeta (esc_=V) llevan las escalas grabadas; en las capas de la página las dibuja ella con trazos, nítidos a cualquier tamaño
REG=acero2('regla',marcas=GRA and (T+'regla3'+Z+'.png',*RX,*RY),desl=.22,roce=.14,sem=1.,**SAT);NON=acero2('nonio',marcas=GRA and (T+'nonio3'+Z+'.png',*NX,*NY),roce=.10,sem=2.,**SAT);PUG=acero2('pulgadas',marcas=GRA and (T+'pulg3'+Z+'.png',*UX,*UY),roce=.14,sem=3.3,**SAT)
BOC=acero2('bocas',col=float(KV.get('boc',.565)),rug=.30,fina=.08,dir=0,lin_=.55,roce=.30,ani=.5,sem=4.1,mancha=.04,tono=(1.,.985,.965),veta=.24);REC=acero2('rectificado',col=.70,veta=.16,rug=.22,fina=.03,dir=8,lin_=.70,roce=.5,ani=.5,sem=5.7)
PUL=acero2('pulido',col=.76,rug=.20,fina=.03,dir=0,lin_=.25,roce=.5,sem=6.2);MOL=acero2('moleteado',col=.66,rug=.26,fina=.12,lin_=.1,roce=.3,sem=7.7);NEG=liso('negro','#0b0c0e',.6)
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
def solido(n,cont,z0,z1,m,bis=.16,seg=3,par=None,cort=()):
    # contorno subido de z0 a z1
    P=suave(cont);bm=bmesh.new();a=[bm.verts.new((x*S,y*S,z0*S)) for x,y in P];b=[bm.verts.new((x*S,y*S,z1*S)) for x,y in P];N=len(P)
    for i in range(N):bm.faces.new((a[i],a[(i+1)%N],b[(i+1)%N],b[i]))
    bm.faces.new(a);bm.faces.new(b);return malla(n,bm,m,bis,seg,par,cort)
def perfilx(n,P,x0,x1,m,bis=.08,seg=2,par=None,ang=10,cort=()):
    # perfil [y, z] llevado de x0 a x1
    bm=bmesh.new();a=[bm.verts.new((x0*S,y*S,z*S)) for y,z in P];b=[bm.verts.new((x1*S,y*S,z*S)) for y,z in P];N=len(P)
    for i in range(N):bm.faces.new((a[i],a[(i+1)%N],b[(i+1)%N],b[i]))
    bm.faces.new(a);bm.faces.new(b);return malla(n,bm,m,bis,seg,par,cort,ang)
def cuna(n,P,m,par=None):
    # pieza que corta: la envoltura de unos puntos
    bm=bmesh.new()
    for p in P:bm.verts.new(tuple(v*S for v in p))
    bmesh.ops.convex_hull(bm,input=bm.verts);o=malla('corta_'+n,bm,m,0,0,par or AUX);o.hide_render=True;o.hide_viewport=False;o.display_type='WIRE';return o
YP=-41.        # punta de las bocas
def filo(s,par,z=Z1):
    # el rebaje de la punta: un plano que baja hacia la cara de medir, con su escalón arriba
    x=5.2;y1=YP+10.6;h=2.3;d=1.1;V=[(-x,YP-2,z),(d,YP-2,z-h*(x+d)/x),(d,y1,z-h*(x+d)/x),(-x,y1,z)];return cuna('filo%d'%s,[(s*a,b,c) for a,b,c in V]+[(s*a,b,z+3) for a,b,c in V],REC,par)
# --- la regla y la boca fija son una sola pieza
P0=[[0,-12.4],[0,YP+.25],[-.35,YP-.02],[-4.55,YP+2.1],[-5.1,YP+2.9],[-13.75,-7.6],[-14,-6.4],[-14,17.1],[-13.6,17.5],[-7.9,17.5],[-7.25,17.75,'c'],[-7.,18.4],[-7.,28.7],[-6.75,28.95],[-5.3,27.0,'c'],[-3.55,23.6,'c'],[-2.0,19.6,'c'],[-1.0,16.0,'c'],[-.6,13.0]]
solido('regla',[[-14,-2.72],[-13.72,-3.],[206.4,-3.],[207,-2.4],[207,12.4],[206.4,13.],[-13.72,13.],[-14,12.72]],Z0,Z1,REG,.42,1,FIJ)
solido('bocaF',[[0,-12.4],[0,YP+.25],[-.35,YP-.02],[-4.55,YP+2.1],[-5.1,YP+2.9],[-13.75,-7.6],[-14,-6.4],[-14,-2.9],[-.9,-2.9],[-.55,-3.6,'c'],[-.45,-4.4],[-.45,-12.0]],Z0+.02,Z1-.02,BOC,.14,2,FIJ,(filo(1,FIJ),))
solido('orejaF',[[-14,12.9],[-14,17.1],[-13.6,17.5],[-7.9,17.5],[-7.25,17.75,'c'],[-7.,18.4],[-7.,28.7],[-6.75,28.95],[-5.3,27.0,'c'],[-3.55,23.6,'c'],[-2.0,19.6,'c'],[-1.0,16.0,'c'],[-.6,12.9]],2.66,Z1-.02,BOC,.11,2,FIJ,(cuna('filo3',[(-4.0,19.4,Z1),(-7.6,19.4,Z1-1.6),(-4.0,31,Z1),(-7.6,31,Z1-1.6),(-4.0,19.4,7),(-7.6,19.4,7),(-4.0,31,7),(-7.6,31,7)],REC,FIJ),))
# los dos pasadores del final de la regla
for y in(.6,9.4):torno('pas',[[0,Z1+.004],[.92,Z1+.004],[.95,Z1-.1]],NEG,(203.2,y,0),par=FIJ);torno('aro',[[.94,Z1-.1],[.95,Z1+.006],[1.16,Z1+.006],[1.17,Z1-.1]],PUL,(203.2,y,0),par=FIJ)
# --- corredera, de una pieza: dos carriles que abrazan la regla, con el canto en bisel hasta ella
LX=56.
perfilx('carrilB',[[0,Z1+.03],[0,Z1+.07],[-4.75,5.75],[-7.6,5.75],[-7.6,.05],[-3.1,.05],[-3.1,Z1+.03]],0,LX,NON,.14,3,MOV)
perfilx('carrilA',[[9.7,Z1+.03],[13.1,Z1+.03],[13.1,.05],[17.6,.05],[17.6,5.75],[13.9,5.75],[9.7,Z1+.07]],4.,LX+4,PUG,.14,3,MOV)
solido('bocaM',[[0,-7.3],[0,-3.2],[13.3,-3.2],[13.3,-7.5],[12.9,-8.8,'c'],[5.05,YP+2.9],[4.5,YP+2.1],[.35,YP-.02],[0,YP+.25],[0,-12.4],[.45,-12.0],[.45,-7.7]],Z0+.02,Z1-.02,BOC,.14,2,MOV,(filo(-1,MOV),))
solido('orejaM',[[4.2,13.2],[4.2,17.55],[-5.9,17.55],[-6.75,17.8,'c'],[-7.,18.4],[-7.,28.7],[-7.25,28.95],[-8.7,27.0,'c'],[-10.45,23.6,'c'],[-12.0,19.6,'c'],[-13.0,16.0,'c'],[-13.4,13.2]],Z0+.02,2.58,BOC,.11,2,MOV,(cuna('filo4',[(-10.0,19.4,2.58),(-6.4,19.4,1.2),(-10.0,31,2.58),(-6.4,31,1.2),(-10.0,19.4,7),(-6.4,19.4,7),(-10.0,31,7),(-6.4,31,7)],REC,MOV),))
# apoyo para el pulgar: media rodaja de canto redondo, debajo del carril
RU=(47.6,-7.5);solido('pulgar',[[RU[0]-4.75,-7.3],[RU[0]-4.75,-7.9]]+[[RU[0]-4.75*math.cos(t),-7.9-4.55*math.sin(t)] for t in[math.pi*i/28 for i in range(1,28)]]+[[RU[0]+4.75,-7.9],[RU[0]+4.75,-7.3]],1.3,4.9,PUL,.55,5,MOV)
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
TX=37.5;torno('cuello',[[1.9,0],[1.9,.30],[1.3,.5],[1.3,1.9]],PUL,(TX,17.55,2.95),'y',par=MOV);cabeza(TX,2.95,19.2,24.0,2.85,44,.20,MOV)
# varilla de profundidad, por detrás de la regla
solido('varilla',[[-72,3.6],[-1.6,3.6],[-1.2,4.0],[0,4.0],[0,6.4],[-72,6.4]],1.0,2.3,PUL,.12,2,VAR)
# --- la pieza: un cilindro de haya de 12 mm
def madera():
    k=Nd('haya');g=k.ruido((.16,2.6,2.6),5,.6,dist=.5);v=k.ruido((.55,17,17),3,.55);p=k.ruido((1.5,30,30),2,.5);m=k.ruido((.5,.5,.5),2,.5)
    b=k.rampa(g,(.30,lin('#cc9b66')),(.47,lin('#e2b98a')),(.62,lin('#ecca9c')),(.78,lin('#d6a876')));b=k.mez(k.mat(k.rampa(v,(.40,0),(.68,1)),'MULTIPLY',.32),b,lin('#b9824f'));b=k.mez(k.mat(k.rampa(p,(.60,0),(.72,1)),'MULTIPLY',.45),b,lin('#8d5a31'));b=k.mez(k.mat(m,'MULTIPLY',.22),b,lin('#c89662'))
    k.l(b,k.b.inputs['Base Color']);k.set(Roughness=.52);k.b.inputs['Coat Weight'].default_value=.10;k.b.inputs['Coat Roughness'].default_value=.45;k.l(k.relieve(k.mat(p,'ADD',v),.22,.05),k.b.inputs['Normal']);return k.m
YM=-25.;torno('pieza',[[0,-3],[6,-3],[6,70],[0,70]],madera(),(0,YM,6),'x',160,par=PIE)
# ---------------- mesa, techo y luces ----------------
def mesa():
    # el tablero azul del laboratorio: laminado con un moteado muy fino
    k=Nd('mesa');a=k.ruido((14,14,14),2,.6);b=k.ruido((34,34,34),2,.6);g=k.ruido((.10,.13,.1),3,.5);C=[lin(c) for c in KV.get('mesa','#92b1c6,#8babc1,#7a9cb3').split(',')];c=k.mez(k.mat(a,'MULTIPLY',.5),C[0],C[1]);c=k.mez(k.mat(k.rampa(b,(.62,0),(.74,1)),'MULTIPLY',.22),c,C[2]);c=k.mez(k.mat(g,'MULTIPLY',.12),c,C[2]);k.l(c,k.b.inputs['Base Color']);k.l(k.mat(k.mat(g,'MULTIPLY',.10),'ADD',.42),k.b.inputs['Roughness']);k.b.inputs['Specular IOR Level'].default_value=.3;k.l(k.relieve(b,.10,.02),k.b.inputs['Normal']);return k.m
MESA=mesa()
def plano(z,x0,x1,y0,y1,m,n='plano'):
    e=bpy.data.meshes.new(n);e.from_pydata([(x0*S,y0*S,z*S),(x1*S,y0*S,z*S),(x1*S,y1*S,z*S),(x0*S,y1*S,z*S)],[],[(0,1,2,3)]);e.materials.append(m);return enl(bpy.data.objects.new(n,e))
def techo(H=600,fz=1.):
    # techo claro y seguido, sin franjas, y alto: lo que refleja cada cara depende de hacia dónde mira (más luz a la izquierda, donde está la ventana, y menos a la derecha), y a lo largo de la regla cambia poco; así las rayas se leen igual de bien en toda ella
    k=Nd('techo');s=k.nodo('SeparateXYZ');k.l(k.co.outputs['Object'],s.inputs[0]);x=s.outputs[0];y=s.outputs[1]
    def paso(v,a,b,c,d):
        u=k.nodo('MapRange',interpolation_type='SMOOTHSTEP');u.inputs[1].default_value=a*S;u.inputs[2].default_value=b*S;u.inputs[3].default_value=c;u.inputs[4].default_value=d;k.l(v,u.inputs[0]);return u.outputs[0]
    f=lambda n,d:float(KV.get(n,d));t=k.mat(paso(x,-900,1100,f('izq',1.42),f('der',.46)),'MULTIPLY',paso(y,-900,900,f('sur',.80),f('nor',1.12)));n=k.ruido((.016,.007,.016),1,.5);t=k.mat(t,'MULTIPLY',k.mat(k.mat(n,'MULTIPLY',f('ond',.30)),'ADD',1-.5*f('ond',.30)));e=k.nodo('Emission');e.inputs[0].default_value=(1,.999,.994,1);k.l(k.mat(t,'MULTIPLY',fz),e.inputs[1]);k.l(e.outputs[0],k.out.inputs[0]);o=plano(H,-2600,2800,-2400,2600,k.m,'techo');o.visible_camera=False;o.visible_shadow=False;return o
def luces():
    mundo((.50,.51,.53),(.34,.36,.40),float(KV.get('mun',1.)))
    techo(float(KV.get('h',600)),fz=float(KV.get('techo',.92)));luz('ventana',(-300,330,340),(70,-10,0),260,200,float(KV.get('ven',7000)),(1,.997,.99))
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
    k=Nd('recoge');k.set(Roughness=.9);k.b.inputs['Base Color'].default_value=(*lin('#82a6c1')[:3],1);R=[plano(0,-300,480,-300,300,k.m,'recoge')];R[0].visible_camera=False
    if regla:
        k2=Nd('recoge2');k2.set(Roughness=.9);k2.b.inputs['Base Color'].default_value=(.66,.67,.68,1);R.append(perfilx('recoge2',[[RY[0],Z0],[RY[1],Z0],[RY[1],Z1],[RY[0],Z1]],RX[0],RX[1],k2.m,0,0));R[1].is_holdout=True
    return R
def sombra(f,R,ob,h,mu=96):
    # cuánta luz les quita la pieza a la mesa y a la regla: lo que reciben con ella y sin ella, sin dibujarla (a 4 puntos por milímetro: no tiene detalle fino)
    s=bpy.context.scene;v=(s.view_settings.view_transform,s.render.film_transparent);s.view_settings.view_transform='Raw';s.render.film_transparent=False;s.render.image_settings.color_depth='16'
    for r in R:r.visible_camera=True;r.is_holdout=False
    for o in bpy.data.objects:
        if o.parent in(FIJ,MOV,VAR,PIE):o.visible_camera=False
    foto2(f+'_con.png',*h,4,mu,exp=-1.);ver();foto2(f+'_sin.png',*h,4,mu,exp=-1.);ver(ob);s.view_settings.view_transform,s.render.film_transparent=v;s.render.image_settings.color_depth='8'
XV=RX[1]+50;HOJA={'cuerpo':(-20,214,-47,34,10),'corredera':(-20,66,-47,34,10),'varilla':(RX[1]-3,XV+6,-3,11,10),'pieza':(-3,66,YM-9,YM+9,10),'mesa':(-60,300,-110,92,5),'detR':(-8,114,-6.4,9.6,40),'detN':(-6,66,-6.4,9.6,40)}
if "prueba" in Q:
    MOV.location.x=PP*S;VAR.location.x=(RX[1]+PP)*S;plano(0,-300,480,-300,300,MESA,'mesa')
    # la pieza, cortada a su medida
    for o in list(bpy.data.objects):
        if o.name.startswith('pieza'):bpy.data.objects.remove(o)
    torno('pieza',[[0,0],[5.7,0],[6,.3],[6,PP-.3],[5.7,PP],[0,PP]],madera(),(0,YM,6),'x',160,par=PIE);ver(FIJ,MOV,VAR,PIE);foto2(O+KV.get('f','p')+'.png',float(KV.get('x0',-20)),float(KV.get('x1',236)),float(KV.get('y0',-47)),float(KV.get('y1',34)),PPM,MU)
for q in Q:
    if q not in HOJA:continue
    x0,x1,y0,y1,pp=HOJA[q];pp*=float(KV.get('esc',1)) # esc=2.8 sal=outg sinsombra=1: las imágenes grandes, las que se ven al acercar la página
    if q=='mesa':ver();plano(0,-300,480,-300,300,MESA,'mesa');foto2(O+'mesa3.png',x0,x1,y0,y1,pp,MU);continue
    d=q in('corredera','detN');R=fondo(d);ob={'cuerpo':FIJ,'detR':FIJ,'corredera':MOV,'detN':MOV,'varilla':VAR,'pieza':PIE}[q];ver(ob);e=0
    if d:e=60;MOV.location.x=60*S;bpy.data.objects['techo'].location.x=(60-PP)*S # a mitad de la regla, para que la cabeza no le quite luz; el techo va con ella, y así refleja lo mismo que cuando mide PP
    if q=='varilla':VAR.location.x=XV*S;bpy.data.objects['techo'].location.x=34*S
    if 'solosombra' not in KV:foto2(O+q+'3.png',x0+e,x1+e,y0,y1,pp,MU)
    if 'sinsombra' not in KV:sombra(O+q+'3',R,ob,(x0+e,x1+e,y0,y1))
