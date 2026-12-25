# lab.py: el laboratorio que se ve detrás del montaje, en 360 grados. Se modela a partir de las fotos del nuestro (mesas azules con canto negro y muebles crema con cajones, torretas de enchufes, tomas de gas con la punta verde, taburetes grises, ventanas de marco negro, pizarra, vitrinas, techo de placas con pantallas) y se fotografía con una cámara enfocada en el montaje: el desenfoque es el de un objetivo, un disco, y cada cosa sale tan borrosa como le toca por la distancia a la que está.
#   lab.py salida.exr ancho muestras [az0 az1 el0 el1]
# Medidas en metros. X, a la derecha del alumno; Y, hacia el fondo; Z, hacia arriba. El montaje está en el origen, sobre una mesa a 0,90 del suelo
import bpy,sys,math,random
from mathutils import Matrix,Vector
a=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]
SAL,ANC,SPP=a[0],int(a[1]),int(a[2]);REC=[float(v) for v in a[3:7]] if len(a)>6 else None;import os;FOC=float(os.environ.get('FOC','2.34'));LV=float(os.environ.get('LV','30'));RB=float(os.environ.get('RB','170'))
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
def rejilla(M,px,py,g,osc,ox=0,oy=0,ejes=(0,1),irr=.05):
    "juntas de un alicatado, un solado o unas placas: periodo px·py y ancho g; irr: cada pieza, de un tono algo distinto"
    N=M.node_tree.nodes;L=M.node_tree.links;B=N['Principled BSDF'];t=N.new('ShaderNodeNewGeometry');s=N.new('ShaderNodeSeparateXYZ');L.new(t.outputs['Position'],s.inputs[0]);o=[]
    def op(k,*v):
        q=N.new('ShaderNodeMath');q.operation=k
        for i,x in enumerate(v):
            if hasattr(x,'default_value') or hasattr(x,'links'):L.new(x,q.inputs[i])
            else:q.inputs[i].default_value=x
        return q.outputs[0]
    ids=[]
    for e,p,of in((ejes[0],px,ox),(ejes[1],py,oy)):
        u=op('DIVIDE',op('ADD',s.outputs[e],of+100*p),p);f=op('ABSOLUTE',op('SUBTRACT',op('FRACT',u),.5));o.append(op('GREATER_THAN',f,.5-g/p/2));ids.append(op('FLOOR',u))
    j=op('MAXIMUM',*o);w=N.new('ShaderNodeTexWhiteNoise');w.noise_dimensions='2D';c=N.new('ShaderNodeCombineXYZ');L.new(ids[0],c.inputs[0]);L.new(ids[1],c.inputs[1]);L.new(c.outputs[0],w.inputs['Vector'])
    k=op('ADD',op('MULTIPLY',w.outputs['Value'],2*irr),1-irr);k=op('MULTIPLY',k,op('SUBTRACT',1,op('MULTIPLY',j,1-osc)));v=N.new('ShaderNodeVectorMath');v.operation='SCALE';l=B.inputs['Base Color'].links
    if l:L.new(l[0].from_socket,v.inputs[0])
    else:v.inputs[0].default_value=B.inputs['Base Color'].default_value[:3]
    L.new(k,v.inputs['Scale']);L.new(v.outputs[0],B.inputs['Base Color']);return M
AZU=mat('mesa',(.235,.318,.400),.30,var=.05,esc=3);NEG=mat('canto',(.012,.012,.014),.45);CRE=mat('mueble',(.60,.575,.52),.42,var=.04);CRO=mat('cromo',(.72,.72,.72),.22,1);ZOC=mat('zocalo',(.05,.05,.052),.6)
TOR=mat('torre',(.56,.545,.50),.46,var=.03);ENC=mat('enchufe',(.20,.265,.38),.4);ROJ=mat('rojo',(.50,.022,.018),.35);GRI=mat('tubo gris',(.30,.32,.35),.4);VER=mat('verde',(.02,.17,.055),.35);HUE=mat('hueco',(.10,.10,.10),.7)
ASI=mat('asiento',(.42,.40,.375),.42,var=.05);PAT=mat('patas',(.016,.016,.018),.35);ALU=mat('aluminio',(.70,.70,.70),.32,.9);PAR=mat('pared',(.76,.755,.74),.75,var=.02,esc=1.5);TEC=mat('techo',(.74,.735,.715),.9,var=.02);BLA=mat('blanco',(.74,.74,.73),.4,var=.02)
MAR=mat('marco',(.022,.022,.024),.4);PIZ=mat('pizarra',(.030,.040,.038),.55,var=.30,esc=2.2);MAD=mat('madera',(.36,.19,.085),.45,var=.15,esc=9);PZB=mat('pizarra blanca',(.80,.80,.80),.16,var=.01);CAR=mat('carton',(.36,.24,.13),.8,var=.12);PAP=mat('papel',(.80,.80,.78),.8,var=0);CAJ=mat('caja aparato',(.025,.030,.055),.42);FRE=mat('frontal',(.62,.62,.60),.4);PUE=mat('puerta',(.33,.35,.36),.4,var=.04);AMA=mat('amarillo',(.62,.42,.02),.4);PER=mat('persiana',(.52,.52,.50),.6)
SUE=rejilla(mat('suelo',(.40,.355,.30),.30,var=.07,esc=2.5),.40,.40,.006,.55,irr=.05);PLA=rejilla(TEC,.60,.60,.022,.80,irr=.025);COL=[mat('c%d'%i,c,.45,var=.05) for i,c in enumerate([(.03,.10,.36),(.55,.20,.02),(.02,.20,.09),(.45,.03,.03),(.58,.40,.04),(.55,.55,.54),(.05,.05,.06),(.10,.30,.45),(.30,.31,.33),(.62,.60,.55)])]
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
# ---------------------------------------------------------------- muebles
def cajones(x0,x1,y,z0,z1,n,s=-1,tir=True):
    "frente de cajones o de puertas que mira hacia -Y (s=-1) o +Y"
    h=(z1-z0)/n
    for i in range(n):
        y0,y1=sorted((y,y+s*.018));caja(CRE,x0+.003,x1-.003,y0,y1,z0+i*h+.003,z0+(i+1)*h-.003,.003)
        if tir:
            zt=z0+(i+1)*h-(.045 if h<.25 else .09);xm=(x0+x1)/2;tubo(CRO,[(xm-.06,y+s*.018,zt),(xm-.06,y+s*.045,zt),(xm+.06,y+s*.045,zt),(xm+.06,y+s*.018,zt)],.005,8)
def isla(L,W,sem=0,hueco=()):
    "mesa con las esquinas cortadas, muebles debajo y huecos para sentarse"
    r=random.Random(sem);c=.28;P=[(-L/2+c,-W/2),(L/2-c,-W/2),(L/2,-W/2+c),(L/2,W/2-c),(L/2-c,W/2),(-L/2+c,W/2),(-L/2,W/2-c),(-L/2,-W/2+c)]
    prisma(NEG,P,.868,.896);prisma(AZU,[(x*(1-.004/L),y*(1-.006/W)) for x,y in P],.8965,.900)
    X=-L/2+.32;k=0
    while X<L/2-.75:
        w=.45 if k%2==0 else .75
        if k%2==0:
            for s in(-1,1):
                y=s*(W/2-.10);caja(CRE,X,X+w,min(y,s*.08),max(y,s*.08),.09,.862,.002);cajones(X,X+w,y,.10,.855,4 if r.random()<.65 else 1,s);caja(ZOC,X+.01,X+w-.01,min(s*(W/2-.15),s*.08),max(s*(W/2-.15),s*.08),0,.09,0)
        else:caja(CRE,X,X+w,-.012,.012,.09,.862,.002)
        X+=w;k+=1
def torre(a=0,rojo=True):
    with en(T(0,0,.900,a)):
        c=.055;x,y=.16,.13;P=[(-x+c,-y),(x-c,-y),(x,-y+c),(x,y-c),(x-c,y),(-x+c,y),(-x,y-c),(-x,-y+c)];prisma(TOR,P,0,.16);prisma(HUE,[(p*.985,q*.985) for p,q in P],.16,.164);prisma(TOR,P,.164,.60);prisma(TOR,[(p*1.03,q*1.03) for p,q in P],.60,.625)
        for s in(-1,1):
            for i in(-1,1):
                for z in(.30,.42):caja(ENC,i*.052-.045,i*.052+.045,min(s*y,s*(y+.012)),max(s*y,s*(y+.012)),z-.045,z+.045,.006)
            for z in(.30,.42):caja(ENC,min(s*x,s*(x+.012)),max(s*x,s*(x+.012)),-.045,.045,z-.045,z+.045,.006)
        if rojo:caja(ROJ,x-.02,x+.055,-.065,.065,.44,.585,.012)
def gas(a=0,d=1):
    with en(T(0,0,.900,a)):
        tubo(GRI,[(0,0,0),(0,0,.155),(.012,0,.18),(.035,0,.192),(.19,0,.192)],.014,12);tubo(VER,[(.19,0,.192),(.25,0,.186)],.019,14);tubo(GRI,[(.22,0,.175),(.225,0,.125)],.008,8);caja(TOR,.10,.36,-.075,.075,0,.010,.004);caja(HUE,.12,.34,-.058,.058,.0095,.0112,0)
def taburete(x,y,a=0,h=.60):
    with en(T(x,y,0,a)):
        cil(ASI,0,0,h-.045,h,.172,28);cil(PAT,0,0,.20,h-.045,.024,12);cil(CRO,0,0,h-.13,h-.045,.017,12)
        for i in range(5):
            t=2*pi*i/5;c,s=math.cos(t),math.sin(t);tubo(PAT,[(.02*c,.02*s,.36),(.15*c,.15*s,.32),(.21*c,.21*s,.17),(.245*c,.245*s,0)],.012,8)
        tubo(CRO,[(.213*math.cos(t),.213*math.sin(t),.16) for t in[2*pi*j/28 for j in range(29)]],.007,8)
def silla(x,y,a=0):
    "taburete alto con respaldo; el respaldo, hacia -Y"
    with en(T(x,y,0,a)):
        bm=malla(ASI);n=16;A=[]
        for th in(0,.022):
            F=[]
            for j in range(7):
                v=j/6;f=[]
                for i in range(n+1):
                    u=(i/n-.5)*2;ang=u*1.02;ra=.235-.02*v;xx=ra*math.sin(ang)*1.02;yy=.02-ra*math.cos(ang)-.055*v;zz=.79+.20*v*(1-.35*u*u);f.append(bm.verts.new(PIL[-1]@Vector((xx,yy-th,zz))))
                F.append(f)
            A.append(F)
        for k,F in enumerate(A):
            for j in range(6):
                for i in range(n):q=[F[j][i],F[j][i+1],F[j+1][i+1],F[j+1][i]];g=bm.faces.new(q if k else q[::-1]);g.smooth=True
        for j in(0,6):
            for i in range(n):q=[A[0][j][i],A[0][j][i+1],A[1][j][i+1],A[1][j][i]];bm.faces.new(q if j else q[::-1])
        for i in(0,n):
            for j in range(6):q=[A[0][j][i],A[0][j+1][i],A[1][j+1][i],A[1][j][i]];bm.faces.new(q if i else q[::-1])
        cil(ASI,0,.01,.615,.650,.205,30);tubo(PAT,[(-.09,-.08,.60),(-.09,-.225,.66),(-.09,-.275,.84)],.012,8);tubo(PAT,[(.09,-.08,.60),(.09,-.225,.66),(.09,-.275,.84)],.012,8);cil(PAT,0,0,.20,.615,.028,14)
        for i in range(5):
            t=2*pi*i/5+.3;c,s=math.cos(t),math.sin(t);tubo(PAT,[(.02*c,.02*s,.40),(.17*c,.17*s,.35),(.24*c,.24*s,.19),(.27*c,.27*s,0)],.013,8)
        tubo(CRO,[(.24*math.cos(t),.24*math.sin(t),.185) for t in[2*pi*j/28 for j in range(29)]],.008,8)
# ---------------------------------------------------------------- lo que hay encima de las mesas
Z=.900
def fuente(x,y,a=0,s=1.):
    with en(T(x,y,Z,a)):
        w,d,h=.20*s,.22*s,.145*s;caja(CAJ,-w/2,w/2,-d/2,d/2,.012,h,.008);caja(FRE,-w/2+.008,w/2-.008,-d/2-.004,-d/2+.004,.022,h-.012,.003);caja(NEG,-w*.40,-w*.02,-d/2-.0055,-d/2,h*.58,h*.82,0);caja(mat('led',(1.,.05,.03),em=2.5),-w*.36,-w*.08,-d/2-.0062,-d/2,h*.64,h*.76,0)
        for i in range(5):tubo(COL[[3,0,4,6,3][i]],[(-w*.36+i*w*.18,-d/2-.004,h*.28),(-w*.36+i*w*.18,-d/2-.020,h*.28)],.0062,10)
        for i in(-1,1):tubo(HUE,[(w*.12+(i+1)*w*.13,-d/2-.004,h*.70),(w*.12+(i+1)*w*.13,-d/2-.018,h*.70)],.011,12)
def soporte(x,y,h=.8,a=0,br=True):
    with en(T(x,y,Z,a)):
        for i in range(3):t=2*pi*i/3;tubo(NEG,[(0,0,.022),(.13*math.cos(t),.13*math.sin(t),.016)],.013,8);cil(NEG,.13*math.cos(t),.13*math.sin(t),0,.028,.016,10)
        cil(CRO,0,0,.01,h,.006,10)
        if br:zb=h*R.uniform(.62,.94);tubo(CRO,[(-.05,0,zb),(R.uniform(.12,.24),0,zb)],.005,8);caja(ALU,-.018,.018,-.018,.018,zb-.018,zb+.018,.003)
def cubeta(x,y,m,a=0,w=.22,d=.34,h=.13):
    with en(T(x,y,Z,a)):
        for q in((-w/2,-w/2+.006,-d/2,d/2),(w/2-.006,w/2,-d/2,d/2),(-w/2,w/2,-d/2,-d/2+.006),(-w/2,w/2,d/2-.006,d/2)):caja(m,*q,0,h*(.62 if q[3]<0 else 1),.002)
        caja(m,-w/2,w/2,-d/2,d/2,0,.006,.001)
        for i in range(5):caja(R.choice(COL),*(lambda u,v:(u-.03,u+.03,v-.035,v+.035))(R.uniform(-w/2+.05,w/2-.05),R.uniform(-d/2+.06,d/2-.06)),.008,h*R.uniform(.5,1.05),.003)
def cables(x,y,n=3,e=.16):
    for k in range(n):
        p=Vector((x+R.uniform(-e,e),y+R.uniform(-e,e),Z+.004));d=R.uniform(0,2*pi);P=[];w=R.uniform(-8,8)
        for i in range(46):
            w+=R.uniform(-2.6,2.6);w*=.93;d+=w*.022+.05;p=p+Vector((math.cos(d),math.sin(d),0))*.021;P.append((p.x,p.y,Z+.004+.010*k+.006*math.sin(i*.5)))
        tubo(COL[[3,0,4,6,2][R.randrange(5)]],P,.0028,6)
def papeles(x,y,n=3):
    for i in range(n):
        with en(T(x+R.uniform(-.09,.09),y+R.uniform(-.07,.07),Z+.0006*i+.0004,R.uniform(-.7,.7))):caja(PAP,-.105,.105,-.148,.148,0,.0008,0);[caja(HUE,-.08,-.08+R.uniform(.06,.15),.11-.018*j,.1135-.018*j,.0009,.0010,0) for j in range(11) if R.random()<.8]
def bolsa(x,y,a=0):
    with en(T(x,y,Z,a)):caja(NEG,-.17,.17,-.10,.10,0,.22,.07);tubo(NEG,[(-.08,-.10,.18),(-.10,-.17,.12),(-.08,-.15,.02)],.012,8)
def portatil(x,y,a=0):
    with en(T(x,y,Z,a)):caja(COL[8],-.17,.17,-.115,.115,0,.016,.004);caja(COL[6],-.17,.17,-.005,.005,0,.225,.004,M=T(0,.115,.012)@Matrix.Rotation(-.28,4,'X'));caja(mat('led azul',(.45,.62,.85),em=1.1),-.158,.158,-.0065,-.005,.012,.212,0,M=T(0,.115,.012)@Matrix.Rotation(-.28,4,'X'))
def rail(x,y,L=1.4,a=0):
    with en(T(x,y,Z,a)):caja(ALU,-L/2,L/2,-.045,.045,.055,.105,.004);[caja(NEG,u-.02,u+.02,-.10,.10,0,.055,.006) for u in(-L*.38,L*.38)];caja(ALU,-L*.2,-L*.2+.12,-.055,.055,.106,.15,.005);caja(COL[0],-L*.2-.008,-L*.2,-.055,.055,.104,.152,.002);caja(COL[0],-L*.2+.12,-L*.2+.128,-.055,.055,.104,.152,.002)
def osciloscopio(x,y,a=0):
    with en(T(x,y,Z,a)):caja(COL[9],-.16,.16,-.07,.07,.012,.17,.01);caja(COL[6],-.145,.04,-.0725,-.068,.035,.150,.003);caja(mat('led azul',(.45,.62,.85),em=1.1),-.135,.03,-.0735,-.072,.045,.142,0);[cil(HUE,.065+.03*(i%3),-.078,.05+.035*(i//3),.062+.035*(i//3),.009,10) for i in range(9)]
def vaso(x,y,h=.11,r=.035):cil(VID,x,y,Z,Z+h,r,20)
def cajita(x,y,a=0,m=None,w=.26,d=.19,h=.16,z=None):
    with en(T(x,y,Z if z is None else z,a)):caja(m or CAR,-w/2,w/2,-d/2,d/2,0,h,.004)
exec(open(__file__.replace('lab.py','sala.py')).read())
