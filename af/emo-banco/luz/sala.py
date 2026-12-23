#!/usr/bin/env python3
# sala.py <salida.esc>: la sala del laboratorio, con triángulos: muy luminosa, paredes y techo blancos, ventanales a la izquierda y detrás de quien mira, una claraboya (por ella entra el sol que da en la mesa), bancos de madera clara y armarios.
# El origen es el centro del tablero de nuestra mesa (suelo a −0,92 m); +z, hacia quien mira; el fondo de las simulaciones es −z
import numpy as np, sys
R=np.random.default_rng(7);T=[];A=[];E=[];S=[]
def tri(a,b,c,col,emi=(0,0,0),esp=0):T.append([*a,*b,*c]);A.append(col);E.append(emi);S.append(esp)
def quad(a,b,c,d,col,emi=(0,0,0),esp=0):tri(a,b,c,col,emi,esp);tri(a,c,d,col,emi,esp)
def caja(x0,x1,y0,y1,z0,z1,col,emi=(0,0,0),esp=0,giro=0,cx=None,cz=None):
    P=[(x,y,z) for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)]
    if giro:
        cx=(x0+x1)/2 if cx is None else cx;cz=(z0+z1)/2 if cz is None else cz;c,s=np.cos(giro),np.sin(giro);P=[(cx+(x-cx)*c+(z-cz)*s,y,cz-(x-cx)*s+(z-cz)*c) for x,y,z in P]
    for f in((0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)):quad(*[P[i] for i in f],col,emi,esp)
PAR=(.94,.93,.90);TEC=(.95,.95,.94);SUE=(.78,.71,.60);MAD=(.80,.62,.40);MAC=(.88,.77,.60);BLA=(.94,.94,.92);MET=(.42,.43,.44);NEG=(.05,.05,.055)
X0,X1,Y0,Y1,Z0,Z1=-4.2,4.4,-.92,2.1,-4.6,3.6
# suelo, algo brillante; techo con claraboya; paredes
quad((X0,Y0,Z0),(X1,Y0,Z0),(X1,Y0,Z1),(X0,Y0,Z1),SUE,esp=.045)
cx0,cx1,cz0,cz1=-2.15,-.95,1.35,2.65
for a,b,c,d in((X0,cx0,Z0,Z1),(cx1,X1,Z0,Z1),(cx0,cx1,Z0,cz0),(cx0,cx1,cz1,Z1)):quad((a,Y1,c),(b,Y1,c),(b,Y1,d),(a,Y1,d),TEC)
for a,b,c,d in((cx0,cx0,cz0,cz1),(cx1,cx1,cz0,cz1),(cx0,cx1,cz0,cz0),(cx0,cx1,cz1,cz1)):quad((a,Y1,c),(b,Y1,d),(b,Y1+.25,d),(a,Y1+.25,c),TEC)
quad((X0,Y0,Z0),(X1,Y0,Z0),(X1,Y1,Z0),(X0,Y1,Z0),PAR);quad((X1,Y0,Z0),(X1,Y0,Z1),(X1,Y1,Z1),(X1,Y1,Z0),(.92,.92,.90))
V=[(-4.1,-2.35),(-1.95,-.25),(.15,1.85),(2.2,3.4)];y0,y1=-.02,1.90
quad((X0,Y0,Z0),(X0,Y0,Z1),(X0,y0,Z1),(X0,y0,Z0),PAR);quad((X0,y1,Z0),(X0,y1,Z1),(X0,Y1,Z1),(X0,Y1,Z0),PAR)
bz=[Z0]+[v for q in V for v in q]+[Z1]
for i in range(0,len(bz),2):quad((X0,y0,bz[i]),(X0,y0,bz[i+1]),(X0,y1,bz[i+1]),(X0,y1,bz[i]),PAR)
for a,b in V:
    for z in(a,(a+b)/2-.03,b-.06):caja(X0-.10,X0+.03,y0,y1,z,z+.06,BLA)
    for y in(y0,1.30,y1-.06):caja(X0-.10,X0+.03,y,y+.06,a,b,BLA)
    caja(X0,X0+.22,y0-.05,y0,a-.05,b+.05,BLA)
    caja(X0+.03,X0+.12,-.80,-.18,a+.2,b-.2,BLA)  # radiador
# paneles de luz del techo
for x in(-2.9,-.6,1.7,3.6):
    for z in(-3.4,-1.2,.9):caja(x-.6,x+.6,Y1-.04,Y1-.01,z-.15,z+.15,(.9,.9,.9),(6.4,6.2,5.8))
W=[(-3.9,-2.2),(-1.8,-.1),(.3,2.0),(2.4,4.1)];wy0,wy1=.06,1.92
quad((X0,Y0,Z1),(X1,Y0,Z1),(X1,wy0,Z1),(X0,wy0,Z1),PAR);quad((X0,wy1,Z1),(X1,wy1,Z1),(X1,Y1,Z1),(X0,Y1,Z1),PAR)
bx=[X0]+[v for q in W for v in q]+[X1]
for i in range(0,len(bx),2):quad((bx[i],wy0,Z1),(bx[i+1],wy0,Z1),(bx[i+1],wy1,Z1),(bx[i],wy1,Z1),PAR)
for a,b in W:
    for x in(a,(a+b)/2-.03,b-.06):caja(x,x+.06,wy0,wy1,Z1-.03,Z1+.10,BLA)
    for y in(wy0,1.30,wy1-.06):caja(a,b,y,y+.06,Z1-.03,Z1+.10,BLA)
def aparato(x,z,w,h,d,col,fr=None,y=0):
    caja(x-w/2,x+w/2,y,y+h,z-d/2,z+d/2,col)
    if fr:caja(x-w/2+.012,x+w/2-.012,y+.014,y+h-.012,z+d/2,z+d/2+.002,fr)
def banco(x0,x1,z0,z1,fr=BLA):
    caja(x0,x1,-.036,0,z0,z1,MAC);caja(x0+.05,x1-.05,-.80,-.036,z0+.06,z1-.10,fr);caja(x0+.08,x1-.08,-.92,-.80,z0+.10,z1-.16,(.18,.18,.19))
    n=int((x1-x0)/.55)
    for i in range(n):
        a=x0+.05+(x1-x0-.1)*i/n;caja(a+.004,a+.012,-.79,-.05,z1-.10,z1-.097,(.30,.30,.30))
        for y in(-.20,-.45):caja(a+.16,a+.36,y,y+.018,z1-.10,z1-.085,MET)
def taburete(x,z,c=MAD):
    caja(x-.17,x+.17,-.26,-.22,z-.17,z+.17,c,giro=R.uniform(0,1.5))
    for a in(-.13,.13):
        for b in(-.13,.13):caja(x+a-.012,x+a+.012,-.92,-.26,z+b-.012,z+b+.012,MET)
    caja(x-.13,x+.13,-.66,-.64,z-.13,z+.13,MET)
# dos bancos de trabajo detrás del nuestro, con sus taburetes y aparatos
banco(-3.3,-.35,-3.25,-2.45);banco(.55,3.7,-3.25,-2.45)
for x in(-2.9,-2.1,-1.2,1.1,2.0,3.0):taburete(x,-2.12,(.74,.53,.31) if R.random()<.6 else (.80,.33,.07))
AZ,MF,GR=(.05,.09,.19),(.82,.80,.74),(.62,.62,.60)
aparato(-2.95,-2.95,.26,.20,.22,AZ,MF);aparato(-2.62,-2.95,.24,.18,.22,AZ,MF);aparato(-1.75,-2.85,.32,.15,.26,GR,(.10,.12,.12));aparato(-.95,-2.95,.18,.34,.18,(.74,.10,.08));aparato(1.05,-2.95,.24,.18,.22,AZ,MF);aparato(1.62,-2.85,.34,.24,.03,NEG,(.25,.45,.70));aparato(2.35,-2.95,.24,.13,.18,(.88,.60,.06));aparato(3.2,-2.9,.28,.22,.24,GR,MF)
for x,c in((-2.2,(.75,.09,.07)),(-1.35,(.08,.28,.60)),(1.95,(.10,.42,.20)),(2.8,(.75,.09,.07))):caja(x-.012,x+.012,0,.45,-2.95,-2.926,MET);caja(x-.09,x+.09,0,.02,-3.03,-2.85,c)
# pared del fondo: armarios bajos, encimera, pizarra blanca, estantes con cajas y carpetas, láminas y puerta
caja(X0,2.75,-.92,-.04,Z0,Z0+.45,BLA);caja(X0,2.75,-.04,0,Z0,Z0+.48,MAC)
for i in range(12):
    a=X0+.58*i;caja(a,a+.008,-.90,-.05,Z0+.45,Z0+.453,(.35,.35,.34));caja(a+.24,a+.34,-.12,-.105,Z0+.45,Z0+.47,MET)
caja(-1.75,1.05,.24,1.42,Z0,Z0+.03,(.55,.56,.57));caja(-1.71,1.01,.28,1.38,Z0+.03,Z0+.034,(.93,.93,.92))
for i in range(26):
    x,y=R.uniform(-1.6,.6),R.uniform(.40,1.28);c=[(.05,.12,.55),(.60,.05,.05),(.04,.32,.10),(.05,.05,.06)][R.integers(4)];caja(x,x+R.uniform(.08,.38),y,y+.012,Z0+.034,Z0+.036,c)
for y in(.55,1.02,1.50):
    caja(-4.05,-2.0,y-.022,y,Z0,Z0+.30,MAC);x=-4.0
    while x<-2.12:
        w=R.uniform(.035,.20);h=R.uniform(.18,.36);c=[(.70,.10,.07),(.07,.22,.52),(.85,.62,.10),(.86,.85,.80),(.10,.36,.22),(.88,.43,.10),(.30,.32,.34)][R.integers(7)];caja(x,x+w,y,y+h,Z0+.02,Z0+R.uniform(.18,.27),c);x+=w+R.uniform(.004,.05)
for x,y,w,h,c in((1.35,.35,.55,.80,(.09,.30,.55)),(2.05,.30,.60,.85,(.90,.72,.25))):caja(x,x+w,y,y+h,Z0,Z0+.012,(.90,.89,.85));caja(x+.04,x+w-.04,y+.30,y+h-.05,Z0+.012,Z0+.014,c);[caja(x+.06,x+w-.12,y+.05+.045*k,y+.062+.045*k,Z0+.012,Z0+.014,(.2,.2,.22)) for k in range(5)]
caja(3.05,4.05,-.92,1.18,Z0,Z0+.05,(.52,.32,.16));caja(3.12,3.98,-.90,1.12,Z0+.05,Z0+.06,(.60,.38,.20));caja(3.18,3.24,.06,.10,Z0+.06,Z0+.12,MET);caja(3.36,3.74,.45,1.0,Z0+.06,Z0+.064,(.55,.70,.80))
for x,w,h,c in((-3.9,.30,.22,(.86,.85,.80)),(-3.3,.22,.30,(.07,.22,.52)),(-2.7,.34,.18,(.30,.32,.34)),(1.5,.26,.25,(.75,.10,.07)),(2.1,.38,.20,(.80,.78,.70))):aparato(x,Z0+.22,w,h,.26,c)
# pared de la derecha: estantería de madera con libros, y tablón de corcho
caja(X1-.34,X1,-.92,1.55,-3.4,-1.2,MAC)
for y in(-.80,-.38,.04,.46,.88,1.24):
    z=-3.34;caja(X1-.36,X1-.30,y-.03,y,-3.4,-1.2,MAD)
    while z<-1.30:
        w=R.uniform(.025,.09);c=[(.62,.10,.08),(.08,.20,.45),(.80,.58,.12),(.84,.82,.76),(.10,.32,.20),(.80,.38,.10),(.25,.13,.30)][R.integers(7)];caja(X1-.37,X1-.33,y,y+R.uniform(.20,.31),z,z+w,c);z+=w+.004
caja(X1-.03,X1,.1,1.2,-.6,1.4,(.62,.42,.24))
for i in range(12):z,y=R.uniform(-.5,1.15),R.uniform(.18,.95);caja(X1-.034,X1-.03,y,y+.24,z,z+.18,[(.90,.89,.85),(.95,.85,.45),(.65,.82,.92),(.92,.70,.62)][R.integers(4)])
# plantas junto a las ventanas
def planta(x,y,z,r):
    caja(x-r*.35,x+r*.35,y,y+r*.6,z-r*.35,z+r*.35,(.62,.27,.13))
    for i in range(260):
        d=R.normal(size=3);d/=np.linalg.norm(d);d[1]=abs(d[1]);p=np.array([x,y+r*.8,z])+d*r*R.uniform(.35,1.0)*np.array([1,1.35,1]);u=R.normal(size=3)*r*.13;v=R.normal(size=3)*r*.13;g=R.uniform(.7,1.3);tri(p,p+u,p+v,(.10*g,.33*g,.07*g))
planta(-3.98,-.02,-2.15,.24);planta(-3.98,-.02,-.02,.20);planta(-3.6,-.92,-3.9,.62);planta(3.75,0,-4.35,.22)
# detrás de quien mira: otro banco y una pizarra oscura
banco(-2.8,2.9,2.55,3.3);caja(-2.8,-2.4,0,.5,2.8,3.1,AZ);aparato(1.9,2.9,.3,.2,.24,(.80,.78,.70))
n=len(T)
with open(sys.argv[1],'wb') as f:
    f.write(np.int32(n).tobytes());f.write(np.float32(T).tobytes());f.write(np.float32(A).tobytes());f.write(np.float32(E).tobytes());f.write(np.float32(S).tobytes());f.write(np.zeros(n,np.uint8).tobytes())
print(n,'triángulos')
