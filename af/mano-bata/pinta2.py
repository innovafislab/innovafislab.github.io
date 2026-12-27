# pinta2.py: la piel de una mano joven (sin venas marcadas, con pocas arrugas y las uñas más claras), punto a punto; sale de pinta.py y deja joven_c.png, joven_n.png y joven_r.png. La piel de la mano, punto a punto: relieve (mm), color y aspereza, a partir del sitio de cada punto en la mano. Deja joven_h.npy, joven_c.png, joven_n.png y joven_r.png
import numpy as np,cv2,sys,time
from mapa import *
T0=time.time();R=2048;M,C,C0=mapa(R);ok=C;P=M[ok][:,:3].copy();N=M[ok][:,3:6].copy();N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9;Fi=np.clip(M[ok][:,6:],0,1);n=len(P);f32=np.float32
PX=.170 # mm por punto (se mide abajo)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)).astype(f32)
ga=lambda x,w:np.exp(-(x/w)**2).astype(f32)
def campo(v,fill=0):o=np.full((R,R),fill,f32);o[ok]=v;return o
fd=Fi.argmax(1)+1;fm=Fi.max(1);MF={f:ss(.12,.55,Fi[:,f-1]) for f in range(1,6)}
K={(f,k):coo(P,f,k) for f in range(1,6) for k in(1,2,3,4)}
nz=N[:,2]
# cuánto mira al dorso (1) o a la palma (0)
dor=ss(-.25,.35,nz)
for f in range(1,6):
    a2=np.abs(K[(f,2)][1]);a3=np.abs(K[(f,3)][1]);a=np.where(K[(f,3)][0]>-6,a3,a2);d=ss(2.05,1.35,a);dor=dor*(1-MF[f])+d*MF[f]
# ---- ruidos
W1=ruido(P,9,3,.5,1);W2=ruido(P,3.2,2,.5,2);W3=ruido(P,1.3,2,.5,3);WB=ruido(P,24,2,.5,4)
h=np.zeros(n,f32);cav=np.zeros(n,f32);rojo=np.zeros(n,f32)
def linea(s,w,d,m,kc=.8,la=.22):
    # un pliegue: surco estrecho con los bordes un poco levantados
    global h,cav
    g=ga(s,w)*m;h-=d*g;h+=d*la*ga(np.abs(s)-w*2.1,w*1.5)*m;cav+=np.minimum(1.,d/.45)*g*kc
rg=np.random.default_rng(5)
# ---- pliegues del dorso en los nudillos de los dedos
def nudillo(f,k,L,anc,prof,ext,curv):
    # L: sitio de cada pliegue (mm); anc: hasta dónde llegan; ext: media anchura (mm); curv: cuánto se arquean hacia fuera
    s,a,r=K[(f,k)];c,ax_,D,S=ART[(f,k)];X=(P-c.astype(f32))@S.astype(f32);m0=MF[f]*ss(anc*1.7,anc*1.0,np.abs(s))*dor;wob=.50*W2+.24*W3
    for s0 in L:
        e=ext*(1-.22*(abs(s0)/anc)**1.5)*rg.uniform(.84,1.08);x=X/ext;q=s-(s0*(1+curv*x*x)+np.sign(s0+.01)*curv*1.4*x*x+wob*rg.uniform(.7,1.2)+rg.uniform(-.35,.35)*x);d=.66*prof*(np.exp(-(s0/(anc*.62))**2)*.80+.20)*rg.uniform(.70,1.2);c0=rg.uniform(-.9,.9);roto=ss(-.62,-.15,ruido(np.stack([X*.45,np.full(n,s0*3+f*11,f32),np.full(n,k*5.,f32)],1),2.2,1,.5,60))
        linea(q,rg.uniform(.19,.30),d,m0*ss(e+1.4,e-1.8,np.abs(X-c0))*roto,.45)
for f in range(2,6):
    e=1. if f<5 else .82
    nudillo(f,2,np.array([-8.4,-7.1,-5.9,-4.8,-3.8,-2.9,-2.1,-1.3,-.5,.3,1.1,1.9,2.8,3.8,4.9,6.1,7.4])*e,8.0*e,.25,7.4*e,.34);nudillo(f,3,np.array([-4.2,-3.3,-2.5,-1.8,-1.1,-.4,.3,1.0,1.8,2.7])*e,4.2*e,.14,6.2*e,.22);nudillo(f,1,[-7.5,-5.8,-4.2,-2.7,-1.2,.3,1.9,3.6,5.4],8.2,.085,7.5,.10)
nudillo(1,3,[-7.0,-5.8,-4.7,-3.7,-2.8,-1.9,-1.0,-.2,.7,1.7,2.8,4.0],7.0,.23,8.6,.26);nudillo(1,2,[-6,-4.4,-3,-1.6,0,1.6,3.4,5],6.4,.10,8.0,.18)
# ---- pliegues de la cara de la palma
def flex(f,k,L,prof):
    s,a,r=K[(f,k)];aa=np.abs(K[(f,max(k,2))][1]);m=MF[f]*ss(1.90,2.35,aa)
    for s0,w,d in L:linea(s-s0-.30*W2-.10*W3+.5*(np.pi-aa)*(1 if s0>0 else -1)*.25,w*1.5,d*prof*.44,m)
for f in range(2,6):
    L1=np.linalg.norm(hue(f,1)[1]-hue(f,1)[0]);flex(f,3,[(-.9,.34,.55)],1);flex(f,2,[(-1.5,.36,.58),(1.1,.32,.46)],1);flex(f,1,[(.70*L1,.42,.55),(.70*L1-2.4,.30,.26)],1)
flex(1,3,[(-.8,.36,.55),(1.4,.28,.26)],1);flex(1,2,[(-1.6,.34,.40),(1.6,.32,.40)],1)
def curva(pts,k=60):
    p=np.array(pts,float);p=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]);o=[]
    for i in range(1,len(p)-2):
        a,b,c,d=p[i-1:i+3]
        for t in np.arange(k)/k:o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    o.append(p[-2]);return np.array(o)
def dist(cv):
    # distancia en el plano de la mano a una curva, y por dónde va (0..1)
    from scipy.spatial import cKDTree
    d,i=cKDTree(cv).query(P[:,:2]);return d.astype(f32),(i/len(cv)).astype(f32)
pal=(1-dor)*(1-ss(.5,.9,fm));Pw=P[:,:2]
for pts,w,d in(([(46,74),(28,84),(8,88),(-10,96),(-14,104)],.46,.55),([(-36,82),(-18,80),(8,70),(32,50)],.44,.52),([(-35,80),(-18,70),(-4,48),(-3,24),(-8,8)],.46,.58)):
    q,t=dist(curva(pts));linea(q+.35*np.abs(W2),w*1.3,d*.72,pal*ss(0,.05,t)*ss(1,.86,t))
for y0,d in((1.5,.13),(-5.5,.09),(-8.2,.05)):linea(P[:,1]-y0-1.3*W1-.30*W2-.012*P[:,0]**2/4,.80,d*np.clip(.75+.7*W1-.5*W2,.15,1.2),(1-dor)*ss(1.,.7,fm),.6,.04)
for y0,d in((3.0,.025),(-1.5,.030),(-5,.02)):linea(P[:,1]-y0-1.2*W1,.34,d,dor)
# ---- dorso: tendones y venas
mano=dor*(1-ss(.25,.7,fm));ten=np.zeros(n,f32);ven=np.zeros(n,f32)
for f,x0 in((2,-9.),(3,-3.),(4,3.),(5,9.)):
    a=ART[(f,1)][0];q,t=dist(curva([(x0,4),(x0+(a[0]-x0)*.35,38),(x0+(a[0]-x0)*.75,76),(a[0],a[1]-3)]));ten+=ga(q,4.2)*ss(.10,.42,t)*ss(1.,.86,t)
h+=.25*np.minimum(ten,1.1)*mano
VE=[([(31,100),(27,84),(19,66),(15,46),(18,24),(20,4),(18,-20),(14,-50)],1.7,1.),([(10,102),(12,88),(19,66)],1.3,.8),([(47,90),(43,70),(31,50),(18,30)],1.5,.8),([(-14,104),(-10,88),(-1,72),(4,54),(15,46)],1.4,.8),([(-24,82),(-20,58),(-14,34),(-12,10),(-17,-16),(-20,-50)],1.6,.85),([(-1,72),(-9,60),(-18,48)],1.1,.55),([(4,54),(1,34),(4,12)],1.0,.45)]
for pts,w,k in VE:
    c=curva(pts);q,t=dist(c);ven=np.maximum(ven,ga(q+.5*np.abs(W2),w*1.75)*k*ss(0,.06,t)*ss(1,.94,t)*(.75+.35*W1))
h+=.17*ven*mano;ven=ven*mano
# ---- grano de la piel: polígonos algo alargados a lo ancho; más finos en la palma
ax=np.tile(np.array([0,1,0],f32),(n,1))
for f in range(1,6):
    for k in(1,2,3):
        s=K[(f,k)][0];a=ART[(f,k)][1].astype(f32);w=(MF[f]*(ss(-9,3,s) if k>1 else 1))[:,None];ax=ax*(1-w)+a*w
ax/=np.linalg.norm(ax,axis=1,keepdims=True)
al=(P*ax).sum(1,keepdims=True);Pe=P+(np.stack([W2,W3,W1],1))*.35
Pa=Pe+.55*al*ax
f1,f2,idc=celdas(Pa,1.15,7);g1=1-ss(.02,.24,f2-f1);f1b,f2b,_=celdas(Pa+31,.56,9);g2=1-ss(.02,.28,f2b-f1b)
una=np.zeros(n,f32) # se rellena abajo
sur=np.zeros(n,f32) # el surco de alrededor de las uñas
mic=dor*.027+(1-dor)*.011;h-=mic*(g1+.42*g2);h+=mic*.35*(idc-.5)*2*(1-g1)
cav+=(.16*g1+.05*g2)*dor
# surcos muy finos a lo largo de la palma y las yemas (huellas): apenas se insinúan
# poros con su pelo, en el dorso
f3,_,i3=celdas(P+17,3.4,21);po=ga(f3*3.4,.20)*(i3>.45)*dor*(1-ss(.3,.8,sum(MF[f]*ss(4,9,K[(f,2)][0]) for f in range(1,6))));h-=.05*po;cav+=.35*po
# ---- uñas
j_=np.load(H_+'jaula.npz');PQ=j_['P'][j_['Q']];una_=j_['una'];UÑ={}
uc=np.zeros((n,3),f32);uw=np.zeros(n,f32) # color y peso de la uña
UW={1:(1.16,1.03),2:(1.17,1.0),3:(1.20,1.03),4:(1.18,1.0),5:(1.16,1.22)}
for f in range(1,6):
    g=(np.floor(una_)==f);pl=(una_==f);V=PQ[g].reshape(-1,3);c,a,D,S=ART[(f,4)];x=(V-c)@S;t=(V-c)@a;Vp=PQ[pl].reshape(-1,3);tp=(Vp-c)@a;xc=(x.max()+x.min())/2;w=np.ptp((Vp-c)@S)/2*UW[f][0];t0,t1=tp.min(),t.max();l=(t1-t0)*UW[f][1];t0=t1-l
    q=P-c.astype(f32);X=q@S.astype(f32)-f32(xc);T=(q@a.astype(f32)-f32(t0));de=q@D.astype(f32);m=(fd==f)&(np.abs(X)<w*1.9)&(T>-5)&(T<l+4)&((N@D.astype(f32))>.10)
    # contorno: lados casi rectos, el fondo en arco y el borde libre, algo curvo. e: distancia al borde (mm), positiva por dentro
    rp=w*.92;wt=np.where(T<rp,w*np.sqrt(np.clip(1-((rp-T)/rp)**2,0,1)),w*(1-.035*np.clip((T-rp)/(l-rp),0,1.3)));bx=wt-np.abs(X);rr=np.hypot(X/w*rp,np.minimum(T-rp,0));e=np.where(T<rp,(rp-rr)*np.minimum(1,w/rp),bx);tf=l-.10*w*(X/w)**2*1.2
    dentro=ss(-.10,.14,e)*ss(.10,-.12,T-tf)*m
    lib=(1.20 if f==1 else 1.0)+.24*W2+.12*W3+.10*(X/w)*(1 if f%2 else -1);bl=ss(-.12,.12,T-(tf-lib)) # borde libre
    # la piel de alrededor: rodete a los lados y al fondo; surco en el borde
    ro=m*(1-dentro)*ss(l+.8,l-1.2,T);h+=.20*ga(e+.95,.75)*ro;su=ga(e+.06,.26)*m*ss(l+.3,l-1.5,T);irr=np.clip(1.+1.3*W2+.7*W3,.15,1.9);h-=.19*su*(.55+.45*irr);cav+=.20*su*irr;sur=np.maximum(sur,su)
    # la lámina: lisa, con finísimas rayas a lo largo; donde había grano se borra
    ray=ruido(np.stack([X*1.9,T*.06,np.full(n,f*7.,f32)],1),1.,2,.5,40+f)
    ray2=ruido(np.stack([X*.62,T*.03,np.full(n,f*7.+3,f32)],1),1.,2,.5,60+f);ond=ruido(np.stack([X*.10,T*.42,np.full(n,f*5.,f32)],1),1.,2,.5,80+f);hl=-.05+.020*ray+.026*ray2+.014*ond-.030*(X/w)**2
    h=np.where(dentro>0,h*(1-dentro)+hl*dentro,h);cav*=1-.92*dentro
    esc=ga(T-tf-.22,.22)*m*(np.abs(X)<w*.95);h-=.30*esc;cav+=.40*esc*np.clip(.9+1.0*W2,.15,1.8) # bajo el borde
    lu=ss(.35,-.25,(np.hypot(X/(w*.62),(T+.4)/(l*(.30 if f==1 else .20 if f<5 else .12))))-1) # media luna
    base=np.array([.915,.690,.612],f32);col=np.tile(base,(n,1));col*=(1+.050*ray+.040*ray2+.035*W2)[:,None];rosa=ss(-.2,.9,ond+.6*W2);col*=1-rosa[:,None]*np.array([.010,.055,.060],f32);lat=ss(.45,1.,np.abs(X)/w);col*=1-lat[:,None]*np.array([.03,.10,.09],f32);col=col*(1-.62*lu[:,None])+np.array([.965,.845,.785],f32)*.62*lu[:,None]
    ban=ga(T-(tf-lib)+.35,.45);col*=1-ban[:,None]*np.array([.03,.10,.12],f32);col=col*(1-bl[:,None])+np.array([.965,.920,.868],f32)*(1-.06*np.abs(ray))[:,None]*bl[:,None]
    # manchitas blancas, de golpes: una o dos en algunos dedos
    for (fx,ft,a_,b_,al_) in {1:[(.32,.46,.55,.34,.55),(-.40,.62,.30,.42,.40)],2:[(-.25,.40,.34,.50,.5)],3:[],4:[(.15,.58,.42,.28,.45)],5:[]}[f]:
        mb=ga(np.hypot((X-fx*w)/a_,(T-ft*l)/b_)+.35*W3,.95)*al_;col=col*(1-mb[:,None])+np.array([.985,.915,.875],f32)*mb[:,None]
    uc=uc*(1-dentro[:,None])+col*dentro[:,None];uw=np.maximum(uw,dentro);rojo+=.30*ga(e+.9,1.1)*(1-dentro)*m*ss(l+1,l-2,T);UÑ[f]=(w,l)
    cut=ga(e+.10,.22)*m*ss(rp*1.15,rp*.4,T);uc=uc;una=np.maximum(una,cut)
print('uñas (media anchura y largo, mm)',{f:(round(float(a),1),round(float(b),1)) for f,(a,b) in UÑ.items()})
# ---- color
Cd=np.array([.812,.616,.535],f32);Cp=np.array([.850,.648,.575],f32);col=Cd*dor[:,None]+Cp*(1-dor[:,None])
for f in range(1,6):
    s,a,r=K[(f,2)];s3,a3,_=K[(f,3)];s4=K[(f,4)][0];sm=s if f>1 else s3
    rojo+=MF[f]*(.34*ga(sm,6.2)*ss(1.6,.7,np.abs(a if f>1 else a3))+(.24*ga(s3,3.6)*ss(1.5,.6,np.abs(a3)) if f>1 else 0)+.36*ss(-13,-2,s4)+.10)
    s1=K[(f,1)][0];rojo+=.20*ga(s1,8)*dor*ga(K[(f,1)][2]-12,9)*(1-.5*MF[f])
rojo+=(1-dor)*(1-ss(.3,.8,fm))*(.16+.22*ss(22,4,np.hypot(P[:,0]+26,P[:,1]-34)-14)+.18*ss(20,4,np.hypot(P[:,0]-34,P[:,1]-34)-14)+.20*ss(8,18,P[:,1]-78))
rojo+=.15*W1+.09*W2+.17*WB;mel=.05+.12*WB+.06*W1+.08*dor*ss(60,-40,P[:,1])
f4,_,i4=celdas(P+5,13,33);pec=ga(f4*13,.55+.5*(i4*7%1))*(i4>.80)*dor;mel+=.13*pec
rojo+=.30*np.clip(cav,0,1.2)
col*=np.exp(-np.clip(rojo,0,2)[:,None]*np.array([.055,.36,.36],f32))*np.exp(-np.clip(mel,0,2)[:,None]*np.array([.16,.32,.50],f32))
col=col*(1-ven[:,None]*np.array([.060,.016,-.012],f32))
col*=(1+.020*(idc-.5)*dor+.030*W3)[:,None]
col=col*(1-una[:,None]*.35)+np.array([.90,.76,.68],f32)*una[:,None]*.35 # cutícula, algo más clara
col=col*(1-uw[:,None])+uc*uw[:,None]
# ---- rincones, del propio relieve
HM=campo(h);w_=campo(np.ones(n,f32))
def bl(a,s):return cv2.GaussianBlur(a,(0,0),s)/np.maximum(cv2.GaussianBlur(w_,(0,0),s),1e-3)
hb=(bl(HM,6)-HM)[ok];cv_=np.clip(hb/.30,0,1)*(1-.7*uw)*(1-.55*bl(campo(sur),1.2)[ok]);col*=np.exp(-cv_[:,None]*np.array([.11,.27,.29],f32))
ru=.50+.05*(1-dor)-.03*np.clip(rojo,0,1)+.05*W2+.10*np.clip(cav,0,1);ru=ru*(1-uw)+(.15+.05*np.abs(W2)+.05*np.clip(W3,0,1))*uw
# ---- mapas
im=np.zeros((R,R,3),f32);im[ok]=np.clip(col,0,1)
def fuera(a,k=24):
    a=np.ascontiguousarray(a.reshape(R,R,-1).astype(f32));c=ok.astype(np.uint8).copy();L.orilla(F(a),U8(c),a.shape[2],R,R,k);v=a[ok].mean(0);a[c==0]=v;return a
im=fuera(im);HM2=fuera(HM)[...,0];RU=fuera(campo(ru))[...,0]
# tamaño real de un punto, a lo largo de u y de v
X3=M[...,:3];du=np.linalg.norm(np.roll(X3,-1,1)-np.roll(X3,1,1),axis=2)/2;dv=np.linalg.norm(np.roll(X3,-1,0)-np.roll(X3,1,0),axis=2)/2;g=cv2.erode(C0.astype(np.uint8),np.ones((5,5)))>0;print('mm por punto',round(float(np.median(du[g])),4),round(float(np.median(dv[g])),4));du=np.where(g,np.clip(du,.10,.30),np.median(du[g]));dv=np.where(g,np.clip(dv,.10,.30),np.median(dv[g]));du,dv=cv2.GaussianBlur(du.astype(f32),(0,0),2),cv2.GaussianBlur(dv.astype(f32),(0,0),2)
np.save(H_+'joven_h.npy',HM2)
hx=(np.roll(HM2,-1,1)-np.roll(HM2,1,1))/(2*du);hy=(np.roll(HM2,-1,0)-np.roll(HM2,1,0))/(2*dv)
nx,ny=-hx,hy # v crece hacia arriba y las filas, hacia abajo
q=1/np.sqrt(1+nx*nx+ny*ny);nm=np.stack([nx*q,ny*q,q],2);cv2.imwrite(H_+'joven_n.png',np.uint8(np.round((nm*.5+.5)*255))[...,::-1]);cv2.imwrite(H_+'joven_c.png',np.uint8(np.round(im*255))[...,::-1]);cv2.imwrite(H_+'joven_r.png',np.uint8(np.clip(RU,0,1)*255))
print('pendiente p99',round(float(np.percentile(np.hypot(nx,ny)[ok],99)),2),'relieve',round(float(h.min()),2),round(float(h.max()),2),'t',round(time.time()-T0,1))
