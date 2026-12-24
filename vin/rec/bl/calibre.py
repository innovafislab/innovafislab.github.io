import sys;sys.path.insert(0,'/home/claude/w/bl')
from com import *
Q=sys.argv[1:] or ['prueba'];Z='Z' if 'det' in Q[0] else '';sc=nueva()
T='/home/claude/w/bl/tex/'
REG=acero('regla',marcas=(T+'regla'+Z+'.png',-14,160,-2.4,12.6),cep=1,rug=.25,col=(.64,.65,.665,1));NON=acero('nonio',marcas=(T+'nonio'+Z+'.png',-.9,28,-7.6,0),cep=1,rug=.23,col=(.68,.69,.705,1));ACE=acero('cuerpo',cep=0,rug=.27,col=(.60,.61,.63,1));PUL=acero('pulido',rug=.16,col=(.66,.67,.68,1));MOL=acero('moleteado',rug=.24,col=(.55,.56,.57,1));NEG=liso('negro','#0b0c0d',.5)
FIJ=enl(bpy.data.objects.new('fij',None));MOV=enl(bpy.data.objects.new('mov',None));VAR=enl(bpy.data.objects.new('var',None))
# ---- cuerpo fijo: regla, pata larga y pata corta
extr('regla',rect(-14,-2.4,160,12.6,.5,4),0,3.6,REG,.18,3,par=FIJ)
extr('pata',[[-14,-1.2],[0,-1.2],[0,-3.0],[-.75,-3.35],[-.75,-4.0],[0,-4.4],[0,-33.2],[-.9,-36.6,'c'],[-1.6,-37.2,'c'],[-3.6,-37.2,'c'],[-4.6,-36.4,'c'],[-7.6,-28.5,'c'],[-10.6,-18.5,'c'],[-12.9,-9,'c'],[-14,-3.6,'c']],.02,3.58,ACE,.22,3,par=FIJ)
extr('pata2',[[0,-20],[0,-33.0],[-.8,-36.2,'c'],[-1.7,-36.9,'c'],[-2.0,-34.0],[-1.7,-20]],3.2,3.72,PUL,.10,2,par=FIJ) # cara de medida, rectificada
extr('corta',[[0,11.6],[0,21.6],[.55,24.4,'c'],[1.0,24.7,'c'],[2.6,21.0,'c'],[4.6,16.4,'c'],[6.6,12.9,'c'],[7.4,11.6]],.05,1.75,ACE,.14,2,par=FIJ)
# ---- corredera
z0,z1=.1,5.4
extr('puente',[[-.9,9.9],[24.4,9.9],[24.4,-1],[28.0,-1],[28.0,15.0,],[27.4,15.6],[-.3,15.6],[-.9,15.0]],3.62,z1,ACE,.28,3,par=MOV)
extr('lomo',rect(-.9,12.7,28.0,15.6,.5,4),z0,3.7,ACE,.2,3,par=MOV)
extr('placa',rect(-.9,-7.6,28.0,0,.35,3),3.62,4.75,NON,.16,3,par=MOV)
extr('faldon',rect(-.9,-10.6,28.0,-2.5,.6,4),z0,4.35,ACE,.25,3,par=MOV)
for x,y in((25.9,-2.0),(25.9,-5.7)):
    torno('tor',[[0,4.4],[1.02,4.4],[1.02,4.98],[.92,5.10],[0,5.14]],PUL,(x,y,0),par=MOV);extr('ran',rect(x-.80,y-.13,x+.80,y+.13),5.0,5.16,NEG,.02,1,par=MOV)
extr('pataM',[[0,-9.4],[0,-33.2],[.9,-36.6,'c'],[1.6,-37.2,'c'],[3.6,-37.2,'c'],[4.6,-36.4,'c'],[7.6,-28.5,'c'],[10.4,-19.5,'c'],[12.2,-14.2,'c'],[13.8,-11.6,'c'],[17.0,-10.2,'c'],[17.0,-9.4]],.02,3.9,ACE,.22,3,par=MOV)
extr('pataM2',[[0,-20],[1.7,-20],[2.0,-34.0],[1.7,-36.9,'c'],[.8,-36.2,'c'],[0,-33.0]],3.5,4.02,PUL,.10,2,par=MOV)
extr('cortaM',[[0,12.72],[0,21.6],[-.55,24.4,'c'],[-1.0,24.7,'c'],[-2.6,21.0,'c'],[-4.6,16.4,'c'],[-6.4,13.4,'c'],[-7.2,12.72]],1.9,3.6,ACE,.14,2,par=MOV)
# rueda de avance, moleteada, en su horquilla
extr('horq',[[17.4,-9.8],[25.8,-9.8],[25.8,-12.0],[25.0,-12.9],[18.2,-12.9],[17.4,-12.0]],.6,3.3,ACE,.2,3,par=MOV)
def molet(n,x,y,r,nd,a,z0,z1,m,par):
    P=[]
    for i in range(nd):
        for t,q in((0,r-a),(.28,r),(.62,r),(.90,r-a)):w=2*math.pi*(i+t)/nd;P.append([x+q*math.cos(w),y+q*math.sin(w)])
    return extr(n,P,z0,z1,m,.12,2,par=par)
molet('rueda',21.6,-13.6,3.7,34,.20,1.0,4.6,MOL,MOV);torno('eje',[[0,4.4],[1.5,4.4],[1.5,4.92],[1.35,5.04],[.55,5.04],[.45,4.9],[0,4.9]],PUL,(21.6,-13.6,0),par=MOV);torno('cerco',[[1.9,4.58],[2.0,4.66],[2.85,4.66],[2.95,4.58]],PUL,(21.6,-13.6,0),par=MOV)
# tornillo que la fija, de cabeza moleteada
import bmesh
def cabeza(x,y0,y1,r,nd,a):
    P=[(0,y0)];o=[];prof=[(r-.35,y0),(r,y0+.3),(r,y1-.35),(r-.4,y1)];V=[];F=[];n=nd*4
    for h,(q,y) in enumerate(prof):
        for i in range(nd):
            for t,c in((0,-a),(.28,0),(.62,0),(.90,-a)):w=2*math.pi*(i+t)/nd;R=q+(c if 0<h<3 else 0);V.append(((x+R*math.cos(w))*S,y*S,(2.6+R*math.sin(w))*S))
    for h in range(3):
        for i in range(n):F.append((h*n+i,h*n+(i+1)%n,(h+1)*n+(i+1)%n,(h+1)*n+i))
    F.append(tuple(range(n)));F.append(tuple(reversed(range(3*n,4*n))));e=bpy.data.meshes.new('cab');e.from_pydata(V,[],F);bm=bmesh.new();bm.from_mesh(e);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(e);bm.free();e.materials.append(MOL);q=enl(bpy.data.objects.new('cab',e));q.parent=MOV
torno('cue',[[1.5,0],[1.5,1.2]],PUL,(16,15.4,2.6),'y',par=MOV);cabeza(16,16.3,20.2,2.45,30,.14)
# ---- varilla de profundidad: su extremo está en x = 0
extr('varilla',[[-70,4.0],[-.9,4.0],[0,4.7],[0,6.2],[-70,6.2]],.7,1.9,PUL,.12,2,par=VAR)
# ---- luces: una ventana arriba a la izquierda, tiras de luz que dan el brillo satinado del acero y un rebote abajo a la derecha
mundo((.10,.105,.115),(.05,.055,.065),1.)
def luces(cx=70):
    luz('ventana',(cx-150,170,170),(cx-10,0,0),170,110,2900,(1,.985,.965));luz('panel',(cx-30,60,340),(cx-20,0,0),260,150,520,(.97,.985,1));luz('rebote',(cx+190,-150,110),(cx+30,-10,0),150,80,420,(.95,.97,1))
    for x,w,W in((cx-60,34,430),(cx+40,20,240),(cx+104,34,330)):
        o=luz('tira',(x,0,104),(x+4,0,0),w,260,W,(1,.995,.985));o.rotation_euler[2]+=.42
def ver(*g):
    for o in bpy.data.objects:
        if o.parent in(FIJ,MOV,VAR,PIE):o.hide_render=o.parent not in g
O='/home/claude/w/bl/out/'
# ---- la pieza: un cilindro de madera de haya, de 12 mm, tumbado entre las bocas
def madera():
    k=Nd('haya');g=k.ruido((.16,2.6,2.6),5,.6,dist=.5);v=k.ruido((.55,17,17),3,.55);p=k.ruido((1.5,30,30),2,.5);m=k.ruido((.5,.5,.5),2,.5)
    b=k.rampa(g,(.30,lin('#c08a55')),(.47,lin('#d9ab76')),(.62,lin('#e6c08e')),(.78,lin('#cc9a63')));b=k.mez(k.mat(k.rampa(v,(.40,0),(.68,1)),'MULTIPLY',.40),b,lin('#a9713f'));b=k.mez(k.mat(k.rampa(p,(.60,0),(.72,1)),'MULTIPLY',.55),b,lin('#7c4c26'));b=k.mez(k.mat(m,'MULTIPLY',.30),b,lin('#b98350'))
    k.l(b,k.b.inputs['Base Color']);k.set(Roughness=.46);k.b.inputs['Coat Weight'].default_value=.16;k.b.inputs['Coat Roughness'].default_value=.35;k.l(k.relieve(k.mat(p,'ADD',v),.22,.05),k.b.inputs['Normal']);return k.m
PIE=enl(bpy.data.objects.new('pie',None));torno('pieza',[[0,-3],[6,-3],[6,60],[0,60]],madera(),(0,-22,6),'x',160,par=PIE)
if 'cuerpo' in Q:luces(70);recoge(0,-80,260,-100,90);ver(FIJ);foto(O+'cuerpo.png',-20,172,-43,31,12,64)
if 'corredera' in Q:luces(40);recoge(0,-80,260,-100,-2.4,'a');recoge(0,-80,260,12.6,90,'b');recoge(3.6,-80,260,-2.4,12.6,'c');ver(MOV);foto(O+'corredera.png',-14,38,-43,31,12,64)
if 'varilla' in Q:luces(110);VAR.location.x=165*S;recoge(0,-80,260,-100,90);ver(VAR);foto(O+'varilla.png',99,173,0,10,12,64)
if 'pieza' in Q:luces(40);recoge(0,-80,260,-100,90);ver(PIE);foto(O+'pieza.png',-2,54,-33,-11,12,64)
if 'detR' in Q:luces(30);ver(FIJ);foto(O+'detR.png',-7,80,-2.6,5.0,44,48)
if 'detN' in Q:luces(30);recoge(3.6,-80,260,-2.4,12.6,'c');ver(MOV);foto(O+'detN.png',-2.4,23.6,-5.2,.8,44,48)
if 'prueba' in Q:luces(70);MOV.location.x=23.65*S;VAR.location.x=(160+23.65)*S;recoge(0,-60,260,-70,60);ver(FIJ,MOV,VAR,PIE);foto(O+'p3.png',-18,192,-41,28,6,32)
