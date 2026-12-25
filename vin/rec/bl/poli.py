# poli.py: el tablero de «Cómo se usa el multímetro». Las medidas de la página (u) son 4 por milímetro; y, hacia abajo en la página
import sys;sys.path.insert(0,'/home/claude/w/bl')
from com import *
import bmesh
Q=sys.argv[1:] or ['prueba'];sc=nueva();sc.view_settings.look='None';sc.view_settings.view_transform='Khronos PBR Neutral';O='/home/claude/w/bl/out/'
# KG=2.5: las imágenes grandes, las que se ven al acercar la página (a bl/outg, con MG muestras)
import os;KG=float(os.environ.get('KG','1'))
if KG!=1:O='/home/claude/w/bl/outg/';sc.cycles.adaptive_threshold=.02;os.makedirs(O,exist_ok=True)
X=lambda x:x/4.;Y=lambda y:-y/4.
def rec(x,y,w,h,r=0,k=6):return rect(X(x),Y(y+h),X(x+w),Y(y),r/4.,k)
def vac(n):return enl(bpy.data.objects.new(n,None))
def ab(o,p):o.parent=p;return o
# ================= materiales =================
def plast(n,c,rug=.42,grano=.012,esc=26,**k):return liso(n,c,rug,0,grano,esc,**k)
TAB=plast('tablero','#efece2',.50,.010,30);CAJ=plast('caja','#dfe3e6',.44,.012,30);CAA=plast('cajaA','#b4bcc3',.44,.012,30);NEG=plast('negro','#15171a',.38,.008,30);NEB=liso('negroB','#0a0b0d',.12);GOM=plast('goma','#1c1e21',.62,.014,24)
AZU=plast('funda','#1b76c4',.52,.020,20);FRE=plast('frente','#dcdedb',.46,.012,32);ROJ=liso('rojo','#c4221c',.30);ROO=liso('rojoO','#7c1310',.40);MAN=plast('mando','#34383e',.46,.014,26);MAB=plast('mandoB','#454a52',.42,.012,26);BLA=liso('blanco','#f2f2ee',.40);CRE=liso('crema','#e8dfc4',.45);GRI=liso('gris','#d3d8dc',.42)
BAQ=liso('baquelita','#40241a',.22);BAQ.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.3;LAT=acero('laton',col=(.62,.42,.15,1),rug=.24);COB=acero('cobre',col=(.58,.25,.11,1),rug=.27,cep=1);EST=acero('estano',col=(.72,.73,.74,1),rug=.22);NIQ=acero('niquel',col=(.66,.66,.65,1),rug=.17);ALU=acero('alu',col=(.74,.75,.76,1),rug=.33)
VID=liso('vidrio','#0c1012',.10)
def rojito():
    k=Nd('ventana');k.set(Roughness=.07);k.b.inputs['Base Color'].default_value=(.012,.004,.005,1);return k.m
VEN=rojito()
# ================= piezas =================
G={n:vac(n) for n in('tablero','j1c','j1a','j3c','j3a','dcon','dcoff','acon','acoff','poli','mando','suelo')}
B=G['tablero'];ZT=3.
def tornillo(x,y,z,p,r=1.25,a=.5):
    torno('tn',[[0,z],[r,z],[r,z+.35],[r*.86,z+.58],[r*.45,z+.66],[0,z+.67]],NIQ,(X(x),Y(y),0),par=p);c,s=math.cos(a),math.sin(a)
    for d in(0,math.pi/2):
        q=[[-r*.55,-.13],[r*.55,-.13],[r*.55,.13],[-r*.55,.13]];C_,S_=math.cos(a+d),math.sin(a+d);extr('cz',[[X(x)+u*C_-v*S_,Y(y)+u*S_+v*C_] for u,v in q],z+.45,z+.685,NEG,.01,1,par=p)
def hilo(P,r,m,p,cic=False):
    # hilo que pasa por los puntos (u, u, mm); los de 4 datos llevan esquina viva suavizada
    c=bpy.data.curves.new('hilo','CURVE');c.dimensions='3D';c.bevel_depth=r*S;c.bevel_resolution=6;c.resolution_u=20;c.use_fill_caps=True;s=c.splines.new('BEZIER');s.bezier_points.add(len(P)-1)
    for q,a in zip(s.bezier_points,P):q.co=(X(a[0])*S,Y(a[1])*S,a[2]*S);q.handle_left_type=q.handle_right_type='AUTO'
    c.materials.append(m);o=enl(bpy.data.objects.new('hilo',c));o.parent=p;return o
def recta(x0,y0,x1,y1,p,z=4.0,r=.42):return hilo([[x0,y0,z],[x0+(x1-x0)*.33,y0+(y1-y0)*.33,z],[x0+(x1-x0)*.67,y0+(y1-y0)*.67,z],[x1,y1,z]],r,EST,p)
# tablero: plancha con el canto redondeado, líneas de separación y tornillos
extr('plancha',rec(12,12,806,632,16,8),0,ZT,TAB,.7,4,par=B)
for y in(298,504):extr('linea',rec(30,y-1.1,770,2.2),ZT-.02,ZT+.03,plast('lin','#c9c2ae',.5),.01,1,par=B)
for x,y,a in((27,27,.4),(803,27,1.1),(27,629,.2),(803,629,.8)):tornillo(x,y,ZT,B,1.15,a)
# borne de latón: casquillo torneado con su hueco para la punta
def borne(x,y,p=B,m=LAT):torno('borne',[[2.55,ZT],[2.55,ZT+.5],[2.35,ZT+.72],[2.05,ZT+.78],[1.95,ZT+1.55],[1.72,ZT+1.85],[1.25,ZT+1.92],[.95,ZT+1.70],[.75,ZT+1.0],[.70,ZT+.2],[0,ZT+.15]],m,(X(x),Y(y),0),par=p)
P_={'A1':(240,124),'B':(370,124),'C':(590,124),'G':(240,256),'G2':(590,256),'P':(240,368),'Q':(370,368),'S':(590,368),'N':(240,468),'K1':(50,566),'K2':(210,566),'L1':(270,566),'L2':(400,566),'M1':(460,566),'M2':(620,566)}
for x,y in P_.values():borne(x,y)
borne(590,468)
# hilos de cobre estañado
hilo([[160,124,4.0],[180,124,4.0],[210,124,4.0],[240,124,4.0]],.42,EST,B);hilo([[160,228,4.0],[174,230,4.0],[192,246,4.0],[214,256,4.0],[240,256,4.0]],.42,EST,B);recta(240,256,590,256,B)
hilo([[160,368,4.0],[180,368,4.0],[210,368,4.0],[240,368,4.0]],.42,EST,B);hilo([[160,452,4.0],[174,453,4.0],[190,461,4.0],[210,468,4.0],[240,468,4.0]],.42,EST,B);recta(240,468,590,468,B)
COL={0:'#17181a',1:'#6b3b18',2:'#c42a22',3:'#e2701c',4:'#eec01a',7:'#7a3fa0','g':'#c8982e'}
CUE_=Nd('cuerpoR');_n=CUE_.ruido((1.2,1.2,1.2),3,.5);CUE_.l(CUE_.mez(_n,lin('#dcc08c'),lin('#cda968')),CUE_.b.inputs['Base Color']);CUE_.set(Roughness=.30);CUE_.b.inputs['Coat Weight'].default_value=.55;CUE_.b.inputs['Coat Roughness'].default_value=.12;CUER=CUE_.m
def anillo(c):
    k=Nd('b'+str(c));k.b.inputs['Base Color'].default_value=lin(COL[c]);k.set(Roughness=.28 if c!='g' else .34,Metallic=.0 if c!='g' else .75);k.b.inputs['Coat Weight'].default_value=.55;k.b.inputs['Coat Roughness'].default_value=.12;return k.m
BAN={c:anillo(c) for c in COL}
def resis(x1,y1,x2,y2,b,p=B):
    cx,cy=(x1+x2)/2,(y1+y2)/2;v=abs(x2-x1)<1;z=ZT+2.75;R=lambda t:2.72 if abs(t)>6.1 else 2.72-.34*(1-max(0,(abs(t)-5.0)/1.1)**2) if abs(t)>5.0 else 2.38
    pr=[(-9,0),(-8.95,.75),(-8.7,1.55),(-8.2,2.25),(-7.5,2.62)]+[(t,R(t)) for t in[-7,-6.6,-6.1,-5.8,-5.5,-5.2,-5,-3,-1,1,3,5,5.2,5.5,5.8,6.1,6.6,7]]+[(7.5,2.62),(8.2,2.25),(8.7,1.55),(8.95,.75),(9,0)];g=vac('r');g.parent=p;g.location=(X(cx)*S,Y(cy)*S,z*S);g.rotation_euler[2]=-math.pi/2 if v else 0
    torno('res',[[r,t] for t,r in pr],CUER,(0,0,0),'x',72,par=g)
    for c,t0 in zip(b,(-5.25,-2.75,-.25,4.0)):
        t1=t0+1.38;r0=[[R(t0+(t1-t0)*i/6)+.035,t0+(t1-t0)*i/6] for i in range(7)];torno('banda',[[R(t0)-.1,t0-.02]]+r0+[[R(t1)-.1,t1+.02]],BAN[c],(0,0,0),'x',72,par=g)
    L=math.hypot(x2-x1,y2-y1)
    for s in(-1,1):
        def q(d):return [cx+(0 if v else s*d*4),cy+(s*d*4 if v else 0)]
        e=L/8;hilo([q(8.7)+[z],q(10.4)+[z-.1],q(12.2)+[4.4],q(14.5)+[4.0],q(e)+[4.0]],.40,EST,p)
resis(370,124,590,124,[1,0,0,'g']);resis(590,124,590,256,[1,2,0,'g']);resis(370,368,590,368,[1,0,2,'g']);resis(590,368,590,468,[4,7,1,'g']);resis(50,566,210,566,[4,7,3,'g'])
# condensador de película, amarillo, y electrolítico azul con su funda
AMA=liso('amarillo','#e7b616',.24);AMA.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.4
extr('c1',rec(305,546,60,40,5,6),ZT+.35,ZT+9.2,AMA,.75,4,par=B);extr('c1b',rec(309,550,52,32,3,5),ZT+9.1,ZT+9.26,AMA,.08,2,par=B)
hilo([[270,566,4.0],[288,566,4.0],[298,566,4.6],[307,566,6.2]],.40,EST,B);hilo([[363,566,6.2],[372,566,4.6],[382,566,4.0],[400,566,4.0]],.40,EST,B)
FUN=liso('azulE','#1f57ab',.26);FUN.node_tree.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.5;FUC=liso('azulC','#c3d3e8',.28);TIN=liso('tinta','#1c3560',.4)
g=vac('c2');g.parent=B;g.location=(X(534)*S,Y(566)*S,(ZT+5.35)*S)
torno('c2',[[0,-11.5],[3.9,-11.5],[4.3,-11.42],[4.55,-11.1]],ALU,(0,0,0),'x',96,par=g);torno('c2f',[[4.2,-11.42],[4.9,-11.38],[5.2,-11.0],[5.25,-10.4],[5.25,-9.6],[5.02,-9.2],[4.98,-8.8],[5.02,-8.4],[5.25,-8.0],[5.25,6.95]],FUN,(0,0,0),'x',96,par=g);torno('c2c',[[5.25,6.95],[5.262,6.98],[5.262,10.22],[5.25,10.25]],FUC,(0,0,0),'x',96,par=g);torno('c2g',[[5.25,10.25],[5.25,10.7],[5.1,11.1],[4.75,11.38],[4.2,11.42]],FUN,(0,0,0),'x',96,par=g);torno('c2h',[[4.4,11.3],[3.2,11.45],[1.4,11.5],[1.3,11.9],[.6,12.0],[0,12]],GOM,(0,0,0),'x',64,par=g)
for y in(2.05,-1.95):
    q=extr('men',rect(7.6,y-.24,9.6,y+.24),4.75,5.02 if False else 5.0,TIN,.02,1,par=g);q.location.z=(math.sqrt(5.262**2-y*y)-.02)*S;q.rotation_euler[0]=-math.asin(y/5.262)
hilo([[460,566,4.0],[474,566,4.0],[482,566,5.2],[489,566,8.35]],.42,EST,B);hilo([[582,566,8.35],[590,566,6.0],[600,566,4.1],[620,566,4.0]],.42,EST,B)
# ================= fuentes =================
XB=152 # los bornes, enteros dentro de la caja
def fuente(x,y,h,m,on,off,ky,cn):
    zc=ZT+8.;extr('caja',rec(x,y,132,h,10,8),ZT,zc,m,.9,4,par=B,hue=[circ(X(XB),Y(yy),1.75,40) for yy,c in cn]);extr('marco',rec(x+8,y+32,97,36,5,5),zc-.3,zc+.35,NEG,.22,3,par=B);extr('vent',rec(x+11,y+35,91,30,3,4),zc+.1,zc+.40,VEN,.08,2,par=B)
    # mando de la tensión, con su faldón moleteado; la raya se dibuja en la página
    cx,cy=X(x+50),Y(ky);torno('arand',[[4.35,zc-.1],[4.35,zc+.10],[4.2,zc+.16],[0,zc+.16]],plast('ar','#9aa2aa',.4),(cx,cy,0),par=B)
    n=36;P=[]
    for i in range(n):
        for t,q in((0,3.55),(.3,3.75),(.6,3.75),(.9,3.55)):w=2*math.pi*(i+t)/n;P.append([cx+q*math.cos(w),cy+q*math.sin(w)])
    extr('falda',P,zc+.15,zc+4.6,NEG,.25,3,par=B);torno('tapaM',[[3.45,zc+4.55],[3.2,zc+4.85],[2.9,zc+4.92],[2.7,zc+4.78],[0,zc+4.70]],MAN,(cx,cy,0),par=B)
    for i in range(11):
        w=math.radians(-135+27*i);r0,r1=4.75,5.35;e=.10;s_,c_=math.sin(w),math.cos(w);extr('mar',[[cx+s_*r0-c_*e,cy+c_*r0+s_*e],[cx+s_*r1-c_*e,cy+c_*r1+s_*e],[cx+s_*r1+c_*e,cy+c_*r1-s_*e],[cx+s_*r0+c_*e,cy+c_*r0-s_*e]],zc-.02,zc+.03,NEG,.01,1,par=B)
    for d in(-31,31):torno('pul',[[2.95,zc-.1],[2.95,zc+.14],[2.75,zc+.22],[2.62,zc+.10]],plast('arb','#8d959d',.4),(X(x+50+d),cy,0),par=B);torno('bot',[[2.55,zc-.1],[2.55,zc+.75],[2.35,zc+1.05],[1.9,zc+1.14],[0,zc+1.02]],BLA,(X(x+50+d),cy,0),par=B)
    # interruptor basculante, apagado y encendido
    bx,by=x+12,y+h-42;extr('mi',rec(bx-2,by-2,54,26,4,5),zc-.1,zc+.75,NEG,.3,3,par=B,hue=[rec(bx+2,by+2,46,18,1.5,3)])
    for p,s,mt in((on,1,plast('verde','#1f8a4c',.30,.004)),(off,-1,plast('apag','#3b4148',.36,.006))):
        g=vac('te');g.parent=p;g.location=(X(bx+25)*S,Y(by+11)*S,(zc+.35)*S);g.rotation_euler[1]=s*math.radians(9)
        V=[(-5.6,-2.1,0),(5.6,-2.1,0),(5.6,2.1,0),(-5.6,2.1,0)]
        def perf(u):return .85+.030*u*u
        N=16;ve=[];fa=[]
        for i in range(N+1):
            u=-5.55+11.1*i/N;zz=1.55-.026*(5.55**2-u*u);ve+=[(u*S,-2.05*S,-1*S),(u*S,-2.05*S,zz*S),(u*S,2.05*S,zz*S),(u*S,2.05*S,-1*S)]
        for i in range(N):
            for j in range(3):a=4*i+j;fa.append((a,a+4,a+5,a+1))
        fa.append((0,1,2,3));fa.append((4*N+3,4*N+2,4*N+1,4*N));e=bpy.data.meshes.new('tecla');e.from_pydata(ve,[],fa);e.materials.append(mt);b_=bmesh.new();b_.from_mesh(e);bmesh.ops.recalc_face_normals(b_,faces=b_.faces);b_.to_mesh(e);b_.free();q=enl(bpy.data.objects.new('tecla',e));q.parent=g;md=q.modifiers.new('b','BEVEL');md.width=.02;md.segments=3
        # I y O, en relieve blanco
        extr('I',rect(2.95,-.95,3.25,.95),-.1,.05,BLA,.01,1,par=g).location.z=(1.55-.026*(5.55**2-3.1**2))*S
        torno('Oo',[[.60,-.3],[.60,.10],[.88,.10],[.88,-.3]],BLA,(-3.1,0,1.55-.026*(5.55**2-3.1**2)),par=g).rotation_euler[1]=.16
    # bornes de salida
    for yy,c in cn:
        torno('hembra',[[2.6,zc-.1],[2.6,zc+.9],[2.35,zc+1.25],[1.85,zc+1.3],[1.70,zc+1.1],[1.68,zc-1]],c,(X(XB),Y(yy),0),par=B);torno('cas',[[1.68,zc-1],[1.68,zc+.80],[1.52,zc+.92],[1.30,zc+.86],[1.22,zc+.6],[1.22,zc+.1]],NIQ,(X(XB),Y(yy),0),par=B);torno('fondoB',[[1.24,zc+.3],[1.24,zc-6],[0,zc-6]],GOM,(X(XB),Y(yy),0),par=B)
fuente(34,70,196,CAJ,G['dcon'],G['dcoff'],174,((124,ROJ),(228,NEG)));fuente(34,336,166,CAA,G['acon'],G['acoff'],420,((368,GRI),(452,GRI)))
# ================= interruptores de cuchilla =================
def cuchilla(x0,x1,y,cer,abi):
    xa,xb=x0+16,x1-16;hx,kx=xa+13,xb-13;L=(kx-hx)/4.;extr('base',rec(xa,y-20,xb-xa,40,7,6),ZT,ZT+2.4,BAQ,.5,3,par=B);Z=ZT+2.4
    for sx,sy in((xa+6,y-13),(xb-6,y+13)):tornillo(sx,sy,Z,B,.62,.7)
    hilo([[x0,y,4.0],[x0+10,y,4.2],[xa+2,y,Z+.5],[hx-4,y,Z+.5]],.42,EST,B);hilo([[kx+4,y,Z+.5],[xb-2,y,Z+.5],[x1-10,y,4.2],[x1,y,4.0]],.42,EST,B)
    extr('pieA',rec(hx-9,y-13,18,26,3,3),Z,Z+.45,LAT,.12,2,par=B);extr('pieB',rec(kx-9,y-13,18,26,3,3),Z,Z+.45,LAT,.12,2,par=B)
    for s in(-1,1):
        for c,w in((hx,12),(kx,14)):extr('oreja',rec(c-w/2,y+s*7.2-1.7,w,3.4,1,3),Z+.3,Z+4.4,LAT,.18,2,par=B)
    torno('pasador',[[0,-2.7],[.62,-2.7],[.62,2.7],[0,2.7]],NIQ,(X(hx),Y(y),Z+2.9),'y',32,par=B)
    for p,a in((cer,0),(abi,math.radians(57))):
        g=vac('hoja');g.parent=p;g.location=(X(hx)*S,Y(y)*S,(Z+2.9)*S);g.rotation_euler[1]=-a
        extr('hoja',[[-1.0,-1.05],[L+2.0,-1.05],[L+2.0,1.05],[-1.0,1.05]],-.0,.62,COB,.10,2,par=g).rotation_euler[0]=0
        q=torno('mango',[[0,0],[1.25,.1],[1.5,.5],[1.35,1.6],[1.55,3.4],[1.75,5.4],[1.6,6.9],[1.1,7.6],[0,7.8]],NEG,(L+.6,0,.4),'z',48,par=g);torno('collar',[[0,0],[1.6,0],[1.6,.5],[1.35,.62],[0,.62]],LAT,(L+.6,0,.45),'z',40,par=g)
cuchilla(240,370,124,G['j1c'],G['j1a']);cuchilla(240,370,368,G['j3c'],G['j3a'])
# ================= multímetro =================
M=G['poli'];ZF=26.;DX,DY=1031,360
def funda():
    # funda de goma, algo entallada, con estrías en los costados
    P=[];x0,x1,y0,y1,r=834,1228,12,644,40
    for cx,cy,a in((x1-r,y0+r,0),(x0+r,y0+r,90),(x0+r,y1-r,180),(x1-r,y1-r,270)):
        for i in range(11):t=math.radians(a+9*i);P.append((cx+r*math.cos(t),cy-r*math.sin(t)))
        if a in(90,270):
            xa=x0 if a==90 else x1;s=1 if a==90 else -1;ys=[y0+r+(y1-y0-2*r)*k/24 for k in range(1,24)]
            for yy in(ys if a==90 else ys[::-1]):
                u=(yy-(y0+y1)/2)/((y1-y0)/2-r);P.append((xa+s*7*math.exp(-(u/.42)**4),yy))
    return [[X(a),Y(b)] for a,b in P]
extr('fondo',rec(846,24,370,608,24,8),0,ZF-9,GOM,.4,2,par=M);extr('funda',funda(),0,ZF+2.6,AZU,3.4,6,par=M,hue=[rec(850,28,362,600,25,8)])
for s,xx in((1,838.5),(-1,1223.5)):
    for i in range(9):extr('estria',rec(xx+7*s-4,266+i*15,8,6.4,3,4),ZF+1.5,ZF+3.3,AZU,.7,3,par=M)
extr('hundido',rec(850,28,362,600,25,8),ZF,ZF+2.72,plast('sombra','#0e3a66',.6,.01),.2,2,par=M,hue=[circ(X(x),Y(584),4.0,48) for x in(900,985,1070,1155)]+[circ(X(DX),Y(DY),22.2,120)])
extr('frente',rec(853,31,356,594,23,8),ZF,ZF+3.6,FRE,.85,4,par=M,hue=[circ(X(x),Y(584),4.0,48) for x in(900,985,1070,1155)]+[circ(X(DX),Y(DY),22.2,120)]);ZM=ZF+3.6
extr('marcoL',rec(870,44,322,136,13,7),ZM-.2,ZM+1.1,NEG,.42,4,par=M,hue=[rec(882,56,298,112,6,5)]);extr('cristal',rec(876,50,310,124,9,6),ZM+.4,ZM+1.16,NEB,.10,2,par=M,hue=[rec(884,58,294,108,5,5)]);LCD=plast('lcd','#a9b49c',.42,.004,40);extr('lcd',rec(880,54,302,116,5,5),ZM-.1,ZM+.12,LCD,.04,1,par=M)
extr('cama',rec(870,186,86,38,11,6),ZM-.3,ZM+.12,plast('som2','#b9bcba',.5),.1,2,par=M);extr('hold',rec(874,190,78,30,9,6),ZM,ZM+1.7,GOM,.65,4,par=M)
# hueco de la rueda: aro hundido
torno('aro',[[22.9,ZM-.1],[22.9,ZM+.10],[22.5,ZM+.30],[21.9,ZM+.34],[21.5,ZM+.1],[21.3,ZM-1.6],[0,ZM-1.6]],plast('aroP','#c3c7c6',.45),(X(DX),Y(DY),0),par=M,seg=160)
for k,x in(('A',900),('mA',985),('COM',1070),('V',1155)):
    c=NEG if k=='COM' else ROJ;torno('jack',[[4.75,ZM-.1],[4.75,ZM+.35],[4.55,ZM+.62],[3.75,ZM+.70],[3.4,ZM+.50],[3.3,ZM-1.]],c,(X(x),Y(584),0),par=M);torno('jackN',[[3.3,ZM-1.],[3.3,ZM+.15],[3.1,ZM+.25],[2.75,ZM+.1],[2.6,ZM-7],[0,ZM-7]],NEB if False else GOM,(X(x),Y(584),0),par=M);torno('jackM',[[1.75,ZM-7],[1.75,ZM-1.6],[1.6,ZM-1.4],[1.35,ZM-1.6],[1.35,ZM-7],[0,ZM-7]],NIQ,(X(x),Y(584),0),par=M)
# rueda selectora: disco y puente de agarre con su raya blanca
R=G['mando'];R.location=(X(DX)*S,Y(DY)*S,ZM*S)
torno('disco',[[20.4,-1.4],[20.4,1.7],[20.15,2.25],[19.5,2.55],[17.5,2.62],[0,2.45]],MAN,(0,0,0),par=R,seg=160)
def barra():
    # puente de agarre: más ancho en el centro, con flancos inclinados
    W,H,z1=5.6,20.6,10.2;V=[];F=[];n=40;lv=[(0,1.10,2.2),(.35,1.05,4.6),(.72,.93,8.2),(.92,.80,9.7),(1,.62,10.2)];pl=[]
    for i in range(n):
        t=2*math.pi*i/n;c,s=math.cos(t),math.sin(t);e=.42;x=W*math.copysign(abs(c)**e,c);y=H*math.copysign(abs(s)**(.30),s);pl.append((x,y))
    for _,k,z in lv:
        for x,y in pl:V.append((x*k*S,(y-(1-k)*math.copysign(2.6,y) if abs(y)>1 else y)*S,z*S))
    for h in range(len(lv)-1):
        for i in range(n):F.append((h*n+i,h*n+(i+1)%n,(h+1)*n+(i+1)%n,(h+1)*n+i))
    F.append(tuple((len(lv)-1)*n+i for i in range(n)));e=bpy.data.meshes.new('barra');e.from_pydata(V,[],F);e.materials.append(MAB)
    for p in e.polygons:p.use_smooth=True
    b_=bmesh.new();b_.from_mesh(e);bmesh.ops.recalc_face_normals(b_,faces=b_.faces);b_.to_mesh(e);b_.free();o=enl(bpy.data.objects.new('barra',e));o.parent=R;o.modifiers.new('s','SUBSURF').render_levels=2;return o
barra();extr('raya',rect(-.62,10.4,.62,17.6,.6,5),9.9,10.34,BLA,.12,2,par=R)
# ================= cables: clavija acodada y punta =================
LE={}
for n,c,cs in(('r',ROJ,ROO),('n',plast('negC','#1d1f22',.34,.004),NEB)):
    g=vac('cla'+n);LE['c'+n]=g
    # origen en el eje de la banana; el cable sale hacia abajo en la página
    extr('cu',[[-2.55,-9.0],[2.55,-9.0],[2.9,-3.0],[2.9,0],[-2.9,0],[-2.9,-3.0]],2.2,7.4,c,1.3,5,par=g);torno('cab',[[0,1.0],[3.3,1.0],[3.55,1.5],[3.55,8.0],[3.3,8.7],[2.7,9.0],[2.1,8.9],[1.85,8.4],[1.8,6.0],[0,6.0]],c,(0,0,0),par=g);torno('met',[[1.7,6.0],[1.7,7.9],[1.45,8.1],[1.15,7.9],[1.1,5.0],[0,5.0]],NIQ,(0,0,0),par=g)
    torno('alma',[[0,-8.6],[.95,-8.6],[.95,-13.6],[0,-13.6]],cs,(0,0,4.8),'y',32,par=g)
    for i in range(4):torno('ani',[[1.0,-9.2-i*1.15],[1.95-.12*i,-9.25-i*1.15],[1.98-.12*i,-9.9-i*1.15],[1.0,-9.95-i*1.15]],c,(0,0,4.8),'y',40,par=g).rotation_euler[0]=0
    p=vac('pun'+n);LE['p'+n]=p
    # origen en la punta; el mango, hacia arriba en la página
    torno('aguja',[[0,0],[.12,.15],[.42,1.6],[.5,2.4],[.5,5.2]],NIQ,(0,0,2.9),'y',32,par=p)
    torno('capu',[[.5,4.6],[1.0,4.7],[1.12,5.2],[1.12,6.1],[.9,6.3]],NEG,(0,0,2.9),'y',40,par=p)
    torno('guar',[[.9,6.0],[2.3,6.15],[2.55,6.5],[2.55,7.0],[2.2,7.45],[1.6,7.8]],c,(0,0,2.9),'y',56,par=p)
    pr=[[1.5,7.6],[1.62,8.4]]
    for i in range(7):y=9.4+i*1.35;pr+=[[1.74,y],[1.74,y+.70],[1.52,y+.86],[1.52,y+1.16]]
    pr+=[[1.74,19.0],[1.70,20.0],[1.45,20.8],[1.0,21.0]];torno('mang',pr,c,(0,0,2.9),'y',56,par=p);pr=[[.9,20.8]]
    for i in range(4):y=21.0+i*.85;pr+=[[1.05-.06*i,y],[1.05-.06*i,y+.5],[.86-.05*i,y+.6],[.86-.05*i,y+.8]]
    torno('fue',pr+[[.6,24.6],[0,24.6]],cs,(0,0,2.9),'y',40,par=p)
# ================= luz y vistas =================
mundo((.62,.64,.67),(.30,.31,.34),1.)
def luces(cx,cy,f=1.):
    luz('ventana',(cx-190,cy+210,260),(cx,cy,0),230,170,6200*f,(1,.985,.965));luz('panel',(cx+30,cy+60,420),(cx,cy,0),260,200,2600*f,(.97,.985,1));luz('rebote',(cx+230,cy-190,170),(cx,cy,0),170,120,900,(.95,.97,1))
def ver(*g):
    todos=list(G.values())+list(LE.values())
    def raiz(o):
        while o.parent:o=o.parent
        return o
    for o in bpy.data.objects:
        if o.type in('LIGHT','CAMERA') or o.name.startswith('rec'):continue
        o.hide_render=raiz(o) not in g
def fu(f,x,y,w,h,k=2,mu=64):foto(O+f,X(x),X(x+w),Y(y+h),Y(y),4*k if KG==1 else 8*KG,mu if KG==1 else int(os.environ.get('MG','20')))
BASE=(G['tablero'],G['j1c'],G['j3c'],G['dcon'],G['acon'])
if 'p2' in Q:recoge(0,-100,420,-260,60);luces(150,-80);ver(*BASE,G['poli'],G['mando']);fu('q2.png',20,56,420,230,2,20)
if 'p3' in Q:recoge(0,-100,420,-260,60);luces(150,-80);ver(*BASE,G['poli'],G['mando']);fu('q3.png',828,0,412,656,1,20)
if 'prueba' in Q:recoge(0,-100,420,-260,60);luces(150,-80);ver(*BASE,G['poli'],G['mando']);fu('q0.png',0,0,1240,656,.75,24)
if 'pcab' in Q:
    for i,k in enumerate(('cr','pr','cn','pn')):LE[k].location=(X(60+i*90)*S,Y(60 if k[0]=='c' else 150)*S,0)
    recoge(0,-100,420,-260,60);luces(40,-20);ver(*LE.values());fu('q1.png',0,0,400,180,2,32)

# ---- definitivas
if 'placa' in Q:recoge(0,-100,420,-260,60);luces(104,-82);ver(*BASE);fu('mm-placa.png',0,0,834,656,2,56)
if 'parche' in Q:recoge(0,-100,420,-260,60);luces(104,-82);ver(*BASE);fu('mm-pc1.png',116,92,64,158,2,72);fu('mm-pc2.png',116,350,64,124,2,72)
if 'cambios' in Q:
    recoge(0,-100,420,-260,60);luces(104,-82);ver(G['tablero'],G['j1a'],G['j3a'],G['dcoff'],G['acoff'])
    fu('mm-s1a.png',232,80,150,104,2,56);fu('mm-s2a.png',232,324,150,104,2,56);fu('mm-dcoff.png',40,218,64,34,2,56);fu('mm-acoff.png',40,454,64,34,2,56)
if 'poli_' in Q:recoge(0,-100,420,-260,60);luces(257,-82,1.22);ver(G['poli'],G['mando']);fu('mm-poli.png',818,0,422,656,2,56)
if 'rueda' in Q:
    recoge(0,-100,420,-260,60);luces(257,-82,1.22);ver(G['poli'],G['mando'])
    for i in range(22):R.rotation_euler[2]=-math.radians(i*360/22);fu('rue%02d.png'%i,939,268,184,184,2,36)
if 'cables' in Q:
    recoge(0,-100,420,-260,60)
    for k in('cr','cn'):LE[k].location=(X(60)*S,Y(60)*S,0);luces(15,-15);ver(LE[k]);fu('mm-%s.png'%k,20,28,96,108,3,72)
    for k in('pr','pn'):LE[k].location=(X(60)*S,Y(140)*S,0);LE[k].rotation_euler[2]=-math.radians(16);luces(15,-25);ver(LE[k]);fu('mm-%s.png'%k,20,14,120,176,3,72)
