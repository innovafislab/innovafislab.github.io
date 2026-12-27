# modelo.py: el laboratorio que rodea la mesa de cada práctica, en tres dimensiones. Se modela a partir de las fotos del nuestro (mesas azules con canto negro y muebles crema con cajones, torretas de enchufes, tomas de gas con la punta verde, taburetes grises, ventanas de marco negro, pizarra, vitrinas, techo de placas con pantallas).
# Cada pieza se hace dos veces: con todo su detalle, para fotografiarla (hornea.py), y en su versión ligera, unas pocas caras planas en las que se pega esa fotografía, que es lo que dibuja la página (common/lab3d.js).
# Medidas en metros. X, a la derecha; Y, hacia el fondo; Z, hacia arriba. El hueco de la mesa de la práctica es el centro, (0, 0). VAR=2: la mesa va contra la pared del sur, y la isla C se corre hacia el centro para dejarle sitio
import bpy,sys,math,random,os
from mathutils import Matrix,Vector
VAR=int(os.environ.get('VAR','1'))
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;R=random.Random(7);H=2.95;pi=math.pi
# ---------------------------------------------------------------- materiales
MT={}
def mat(n,c,r=.5,m=0,em=0,var=.06,esc=6,bump=0,coat=0,tr=0):
    if n in MT:return MT[n]
    M=bpy.data.materials.new(n);M.use_nodes=True;N=M.node_tree.nodes;L=M.node_tree.links;B=N['Principled BSDF'];MT[n]=M
    B.inputs['Roughness'].default_value=r;B.inputs['Metallic'].default_value=m
    if em:
        B.inputs['Emission Color'].default_value=(*c,1);B.inputs['Emission Strength'].default_value=em;B.inputs['Base Color'].default_value=(*c,1);return M
    if coat:B.inputs['Coat Weight'].default_value=coat
    if tr:B.inputs['Transmission Weight'].default_value=tr
    if var:
        t=N.new('ShaderNodeTexCoord');z=N.new('ShaderNodeTexNoise');z.inputs['Scale'].default_value=esc;z.inputs['Detail'].default_value=5;L.new(t.outputs['Object'],z.inputs['Vector'])
        x=N.new('ShaderNodeMapRange');x.inputs['From Min'].default_value=.3;x.inputs['From Max'].default_value=.7;x.inputs['To Min'].default_value=1-var;x.inputs['To Max'].default_value=1+var;L.new(z.outputs['Fac'],x.inputs['Value'])
        h=N.new('ShaderNodeVectorMath');h.operation='SCALE';h.inputs[0].default_value=c;L.new(x.outputs['Result'],h.inputs['Scale']);L.new(h.outputs[0],B.inputs['Base Color'])
        y=N.new('ShaderNodeMapRange');y.inputs['From Min'].default_value=.3;y.inputs['From Max'].default_value=.7;y.inputs['To Min'].default_value=max(.03,r*(1-2*var));y.inputs['To Max'].default_value=min(1,r*(1+2*var));L.new(z.outputs['Fac'],y.inputs['Value']);L.new(y.outputs['Result'],B.inputs['Roughness'])
    else:B.inputs['Base Color'].default_value=(*c,1)
    return M
AZU=mat('mesa',(.150,.242,.348),.36,var=.05,esc=3);NEG=mat('canto',(.012,.012,.014),.45);CRE=mat('mueble',(.60,.575,.52),.42,var=.04);CRO=mat('cromo',(.72,.72,.72),.22,1);ZOC=mat('zocalo',(.05,.05,.052),.6)
TOR=mat('torre',(.56,.545,.50),.46,var=.03);ENC=mat('enchufe',(.20,.265,.38),.4);ROJ=mat('rojo',(.50,.022,.018),.35);GRI=mat('tubo gris',(.30,.32,.35),.4);VER=mat('verde',(.02,.17,.055),.35);HUE=mat('hueco',(.10,.10,.10),.7)
ASI=mat('asiento',(.42,.40,.375),.42,var=.05);PAT=mat('patas',(.016,.016,.018),.35);ALU=mat('aluminio',(.70,.70,.70),.32,.9);PAR=mat('pared',(.76,.755,.74),.75,var=.02,esc=1.5);TEC=mat('techo',(.74,.735,.715),.9,var=.02);BLA=mat('blanco',(.74,.74,.73),.4,var=.02)
MAR=mat('marco',(.022,.022,.024),.4);PIZ=mat('pizarra',(.030,.040,.038),.55,var=.30,esc=2.2);MAD=mat('madera',(.36,.19,.085),.45,var=.15,esc=9);PZB=mat('pizarra blanca',(.80,.80,.80),.16,var=.01);CAR=mat('carton',(.36,.24,.13),.8,var=.12);PAP=mat('papel',(.80,.80,.78),.8,var=0);CAJ=mat('caja aparato',(.025,.030,.055),.42);FRE=mat('frontal',(.62,.62,.60),.4);PUE=mat('puerta',(.33,.35,.36),.4,var=.04);AMA=mat('amarillo',(.62,.42,.02),.4);PER=mat('persiana',(.52,.52,.50),.6)
SUE=mat('suelo',(.40,.355,.30),.30,var=.05,esc=2.5);PLA=TEC;COL=[mat('c%d'%i,c,.45,var=.05) for i,c in enumerate([(.03,.10,.36),(.55,.20,.02),(.02,.20,.09),(.45,.03,.03),(.58,.40,.04),(.55,.55,.54),(.05,.05,.06),(.10,.30,.45),(.30,.31,.33),(.62,.60,.55)])]
PAN=mat('pantalla',(1.,.975,.94),em=7.0);CIE=mat('cielo',(.80,.90,1.0),em=11.0)
def vidrio():
    M=bpy.data.materials.new('vidrio');M.use_nodes=True;N=M.node_tree.nodes;L=M.node_tree.links;N.clear();o=N.new('ShaderNodeOutputMaterial');x=N.new('ShaderNodeMixShader');t=N.new('ShaderNodeBsdfTransparent');t.inputs[0].default_value=(.95,.97,.96,1);g=N.new('ShaderNodeBsdfGlossy');g.inputs['Roughness'].default_value=.02;f=N.new('ShaderNodeFresnel');f.inputs[0].default_value=1.5;q=N.new('ShaderNodeNewGeometry');u=N.new('ShaderNodeMath');u.operation='SUBTRACT';u.inputs[0].default_value=1;L.new(q.outputs['Backfacing'],u.inputs[1]);w=N.new('ShaderNodeMath');w.operation='MULTIPLY';L.new(f.outputs[0],w.inputs[0]);L.new(u.outputs[0],w.inputs[1]);L.new(w.outputs[0],x.inputs[0]);L.new(t.outputs[0],x.inputs[1]);L.new(g.outputs[0],x.inputs[2]);L.new(x.outputs[0],o.inputs[0]);return M
VID=vidrio()
# ---------------------------------------------------------------- piezas. Todas las de un mismo material van a una sola malla
BM={};import bmesh
def malla(m):
    if m.name not in BM:BM[m.name]=(bmesh.new(),m)
    return BM[m.name][0]
I4=Matrix.Identity(4);PIL=[I4]
def T(x=0,y=0,z=0,a=0):return Matrix.Translation((x,y,z))@Matrix.Rotation(a,4,'Z')
class en:
    def __init__(s,M):s.M=M
    def __enter__(s):PIL.append(PIL[-1]@s.M)
    def __exit__(s,*q):PIL.pop()
def caja(m,x0,x1,y0,y1,z0,z1,b=.003,M=I4):
    bm=malla(m);q=bmesh.ops.create_cube(bm,size=1);v=q['verts'];bmesh.ops.transform(bm,matrix=PIL[-1]@M@Matrix.Translation(((x0+x1)/2,(y0+y1)/2,(z0+z1)/2))@Matrix.Diagonal((x1-x0,y1-y0,z1-z0,1)),verts=v)
    if b:bmesh.ops.bevel(bm,geom=list({e for w in v for e in w.link_edges}),offset=min(b,.3*min(x1-x0,y1-y0,z1-z0)),segments=2,affect='EDGES')
def prisma(m,P,z0,z1,b=.002):
    bm=malla(m);n=len(P);A=[bm.verts.new(PIL[-1]@Vector((x,y,z0))) for x,y in P];B=[bm.verts.new(PIL[-1]@Vector((x,y,z1))) for x,y in P];bm.faces.new(B);bm.faces.new(A[::-1])
    for i in range(n):bm.faces.new((A[i],A[(i+1)%n],B[(i+1)%n],B[i]))
def tubo(m,P,r,n=10):
    bm=malla(m);P=[Vector(p) for p in P];an=None;ax=None
    for i,p in enumerate(P):
        d=(P[min(i+1,len(P)-1)]-P[max(i-1,0)]).normalized()
        if ax is None:ax=d.orthogonal().normalized()
        ax=(ax-d*ax.dot(d)).normalized();ay=d.cross(ax);k=[bm.verts.new(PIL[-1]@(p+r*(math.cos(t)*ax+math.sin(t)*ay))) for t in [2*pi*j/n for j in range(n)]]
        if an:
            for j in range(n):f=bm.faces.new((an[j],an[(j+1)%n],k[(j+1)%n],k[j]));f.smooth=True
        else:bm.faces.new(k[::-1])
        an=k
    bm.faces.new(an)
def cil(m,x,y,z0,z1,r,n=20):tubo(m,[(x,y,z0),(x,y,z1)],r,n)
# ---------------------------------------------------------------- la versión ligera
# parche: unas caras con un trozo de imagen de w x h puntos. V, puntos (en el sistema de PIL); ST, dónde cae cada uno en ese trozo, de 0 a 1; e: a qué distancia por delante de la cara se empieza a mirar lo que hay (los tiradores y las cajas de enchufe quedan pintados en ella)
# k: los parches con la misma clave comparten la imagen del primero. molde(k): una pieza que se repite; solo se guarda y se fotografía la primera, y de las demás, dónde están
PCH=[];MOL={};COP=[];GR=['']; MO=[None];CLA={}
def par(V,ST,F,w,h,e=.012,k=None):
    m=MO[0]
    if m is not None:
        if not m['nuevo']:return
        M=m['M'].inverted()@PIL[-1];p=dict(V=[M@Vector(v) for v in V]);L=m['P']
    else:p=dict(V=[PIL[-1]@Vector(v) for v in V],g=GR[-1]);L=PCH
    p.update(ST=ST,F=F,w=max(2,math.ceil(w-1e-6)),h=max(2,math.ceil(h-1e-6)),e=e,de=None)
    if k is not None:
        if k in CLA:p['de']=CLA[k]
        else:CLA[k]=p
    L.append(p)
class grupo:
    def __init__(s,g):s.g=g
    def __enter__(s):GR.append(s.g)
    def __exit__(s,*q):GR.pop()
class molde:
    def __init__(s,k):s.k=k
    def __enter__(s):
        n=s.k not in MOL
        if n:MOL[s.k]=dict(P=[],M=PIL[-1].copy(),k=s.k)
        COP.append((s.k,PIL[-1].copy(),GR[-1]));MO[0]=dict(MOL[s.k],nuevo=n)
    def __exit__(s,*q):MO[0]=None
def cara(p,u,v,den,e=.012,k=None,dv=None):
    p,u,v=Vector(p),Vector(u),Vector(v);par([p,p+u,p+u+v,p+v],[(0,0),(1,0),(1,1),(0,1)],[(0,1,2),(0,2,3)],u.length*den,v.length*(dv or den),e,k)
def lcaja(x0,x1,y0,y1,z0,z1,den=220,e=.012,c='xXyYZ',k=None):
    a,b,d=x1-x0,y1-y0,z1-z0
    for q in c:
        p,u,v={'X':((x1,y0,z0),(0,b,0),(0,0,d)),'x':((x0,y1,z0),(0,-b,0),(0,0,d)),'Y':((x1,y1,z0),(-a,0,0),(0,0,d)),'y':((x0,y0,z0),(a,0,0),(0,0,d)),'Z':((x0,y0,z1),(a,0,0),(0,b,0)),'z':((x0,y1,z0),(a,0,0),(0,-b,0))}[q];cara(p,u,v,den,e,k and k+q)
def ltubo(P,r,n=4,den=60,e=.010,k=None):
    P=[Vector(p) for p in P];r*={3:1.19,4:1.10,5:1.06}.get(n,1.03);V=[];ST=[];F=[];ax=None;L=[0]
    for i in range(1,len(P)):L.append(L[-1]+(P[i]-P[i-1]).length)
    for i,p in enumerate(P):
        d=(P[min(i+1,len(P)-1)]-P[max(i-1,0)]).normalized()
        if ax is None:ax=d.orthogonal().normalized()
        ax=(ax-d*ax.dot(d)).normalized();ay=d.cross(ax)
        for j in range(n+1):t=2*pi*j/n;V.append(p+r*(math.cos(t)*ax+math.sin(t)*ay));ST.append((j/n,L[i]/L[-1]))
    for i in range(len(P)-1):
        for j in range(n):a=i*(n+1)+j;F+=[(a,a+1,a+n+2),(a,a+n+2,a+n+1)]
    par(V,ST,F,n,max(2,L[-1]*den),e,k)
def lpol(P,z,den,e=.012,k=None):
    X=[p[0] for p in P];Y=[p[1] for p in P];a,b=min(X),max(X);c,d=min(Y),max(Y);par([(x,y,z) for x,y in P],[((x-a)/(b-a),(y-c)/(d-c)) for x,y in P],[(0,i,i+1) for i in range(1,len(P)-1)],(b-a)*den,(d-c)*den,e,k)
def lpri(P,z0,z1,den,e=.012,k=None):
    "los costados de un prisma: una tira"
    n=len(P);L=[0]
    for i in range(n):a,b=P[i],P[(i+1)%n];L.append(L[-1]+math.hypot(b[0]-a[0],b[1]-a[1]))
    V=[];ST=[];F=[]
    for i in range(n):
        a,b=P[i],P[(i+1)%n];o=len(V);V+=[(*a,z0),(*b,z0),(*b,z1),(*a,z1)];ST+=[(L[i]/L[-1],0),(L[i+1]/L[-1],0),(L[i+1]/L[-1],1),(L[i]/L[-1],1)];F+=[(o,o+1,o+2),(o,o+2,o+3)]
    par(V,ST,F,L[-1]*den,(z1-z0)*den,e,k)
RED=lambda r,n,x=0,y=0:[(x+r*math.cos(2*pi*i/n),y+r*math.sin(2*pi*i/n)) for i in range(n)]
# puntos por metro de cada imagen, según de cuán cerca se ve: las islas (A, B, C y D), lo que hay en las paredes (V) y los objetos (O)
DEN=dict(A=240,B=150,C=225,D=200,V=155,O=250)
# ---------------------------------------------------------------- muebles
def cajones(x0,x1,y,z0,z1,n,s=-1,tir=True):
    "frente de cajones o de puertas que mira hacia -Y (s=-1) o +Y"
    h=(z1-z0)/n
    for i in range(n):
        y0,y1=sorted((y,y+s*.018));caja(CRE,x0+.003,x1-.003,y0,y1,z0+i*h+.003,z0+(i+1)*h-.003,.003)
        if tir:
            zt=z0+(i+1)*h-(.045 if h<.25 else .09);xm=(x0+x1)/2;tubo(CRO,[(xm-.06,y+s*.018,zt),(xm-.06,y+s*.045,zt),(xm+.06,y+s*.045,zt),(xm+.06,y+s*.018,zt)],.005,8)
def lmueble(x0,x1,y0,y1,s,den):
    "un cuerpo de cajones, del suelo al tablero: el frente (s: hacia -Y o +Y) y los dos costados"
    lcaja(x0,x1,y0,y1,0,.868,den,.05,'y' if s<0 else 'Y');lcaja(x0,x1,y0,y1,0,.868,den*.7,.012,'xX')
def isla(L,W,sem=0,den=170,frente=None):
    "mesa con las esquinas cortadas, muebles debajo y huecos para sentarse. frente: puntos por metro de los costados de -Y y de +Y"
    r=random.Random(sem);c=.28;P=[(-L/2+c,-W/2),(L/2-c,-W/2),(L/2,-W/2+c),(L/2,W/2-c),(L/2-c,W/2),(-L/2+c,W/2),(-L/2,W/2-c),(-L/2,-W/2+c)];fr=frente or (den,den)
    prisma(NEG,P,.868,.896);prisma(AZU,[(x*(1-.004/L),y*(1-.006/W)) for x,y in P],.8965,.900)
    lpol(P,.900,den,.034);n=len(P)
    for i in range(n):a,b=P[i],P[(i+1)%n];cara((*a,.866),(b[0]-a[0],b[1]-a[1],0),(0,0,.034),3,.006,'canto',60)
    X=-L/2+.32;k=0
    while X<L/2-.75:
        w=.45 if k%2==0 else .75
        if k%2==0:
            for s in(-1,1):
                y=s*(W/2-.10);caja(CRE,X,X+w,min(y,s*.08),max(y,s*.08),.09,.862,.002);cajones(X,X+w,y,.10,.855,4 if r.random()<.65 else 1,s);caja(ZOC,X+.01,X+w-.01,min(s*(W/2-.15),s*.08),max(s*(W/2-.15),s*.08),0,.09,0)
                f=y+s*.018;lmueble(X,X+w,min(f,s*.08),max(f,s*.08),s,fr[s>0])
        else:caja(CRE,X,X+w,-.012,.012,.09,.862,.002);lcaja(X,X+w,-.012,.012,.09,.868,60,.02,'yY')
        X+=w;k+=1
def torre(a=0,rojo=True):
    with en(T(0,0,.900,a)):
        c=.055;x,y=.16,.13;P=[(-x+c,-y),(x-c,-y),(x,-y+c),(x,y-c),(x-c,y),(-x+c,y),(-x,y-c),(-x,-y+c)];prisma(TOR,P,0,.16);prisma(HUE,[(p*.985,q*.985) for p,q in P],.16,.164);prisma(TOR,P,.164,.60);prisma(TOR,[(p*1.03,q*1.03) for p,q in P],.60,.625)
        for s in(-1,1):
            for i in(-1,1):
                for z in(.30,.42):caja(ENC,i*.052-.045,i*.052+.045,min(s*y,s*(y+.012)),max(s*y,s*(y+.012)),z-.045,z+.045,.006)
            for z in(.30,.42):caja(ENC,min(s*x,s*(x+.012)),max(s*x,s*(x+.012)),-.045,.045,z-.045,z+.045,.006)
        if rojo:caja(ROJ,x-.02,x+.055,-.065,.065,.44,.585,.012)
        with molde('torre'):
            lpri(P,0,.625,DEN['O'],.022);lpol(P,.625,80)
            if rojo:lcaja(x,x+.055,-.065,.065,.44,.585,DEN['O'],.01,'XyYZz')
def gas(a=0,d=1):
    with en(T(0,0,.900,a)):
        tubo(GRI,[(0,0,0),(0,0,.155),(.012,0,.18),(.035,0,.192),(.19,0,.192)],.014,12);tubo(VER,[(.19,0,.192),(.25,0,.186)],.019,14);tubo(GRI,[(.22,0,.175),(.225,0,.125)],.008,8);caja(TOR,.10,.36,-.075,.075,0,.010,.004);caja(HUE,.12,.34,-.058,.058,.0095,.0112,0)
        with molde('gas'):ltubo([(0,0,0),(0,0,.165),(.03,0,.192),(.19,0,.192)],.014,5,90);ltubo([(.19,0,.192),(.25,0,.186)],.019,5,120);ltubo([(.22,0,.180),(.225,0,.125)],.008,3,90)
def taburete(x,y,a=0,h=.60):
    with en(T(x,y,0,a)):
        cil(ASI,0,0,h-.045,h,.172,28);cil(PAT,0,0,.20,h-.045,.024,12);cil(CRO,0,0,h-.13,h-.045,.017,12);L=[]
        for i in range(5):
            t=2*pi*i/5;c,s=math.cos(t),math.sin(t);p=[(.02*c,.02*s,.36),(.15*c,.15*s,.32),(.21*c,.21*s,.17),(.245*c,.245*s,0)];L.append(p);tubo(PAT,p,.012,8)
        tubo(CRO,[(.213*math.cos(t),.213*math.sin(t),.16) for t in[2*pi*j/28 for j in range(29)]],.007,8)
        with molde('taburete'):
            lpri(RED(.172,16),h-.045,h,DEN['O'],.01);lpol(RED(.172,16),h,DEN['O'],.01);ltubo([(0,0,.20),(0,0,h-.045)],.022,6,70)
            for p in L:ltubo(p,.012,4,70)
            ltubo([(.213*math.cos(t),.213*math.sin(t),.16) for t in[2*pi*j/16 for j in range(17)]],.007,3,60)
# ---------------------------------------------------------------- lo que hay encima de las mesas
Z=.900
def fuente(x,y,a=0,s=1.):
    with en(T(x,y,Z,a)):
        w,d,h=.20*s,.22*s,.145*s;caja(CAJ,-w/2,w/2,-d/2,d/2,.012,h,.008);caja(FRE,-w/2+.008,w/2-.008,-d/2-.004,-d/2+.004,.022,h-.012,.003);caja(NEG,-w*.40,-w*.02,-d/2-.0055,-d/2,h*.58,h*.82,0);caja(mat('led',(1.,.05,.03),em=2.5),-w*.36,-w*.08,-d/2-.0062,-d/2,h*.64,h*.76,0)
        for i in range(5):tubo(COL[[3,0,4,6,3][i]],[(-w*.36+i*w*.18,-d/2-.004,h*.28),(-w*.36+i*w*.18,-d/2-.020,h*.28)],.0062,10)
        for i in(-1,1):tubo(HUE,[(w*.12+(i+1)*w*.13,-d/2-.004,h*.70),(w*.12+(i+1)*w*.13,-d/2-.018,h*.70)],.011,12)
        with molde('fuente%g'%s):lcaja(-w/2,w/2,-d/2,d/2,0,h,300,.024,'y');lcaja(-w/2,w/2,-d/2,d/2,0,h,150,.012,'xXYZ')
def soporte(x,y,h=.8,a=0,b=.78):
    "pie de tres patas con su varilla, una nuez a b de su altura y una varilla corta en ella"
    with en(T(x,y,Z,a)):
        zb=h*b;l=.18
        for i in range(3):t=2*pi*i/3;tubo(NEG,[(0,0,.022),(.13*math.cos(t),.13*math.sin(t),.016)],.013,8);cil(NEG,.13*math.cos(t),.13*math.sin(t),0,.028,.016,10)
        cil(CRO,0,0,.01,h,.006,10);tubo(CRO,[(-.05,0,zb),(l,0,zb)],.005,8);caja(ALU,-.018,.018,-.018,.018,zb-.018,zb+.018,.003)
        with molde('soporte%g'%h):
            for i in range(3):t=2*pi*i/3;ltubo([(0,0,.022),(.142*math.cos(t),.142*math.sin(t),.014)],.014,4,80)
            ltubo([(0,0,.01),(0,0,h)],.006,4,70);ltubo([(-.05,0,zb),(l,0,zb)],.005,4,70);lcaja(-.018,.018,-.018,.018,zb-.018,zb+.018,90,.008,'xXyYZ')
def cubeta(x,y,m,a=0,w=.22,d=.34,h=.13):
    r=random.Random(m.name)
    with en(T(x,y,Z,a)):
        for q in((-w/2,-w/2+.006,-d/2,d/2),(w/2-.006,w/2,-d/2,d/2),(-w/2,w/2,-d/2,-d/2+.006),(-w/2,w/2,d/2-.006,d/2)):caja(m,*q,0,h*(.62 if q[3]<0 else 1),.002)
        caja(m,-w/2,w/2,-d/2,d/2,0,.006,.001)
        for i in range(5):caja(r.choice(COL),*(lambda u,v:(u-.03,u+.03,v-.035,v+.035))(r.uniform(-w/2+.05,w/2-.05),r.uniform(-d/2+.06,d/2-.06)),.008,h*r.uniform(.5,1.0),.003)
        with molde('cubeta'+m.name+'%g'%h):
            lcaja(-w/2,w/2,-d/2,d/2,0,h,170,.01,'xXY');lcaja(-w/2,w/2,-d/2,d/2,0,h*.62,170,.01,'y');q=.004;zc=h*.60;cara((-w/2+q,-d/2+q,zc),(w-2*q,0,0),(0,d-2*q,0),260,.07)
            for p,u in(((-w/2+q,-d/2,zc),(0,d,0)),((w/2-q,d/2,zc),(0,-d,0)),((w/2,d/2-q,zc),(-w,0,0))):cara(p,Vector(u)*1,(0,0,h-zc),120,.004) if 0 else cara(Vector(p)+Vector(u),-Vector(u),(0,0,h-zc),120,.003)
def cables(x,y,n=3,e=.16):
    for k in range(n):
        p=Vector((x+R.uniform(-e,e),y+R.uniform(-e,e),Z+.004));d=R.uniform(0,2*pi);P=[];w=R.uniform(-8,8)
        for i in range(46):
            w+=R.uniform(-2.6,2.6);w*=.93;d+=w*.022+.05;p=p+Vector((math.cos(d),math.sin(d),0))*.021;P.append((p.x,p.y,Z+.004+.007*k+.004*math.sin(i*.5)))
        tubo(COL[[3,0,4,6,2][R.randrange(5)]],P,.0028,6)
def papeles(x,y,n=3):
    for i in range(n):
        with en(T(x+R.uniform(-.09,.09),y+R.uniform(-.07,.07),Z+.0006*i+.0004,R.uniform(-.7,.7))):caja(PAP,-.105,.105,-.148,.148,0,.0008,0);[caja(HUE,-.08,-.08+R.uniform(.06,.15),.11-.018*j,.1135-.018*j,.0009,.0010,0) for j in range(11) if R.random()<.8]
def portatil(x,y,a=0):
    with en(T(x,y,Z,a)):
        Q=T(0,.115,.012)@Matrix.Rotation(-.28,4,'X');caja(COL[8],-.17,.17,-.115,.115,0,.016,.004);caja(COL[6],-.17,.17,-.005,.005,0,.225,.004,M=Q);caja(mat('led azul',(.45,.62,.85),em=1.1),-.158,.158,-.0065,-.005,.012,.212,0,M=Q)
        with molde('portatil'):
            lcaja(-.17,.17,-.115,.115,0,.016,140,.01)
            with en(Q):lcaja(-.17,.17,-.005,.005,0,.225,150,.01,'yY');lcaja(-.17,.17,-.005,.005,0,.225,30,.004,'xXZ')
def rail(x,y,L=1.4,a=0):
    with en(T(x,y,Z,a)):
        c=-L*.2;caja(ALU,-L/2,L/2,-.045,.045,.055,.105,.004);[caja(NEG,u-.02,u+.02,-.10,.10,0,.055,.006) for u in(-L*.38,L*.38)];caja(ALU,c,c+.12,-.055,.055,.106,.15,.005);caja(COL[0],c-.008,c,-.055,.055,.104,.152,.002);caja(COL[0],c+.12,c+.128,-.055,.055,.104,.152,.002)
        with molde('rail%g'%L):lcaja(-L/2,L/2,-.045,.045,.055,.105,110,.01);[lcaja(u-.02,u+.02,-.10,.10,0,.055,90,.006) for u in(-L*.38,L*.38)];lcaja(c-.008,c+.128,-.055,.055,.105,.152,170,.008)
def osciloscopio(x,y,a=0):
    with en(T(x,y,Z,a)):
        caja(COL[9],-.16,.16,-.07,.07,.012,.17,.01);caja(COL[6],-.145,.04,-.0725,-.068,.035,.150,.003);caja(mat('led azul',(.45,.62,.85),em=1.1),-.135,.03,-.0735,-.072,.045,.142,0);[cil(HUE,.065+.03*(i%3),-.078,.05+.035*(i//3),.062+.035*(i//3),.009,10) for i in range(9)]
        with molde('osc'):lcaja(-.16,.16,-.07,.07,0,.17,280,.02,'y');lcaja(-.16,.16,-.07,.07,0,.17,120,.012,'xXYZ')
def cajita(x,y,a=0,m=None,w=.26,d=.19,h=.16,z=None):
    m=m or CAR
    with en(T(x,y,Z if z is None else z,a)):
        caja(m,-w/2,w/2,-d/2,d/2,0,h,.004)
        with molde('cajita'+m.name+'%g'%w):lcaja(-w/2,w/2,-d/2,d/2,0,h,130,.01)
def puesto(x,y,k):
    "lo que queda montado en un sitio de la mesa"
    if k==0:soporte(x,y,.75,R.uniform(0,6));fuente(x+.33,y+.05,R.uniform(-.4,.4));cables(x+.12,y-.10,3,.13)
    if k==1:rail(x+.10,y,1.15,R.uniform(-.12,.12));papeles(x-.35,y-.12,2)
    if k==2:portatil(x,y,R.uniform(-.4,.4));papeles(x+.34,y,3)
    if k==3:osciloscopio(x,y,R.uniform(-.3,.3));fuente(x+.36,y+.02,.15);cables(x+.15,y-.16,4,.13)
    if k==4:cubeta(x,y,COL[0],R.uniform(-.3,.3));cubeta(x+.30,y+.04,COL[1],R.uniform(-.2,.2),h=.10)
    if k==6:soporte(x,y,.62,1.,.86);soporte(x+.28,y+.06,.75,2.);cajita(x-.28,y,.3)
    if k==7:cajita(x,y,.2);cajita(x+.02,y,.35,COL[9],.2,.16,.11,Z+.16);cubeta(x+.36,y,COL[4],.1)
# ---------------------------------------------------------------- contra las paredes
def puerta(x,y,s,w=.92,h=2.08,m=None,ojo=True):
    a,b=sorted((y,y+s*.05));caja(ALU,x-w/2-.06,x+w/2+.06,a,b,0,h+.06,.004);a,b=sorted((y+s*.02,y+s*.065));caja(m or PUE,x-w/2,x+w/2,a,b,.005,h,.004)
    if ojo:caja(HUE,x-.13,x+.13,*sorted((y+s*.066,y+s*.070)),1.32,1.72,.002)
    tubo(CRO,[(x+w/2-.09,y+s*.065,1.03),(x+w/2-.09,y+s*.115,1.03),(x+w/2-.22,y+s*.115,1.03)],.010,8)
def vitrina(x,y,s,w=1.05,h=2.05,zb=.0,sem=0):
    "armario con baldas y puertas de cristal; lleno de cajas y aparatos"
    r=random.Random(sem);p=.42;f=y+s*p;a,b=sorted((y,f));t=.025
    for q in((x-w/2,x-w/2+t,a,b,zb,zb+h),(x+w/2-t,x+w/2,a,b,zb,zb+h),(x-w/2,x+w/2,a,b,zb+h-t,zb+h),(x-w/2,x+w/2,a,b,zb,zb+.09),(x-w/2,x+w/2,*sorted((y,y+s*.015)),zb,zb+h)):caja(BLA,*q,.002)
    n=int((h-.15)/.36);
    for i in range(n):
        z=zb+.09+i*(h-.12)/n;caja(BLA,x-w/2+t,x+w/2-t,*sorted((y+s*.015,f-s*.03)),z-.010,z+.010,.001);u=x-w/2+.05
        while u<x+w/2-.16:
            g=r.uniform(.07,.24);hh=r.uniform(.08,.27)
            if r.random()<.82:caja(r.choice(COL+[CAR,CAR,FRE,CAJ]),u,min(u+g,x+w/2-.04),*sorted((y+s*.08,y+s*r.uniform(.22,.34))),z+.011,z+hh,.004)
            u+=g+r.uniform(.01,.07)
    for u in(x-w/2,x):
        for q in((u+.004,u+.045),(u+w/2-.045,u+w/2-.004)):caja(BLA,*q,*sorted((f,f+s*.018)),zb+.09,zb+h-.02,.003)
        for q in((zb+.09,zb+.135),(zb+h-.065,zb+h-.02)):caja(BLA,u+.004,u+w/2-.004,*sorted((f,f+s*.018)),*q,.003)
        caja(VID,u+.04,u+w/2-.04,*sorted((f+s*.007,f+s*.011)),zb+.13,zb+h-.06,0)
    for q in(-.03,.03):tubo(CRO,[(x+q,f+s*.018,zb+h*.5-.05),(x+q,f+s*.035,zb+h*.5-.05),(x+q,f+s*.035,zb+h*.5+.05),(x+q,f+s*.018,zb+h*.5+.05)],.005,8)
    a,b=sorted((y,f+s*.018));lcaja(x-w/2,x+w/2,a,b,zb,zb+h,DEN['V'],.04,'y' if s<0 else 'Y');lcaja(x-w/2,x+w/2,a,b,zb,zb+h,60,.012,'xXZ')
def corrida(x0,x1,y0,y1,s,den,dt):
    "encimera pegada a la pared; s: hacia dónde miran sus cajones (+1, +X; -1, -X)"
    caja(NEG,x0,x1,y0,y1,.866,.896,.003);caja(AZU,x0+.002,x1-.002,y0+.002,y1-.002,.8965,.900,.001);y=y0+.05;k=0;f=x1-.05 if s>0 else x0+.05
    lcaja(x0,x1,y0,y1,.866,.900,dt,.034,'Z')
    for q in('X' if s>0 else 'x','y','Y'):
        a,b=x1-x0,y1-y0;p,u={'X':((x1,y0,.866),(0,b,0)),'x':((x0,y1,.866),(0,-b,0)),'y':((x0,y0,.866),(a,0,0)),'Y':((x1,y1,.866),(-a,0,0))}[q];cara(p,u,(0,0,.034),3,.006,'canto',60)
    while y<y1-.5:
        w=[.90,.45,.90,.60][k%4];w=min(w,y1-.05-y)
        if k%4!=2:
            caja(CRE,*sorted((f-s*.50,f)),y,y+w,.09,.862,.002);n=4 if k%4==1 else 1
            with en(Matrix.Translation((f,y,0))@Matrix.Rotation(pi/2 if s>0 else -pi/2,4,'Z')):
                if s>0:cajones(0,w,0,.10,.855,n,-1)
                else:cajones(-w,0,0,.10,.855,n,-1)
            caja(ZOC,*sorted((f-s*.5,f-s*.05)),y,y+w,0,.09,0)
            a,b=sorted((f+s*.018,f-s*.5));lcaja(a,b,y,y+w,0,.868,den,.05,'X' if s>0 else 'x');lcaja(a,b,y,y+w,0,.868,70,.004,'yY')
        y+=w;k+=1
# ---------------------------------------------------------------- la sala
X0,X1,Y0,Y1=-4.1,6.3,-6.3,7.9
caja(SUE,X0-.1,X1+.1,Y0-.1,Y1+.1,-.05,0,0);caja(PLA,X0-.1,X1+.1,Y0-.1,Y1+.1,H,H+.05,0)
# las losas y las placas las dibuja la página; aquí, solo la luz que les llega
with grupo('F%d'%VAR):cara((X0,Y0,0),(X1-X0,0,0),(0,Y1-Y0,0),28,.006)
with grupo('T'):cara((X0,Y1,H),(X1-X0,0,0),(0,Y0-Y1,0),14,.006)
def pantalla(x,y):
    a,b=.585,.285;caja(BLA,x-a-.015,x+a+.015,y-b-.015,y+b+.015,H-.012,H+.01,.002);caja(PAN,x-a,x+a,y-b,y+b,H-.016,H-.0125,0);[caja(ALU,x-a,x+a,y+q-.006,y+q+.006,H-.034,H-.012,0) for q in(-.19,-.095,0,.095,.19)];[caja(ALU,x+q-.004,x+q+.004,y-b,y+b,H-.034,H-.012,0) for q in[-.55+.11*i for i in range(11)]]
    with grupo('T'),en(T(x,y,0)),molde('pantalla'):cara((-.6,.3,H-.018),(1.2,0,0),(0,-.6,0),130,.02)
for y in(-4.5,-2.1,.9,3.3,5.7):
    for x in(-2.4,.0,2.4,4.8):pantalla(x,y)
for x,y in((-1.5,2.1),(1.5,4.5),(3.9,-.9),(-2.7,4.5),(1.5,-3.3)):
    caja(ALU,x-.285,x+.285,y-.285,y+.285,H-.010,H+.01,.002);[caja(HUE,x-.24,x+.24,y-.23+.057*i,y-.205+.057*i,H-.012,H-.0095,0) for i in range(9)]
    with grupo('T'),en(T(x,y,0)),molde('rejilla'):cara((-.3,.3,H-.014),(.6,0,0),(0,-.6,0),110,.02)
def pared_x(x,s,V):
    "pared en x, que mira hacia s; V: huecos de las ventanas [(y0,y1,z0,z1)]"
    y=Y0;g=.12;a,b=sorted((x,x-s*g))
    for y0,y1,z0,z1 in sorted(V):
        caja(PAR,a,b,y,y0,0,H,0);caja(PAR,a,b,y0,y1,0,z0,0);caja(PAR,a,b,y0,y1,z1,H,0);y=y1
    caja(PAR,a,b,y,Y1,0,H,0)
def ventana_x(x,s,y0,y1,z0,z1,n=3,per=(.35,.2,.5)):
    "carpintería negra de hojas correderas, con la persiana a media altura, y fuera, el cielo"
    m=.055;a,b=sorted((x+s*.012,x-s*.075))
    for q in((y0,y1,z0,z0+m),(y0,y1,z1-m,z1),(y0,y0+m,z0,z1),(y1-m,y1,z0,z1)):caja(MAR,a,b,*q,.004)
    w=(y1-y0-2*m)/n
    for i in range(n):
        u=y0+m+i*w
        if i:caja(MAR,a+.01,b-.01,u-.035,u+.035,z0+m,z1-m,.004)
        c,d=sorted((x-s*.045,x-s*.062));h=(z1-z0-2*m)*per[i%len(per)]
        for j in range(int(h/.045)):caja(PER,c,d,u+.036 if i else u,u+w-.036,z1-m-.045*(j+1)+.003,z1-m-.045*j,.004)
    c,d=sorted((x-s*.030,x-s*.034));caja(VID,c,d,y0+m,y1-m,z0+m,z1-m,0)
    caja(BLA,*sorted((x+s*.10,x-s*.012)),y0-.05,y1+.05,z0-.03,z0,.004)
def muro(q,d,a0,a1,rec=(),den=50):
    "una pared: q, el punto de a=0 y z=0; d, hacia dónde crece a (mirándola de frente, a la derecha). rec: [(a0,a1,z0,z1,puntos por metro)], lo que lleva puesto (ventanas, puertas, pizarra)"
    q,d=Vector(q),Vector(d);f=lambda a,b,z0,z1,n,e=.02:cara(q+d*a+Vector((0,0,z0)),d*(b-a),(0,0,z1-z0),n,e);a=a0
    for b0,b1,z0,z1,n in sorted(rec):
        if b0>a:f(a,b0,0,H,den)
        if z0>0:f(b0,b1,0,z0,den)
        f(b0,b1,z0,z1,n,.125);f(b0,b1,z1,H,den);a=b1
    f(a,a1,0,H,den)
VI=[(-4.9,-2.2,1.14,2.38),(-.9,1.9,1.14,2.38),(3.2,6.1,1.14,2.38)];VD=[(3.5,6.5,1.14,2.38)]
pared_x(X0,1,VI);pared_x(X1,-1,VD);caja(PAR,X0-.12,X1+.12,Y1,Y1+.12,0,H,0);caja(PAR,X0-.12,X1+.12,Y0-.12,Y0,0,H,0)
for k,v in enumerate(VI):ventana_x(X0,1,*v,per=[(.30,.62,.22),(.45,.45,.12),(.20,.38,.55)][k])
for v in VD:ventana_x(X1,-1,*v,per=(.30,.18,.62))
VE=lambda v,s,n:((min(s*v[0],s*v[1])-.055),(max(s*v[0],s*v[1])+.055),v[2]-.035,v[3]+.01,n)
muro((X0,0,0),(0,1,0),Y0,Y1,[VE(v,1,DEN['V']) for v in VI]) # a = y: de frente, desde dentro, la derecha es +Y
muro((X1,0,0),(0,-1,0),-Y1,-Y0,[VE(v,-1,100) for v in VD]+[(4.4-.54,4.4+.54,0,2.15,120),(1.28,2.72,1.08,2.02,130)])
muro((0,Y1,0),(1,0,0),X0,X1,[(-2.55-.53,-2.55+.53,0,2.52,100),(.905,4.395,.90,2.74,90),(-3.72,-3.36,.9,2.06,110)])
with grupo('S'):muro((0,Y0,0),(-1,0,0),-X1,-X0)
# fuera: el cielo y, más abajo, árboles y la fachada de enfrente, quemados por la luz, como en una foto hecha desde dentro
for s,x in((-1,X0-7),(1,X1+7)):
    a,b=sorted((x,x+s*.1));caja(CIE,a,b,-16,18,-2,9,0)
ARB=[mat('arbol%d'%i,c,.9,var=.30,esc=9) for i,c in enumerate([(.17,.215,.135),(.23,.265,.175),(.135,.185,.120)])];LAD=mat('ladrillo',(.52,.38,.28),.9,var=.1)
def luce(M,e):
    N=M.node_tree.nodes;L=M.node_tree.links;B=N['Principled BSDF'];l=B.inputs['Base Color'].links;L.new(l[0].from_socket,B.inputs['Emission Color']);B.inputs['Emission Strength'].default_value=e
for M in ARB:luce(M,9.)
luce(LAD,4.5)
for s,x in((-1,X0-4.5),(1,X1+4.5)):
    for i in range(34):
        y=-9+i*.68+R.uniform(-.3,.3);h=R.uniform(1.0,2.2);bm=malla(ARB[i%3]);q=bmesh.ops.create_icosphere(bm,subdivisions=3,radius=1);bmesh.ops.transform(bm,matrix=T(x+s*R.uniform(-.7,.7),y,h*.5)@Matrix.Diagonal((R.uniform(.6,1.),R.uniform(.6,1.),h,1)),verts=q['verts']);[setattr(v,'co',v.co+Vector((R.uniform(-.07,.07),R.uniform(-.07,.07),R.uniform(-.07,.07)))) for v in q['verts']]
    caja(LAD,*sorted((x+s*2.0,x+s*2.2)),-14,-1.5,-1,3.3,0);caja(LAD,*sorted((x+s*2.0,x+s*2.2)),9.,16,-1,2.7,0)
# el rodapié
caja(MAR,X0,X0+.012,Y0,Y1,0,.09,0);caja(MAR,X1-.012,X1,Y0,Y1,0,.09,0);caja(MAR,X0,X1,Y1-.012,Y1,0,.09,0);caja(MAR,X0,X1,Y0,Y0+.012,0,.09,0)
# ---------------------------------------------------------------- la pared del fondo: la puerta, las vitrinas, la pizarra, con su marco de aluminio, el cajetín de las tizas y restos de tiza, y el extintor
puerta(-2.55,Y1,-1);vitrina(-1.25,Y1,-1,sem=1);vitrina(-.18,Y1,-1,sem=2);vitrina(5.12,Y1,-1,sem=3)
Wp0,Wp1,zp0,zp1=.95,4.35,.98,2.20;caja(PIZ,Wp0,Wp1,Y1-.022,Y1-.004,zp0,zp1,0);[caja(ALU,*q,.004) for q in((Wp0-.035,Wp1+.035,Y1-.035,Y1-.002,zp1,zp1+.035),(Wp0-.035,Wp1+.035,Y1-.035,Y1-.002,zp0-.035,zp0),(Wp0-.035,Wp0,Y1-.035,Y1-.002,zp0,zp1),(Wp1,Wp1+.035,Y1-.035,Y1-.002,zp0,zp1),(Wp0+.3,Wp1-.3,Y1-.11,Y1-.03,zp0-.05,zp0-.035))]
[caja(BLA,1.6+.4*i,1.66+.4*i,Y1-.085,Y1-.065,zp0-.035,zp0-.022,.003) for i in range(4)]
caja(ROJ,-3.62,-3.46,Y1-.10,Y1,.95,1.50,.05);caja(ROJ,-3.67,-3.41,Y1-.02,Y1,1.75,2.02,.004);caja(VER,-2.82,-2.28,Y1-.05,Y1-.01,2.30,2.46,.006)
cil_=lambda m,r_,a,b,n=36:tubo(m,[(2.65,Y1-a,2.52),(2.65,Y1-b,2.52)],r_,n);cil_(MAR,.155,0,.035);cil_(BLA,.140,.035,.038)
for i in range(12):t=2*pi*i/12;tubo(MAR,[(2.65+.108*math.sin(t),Y1-.040,2.52+.108*math.cos(t)),(2.65+.126*math.sin(t),Y1-.040,2.52+.126*math.cos(t))],.0032 if i%3 else .0052,6)
for t,l,g in((math.radians(305),.072,.0050),(math.radians(48),.108,.0036)):tubo(MAR,[(2.65,Y1-.042,2.52),(2.65+l*math.sin(t),Y1-.042,2.52+l*math.cos(t))],g,6)
# las mesas corridas bajo las ventanas
corrida(X0,X0+.68,-5.3,7.0,1,165,160);corrida(X1-.66,X1,3.0,7.2,-1,110,105)
# ---------------------------------------------------------------- las islas
def isla_en(x,y,L,W,sem,tor,gasd,pu,ta,den,fr,giro=0):
    with en(T(x,y,0,giro)):
        isla(L,W,sem,den,fr)
        for q in tor:
            with en(T(q,0)):torre(0,True)
        for q,a in gasd:
            with en(T(q,0)):gas(a)
        for u,v,k in pu:puesto(u,v,k)
        for u,v in ta:taburete(u,v,R.uniform(0,6),.60)
isla_en(.55,2.675,4.9,1.45,11,(-1.55,1.55),((-.75,0),(.55,pi),(2.10,0)),((-1.95,.40,0),(-.78,-.40,3),(.35,.42,1),(1.98,.40,4),(-2.05,-.42,7),(.35,-.42,2),(1.15,-.42,6)),((-1.45,-1.04),(.62,-1.10),(1.95,-1.02),(-1.9,1.05),(.2,1.04),(1.5,1.08)),DEN['A'],(DEN['A'],110))
isla_en(.75,5.45,5.2,1.30,12,(-1.7,.35,2.1),((-.95,0),(1.35,pi)),((-2.15,-.30,6),(-.55,.30,7),(.95,-.32,0),(1.55,.32,3),(-1.05,-.36,1)),((-1.9,-.98),(-.5,-1.0),(1.7,-1.02)),DEN['B'],(130,80))
isla_en(4.05,-.55,3.6,1.45,13,(.15,),((-.75,0),(.95,pi)),((1.15,.32,4),(-.35,.36,0),(-1.25,.30,7),(.60,-.38,3)),((-.95,1.04),(.75,1.02)),DEN['D'],(80,DEN['D']),pi/2)
with grupo('C'):isla_en(.2,-3.35 if VAR==1 else -1.9,4.6,1.40,14,(-1.35,1.35),((-.55,0),(.60,pi)),((-1.75,.36,3),(-.55,.38,0),(.75,.38,6),(1.75,.34,2),(-1.65,-.38,1),(.25,-.38,4)),((-1.5,1.05),(-.15,1.08),(1.25,1.02),(-.9,-1.06),(1.0,-1.04)),DEN['C'],(110,DEN['C']))
# lo que hay sobre las mesas corridas
for y,k in((-4.4,7),(-2.8,3),(-1.4,4),(.3,6),(1.8,0),(3.3,7),(4.8,3),(6.2,4)):
    with en(T(X0+.36,y,0,pi/2)):puesto(0,0,k)
for y,k in((3.7,4),(4.8,0),(6.2,7)):
    with en(T(X1-.34,y,0,-pi/2)):puesto(0,0,k)
# ---------------------------------------------------------------- la pared de la derecha: vitrinas, la puerta de madera y la ducha; y la del sur
with en(Matrix.Translation((X1,0,0))@Matrix.Rotation(pi/2,4,'Z')):
    vitrina(1.15,0,1,sem=4);vitrina(.08,0,1,sem=5);puerta(-4.4,0,1,.95,2.08,MAD)
COR=mat('corcho',(.42,.27,.14),.9,var=.18,esc=60);caja(COR,X1-.014,X1,-2.68,-1.32,1.12,1.98,0);[caja(MAD,X1-.024,X1,*q,.003) for q in((-2.71,-1.29,1.98,2.01),(-2.71,-1.29,1.09,1.12),(-2.71,-2.68,1.09,2.01),(-1.32,-1.29,1.09,2.01))]
for y,z,w_,h_,m in((-2.50,1.62,.21,.297,PAP),(-2.22,1.70,.21,.297,PAP),(-2.44,1.27,.297,.21,PAP),(-1.93,1.60,.297,.42,mat('cartel',(.10,.24,.42),.6,var=.02)),(-1.55,1.68,.21,.297,mat('cartel2',(.62,.52,.22),.6,var=.02)),(-1.56,1.30,.21,.297,PAP),(-1.95,1.24,.21,.148,PAP)):
    a=R.uniform(-.035,.035)
    with en(Matrix.Translation((X1-.0145,y,z))@Matrix.Rotation(a,4,'X')):caja(m,-.0012,0,-w_/2,w_/2,-h_/2,h_/2,0);caja(ROJ,-.007,0,-.005,.005,h_/2-.022,h_/2-.012,.002);[caja(HUE if m is PAP else BLA,-.0016,-.0010,-w_*.40,-w_*.40+w_*R.uniform(.35,.80),h_*(.34-.075*j)-.0022,h_*(.34-.075*j)+.0022,0) for j in range(9) if R.random()<.85]
P_=[(X1-.10,-3.2,0),(X1-.10,-3.2,2.25),(X1-.16,-3.2,2.32),(X1-.62,-3.2,2.32)];tubo(AMA,P_,.021,12);cil(AMA,X1-.62,-3.2,2.20,2.32,.10,18);ltubo(P_,.021,5,60);lpri(RED(.10,8,X1-.62,-3.2),2.20,2.32,60);lpol(RED(.10,8,X1-.62,-3.2),2.32,40)
puerta(3.25,Y0,1,.95,2.08,MAD);vitrina(4.55,Y0,1,sem=6);vitrina(5.62,Y0,1,sem=8);vitrina(-2.92,Y0,1,sem=7);cara((3.25+.54,Y0+.05,0),(-1.08,0,0),(0,0,2.14),110,.09)
if VAR==1:caja(PZB,-1.6,1.9,Y0+.004,Y0+.022,.95,2.15,0);[caja(ALU,*q,.004) for q in((-1.63,1.93,Y0+.002,Y0+.035,2.15,2.18),(-1.63,1.93,Y0+.002,Y0+.035,.92,.95),(-1.63,-1.60,Y0+.002,Y0+.035,.95,2.15),(1.90,1.93,Y0+.002,Y0+.035,.95,2.15))]
with grupo('P'):cara((1.93,Y0+.030,.92),(-3.56,0,0),(0,0,1.26),70,.02)
# ---------------------------------------------------------------- a la escena
if os.environ.get('SINVID','1')=='1':BM.pop('vidrio')[0].free() # al fotografiar cada cara se mira de frente lo que hay detrás del cristal; con él puesto saldría negro
for n,(bm,m) in BM.items():
    me=bpy.data.meshes.new(n);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free();me.materials.append(m);o=bpy.data.objects.new(n,me);S.collection.objects.link(o)
    if n in('pantalla','cielo'):o.visible_shadow=False
W=bpy.data.worlds.new('w');S.world=W;W.use_nodes=True;W.node_tree.nodes['Background'].inputs[0].default_value=(.80,.90,1,1);W.node_tree.nodes['Background'].inputs[1].default_value=1.2
# el sol no entra; por las ventanas llega la luz del cielo
def area(p,d,w,h,e,c=(1,1,1)):
    L=bpy.data.lights.new('a','AREA');L.shape='RECTANGLE';L.size=w;L.size_y=h;L.energy=e;L.color=c;o=bpy.data.objects.new('a',L);S.collection.objects.link(o);o.location=p;o.rotation_euler=Vector(d).to_track_quat('-Z','Y').to_euler();o.visible_camera=False;o.visible_glossy=False;return o
LV=float(os.environ.get('LV','30'));RB=float(os.environ.get('RB','150'))
area(((X0+X1)/2,(Y0+Y1)/2,.93),(0,0,1),10.,13.6,RB,(1.,.975,.94))
for y0,y1,z0,z1 in VI:area((X0+.02,(y0+y1)/2,(z0+z1)/2),(1,0,-.12),1.1,y1-y0,LV*(y1-y0),(.92,.96,1.))
for y0,y1,z0,z1 in VD:area((X1-.02,(y0+y1)/2,(z0+z1)/2),(-1,0,-.12),1.1,y1-y0,LV*.8*(y1-y0),(.92,.96,1.))
r=S.render;r.engine='CYCLES';C=S.cycles;C.device='CPU';C.max_bounces=7;C.diffuse_bounces=4;C.glossy_bounces=3;C.transparent_max_bounces=10;C.caustics_reflective=C.caustics_refractive=False;C.sample_clamp_indirect=4.;S.view_settings.view_transform='Raw';r.resolution_percentage=100
