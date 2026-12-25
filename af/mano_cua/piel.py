# piel.py: esculpe y pinta la piel sobre el desplegado de atlas.py: arrugas de los nudillos, pliegues, venas, tendones, uñas y color
from atlas import *
from scipy.spatial import cKDTree
from scipy.ndimage import map_coordinates,gaussian_filter
import cv2,time
T0=time.time();SKIN='/tmp/npmh/ara/package/assets/textures/skin_young_caucasian_male2_bare.jpg'
V2=M2@(M1@P0m);N2=normales(V2,F2);WM2=M2@(M1@WM)
old=sub_uv(sub_uv(CU[QC]))
at=np.concatenate([V2[F2],N2[F2],WM2[F2],old],2);o,m,_=raster(UV2,at);ok=np.where(m.ravel())[0]
o=o.reshape(-1,o.shape[2])[ok];P=o[:,:3].astype(float);N=o[:,3:6].astype(float);N/=np.linalg.norm(N,axis=1)[:,None];WB=o[:,6:6+nB+1];OU=o[:,-2:]
par=np.zeros(len(ok),bool);yy,xx=np.divmod(ok,W);par=(xx>1150)&(yy>600) # parches de las uñas
print('puntos',len(ok),round(time.time()-T0,1))
S=ESC*1000;hb=lambda n:np.array(BO[NOM.index(n)]['h'])*S;ax=lambda n:np.array(BO[NOM.index(n)]['a']);TIPV={1:782,2:29,3:221,4:413,5:605}
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
rng=np.random.default_rng(7);VOL=rng.random((64,64,64)).astype(np.float32)
def ruido(p,e,o=0): # ruido suave de 0 a 1, de e mm de grano
    q=p/e+o*7.31+100;return map_coordinates(VOL,q.T,order=1 if e<1 else 3,mode='grid-wrap',prefilter=False).astype(float)
def fbm(p,e,n=3,o=0):
    s=0;a=1;t=0
    for i in range(n):s=s+a*(ruido(p,e/2**i,o+i)-.5);t+=a;a*=.55
    return s/t
# ---- por dónde va cada punto del dedo: s, distancia (mm) desde el nudillo de la base; th, ángulo alrededor (0, el dorso); r, radio
wf={f:WB[:,[NOM.index(f'f{f}-{k}') for k in(1,2,3)]].sum(1) for f in range(1,6)}
DE={}
for f in range(1,6):
    j=np.where(wf[f]>.03)[0];p=P[j];h=[hb(f'f{f}-{k}') for k in(1,2,3)]+[P0m[TIPV[f]]];sg=1 if f==1 else -1;best=np.full(len(j),1e9);s_=np.zeros(len(j));th=np.zeros(len(j));r=np.zeros(len(j));L=0
    for k in range(3):
        a,b=h[k],h[k+1];u=b-a;l=np.linalg.norm(u);d=u/l;do=unit(sg*np.cross(ax(f'f{f}-{k+1}'),d));la=np.cross(d,do);q=p-a;t=q@d;tc=np.clip(t,-40 if k==0 else 0,l+(20 if k==2 else 0));e=q-tc[:,None]*d;D_=np.linalg.norm(e,axis=1);x=D_<best;best[x]=D_[x];s_[x]=(L+tc)[x];th[x]=np.arctan2(e@la,e@do)[x];r[x]=D_[x];L+=l
        if k==0:L1=L
        if k==1:L2=L
    DE[f]=dict(j=j,s=s_,th=th,r=r,w=wf[f][j],L=(L1,L2,L));print('dedo',f,'largos',np.round([L1,L2-L1,L-L2],1))
mc={f:hb(f'f{f}-1') for f in(2,3,4,5)};el=unit(mc[5]-mc[2]);dm=unit((mc[2]+mc[3]+mc[4]+mc[5])/4);el=unit(el-dm*(el@dm));dor=unit(np.array([-.85,.449,-.042]));dor=unit(dor-dm*(dor@dm)-el*(dor@el))
do=np.where(N@dor>-.25)[0]
wt=np.clip(wf[1]*1.2,0,1);la1=ax('f1-2');fr=(1-np.clip(sum(wf[f] for f in(2,3,4,5)),0,1))
Hh=np.zeros(len(ok));CAV=np.zeros(len(ok));ROJ=np.zeros(len(ok));VEN=np.zeros(len(ok));LIS=np.zeros(len(ok)) # altura (mm), hondo, rojez, venas, liso
g=lambda d,s:np.exp(-(d/s)**2)
def surco(j,d,sig,prof,w=1.): # un pliegue: hondo en el centro y la piel algo abombada a los lados
    global Hh
    h=prof*w;np.add.at(Hh,j,-h*g(d,sig)+.42*h*g(np.abs(d)-2.6*sig,1.7*sig));np.maximum.at(CAV,j,np.clip(h/.34,0,1.3)*g(d,sig*1.15))
def nudillo(f,s0,LS,pr,anc,sig,ext,seed):
    # arrugas del dorso de un nudillo: arcos que se juntan a los lados, irregulares y con ramas
    D_=DE[f];j,s,th,r=D_['j'],D_['s'],D_['th'],D_['r'];a=s-s0;b=th*r;x=(np.abs(a)<ext*2.2)&(np.abs(th)<1.75);j,a,b,th=j[x],a[x],b[x],th[x];p=P[j];rg=np.random.default_rng(seed)
    al=ss(anc*1.55,anc*.55,np.abs(b));wob=1.15*fbm(p,5.,2,seed)+.55*fbm(p,2.,2,seed+3)
    for i,(a0,k) in enumerate(LS):
        c=a0*(1-.50*(b/anc)**2)+.018*b*rg.normal()*2;ro=.62+.62*ss(-.18,.22,fbm(p,3.2,2,seed+11+i));surco(j,a-c+wob*.62,sig*(.85+.3*rg.random()),pr*k*al*ro)
    # arruguitas entre medias
    fino=np.sin((a+wob*1.3)*2*np.pi/1.05+1.2*np.sin(b*.9+seed));en=al*g(a,ext*1.0);Hh[j]+=-.055*en*ss(.15,1.,fino);CAV[j]=np.maximum(CAV[j],.24*en*ss(.35,1.,fino));ROJ[j]+=.75*g(a,ext*.95)*ss(anc*1.5,anc*.5,np.abs(b))
for f in(2,3,4,5):
    L1,L2,L3=DE[f]['L'];e=1. if f<5 else .82
    nudillo(f,L1+.6,[(-6.2*e,.55),(-4.0*e,.85),(-2.1*e,1.),(-.35*e,1.05),(1.5*e,.95),(3.4*e,.70),(5.4*e,.40)],.30,8.4*e,.36,5.2*e,20+f)
    nudillo(f,L2-.4,[(-2.3*e,.70),(-.7*e,1.),(.9*e,.85),(2.6*e,.45)],.21,6.6*e,.30,3.0*e,40+f)
L1,L2,L3=DE[1]['L'];nudillo(1,L2-.2,[(-6.6,.45),(-4.6,.8),(-2.7,1.),(-.9,1.1),(.8,1.),(2.6,.8),(4.5,.5)],.31,9.2,.38,5.0,61);nudillo(1,L1,[(-3.,.6),(0,.8),(3.,.6)],.13,10.,.5,5.5,62)
# pliegues de la cara de la palma
def palmar(f,s0,L,pr,sig,seed):
    D_=DE[f];x=(np.abs(D_['th'])>1.05)&(np.abs(D_['s']-s0)<9);j=D_['j'][x];a=D_['s'][x]-s0;t=np.pi-np.abs(D_['th'][x]);sg=np.sign(D_['th'][x]);p=P[j];w=ss(1.75,1.15,t);wob=.8*fbm(p,5.,2,seed)+.35*fbm(p,1.8,2,seed+2)
    for a0,k,inc in L:surco(j,a-a0-inc*sg*t*2+wob*.7,sig,pr*k*w*(.8+.4*ruido(p,3.,seed)))
    ROJ[j]+=.5*w*g(a,3.)
for f in(2,3,4,5):
    L1,L2,L3=DE[f]['L'];palmar(f,L1,[(-1.1,1.,.1),(1.5,.72,-.1)],.52,.42,70+f);palmar(f,L2,[(0,1.,0)],.42,.38,80+f);palmar(f,L1*.60 if f<5 else L1*.55,[(-1.2,.9,.15),(1.7,.55,-.1)],.40,.42,90+f)
L1,L2,L3=DE[1]['L'];palmar(1,L2,[(-.8,1.,.1),(1.6,.5,-.1)],.45,.42,71);palmar(1,L1+2,[(0,.8,.2),(3.,.5,.2)],.35,.5,72)
# ---- el dorso de la mano: s, de la muñeca (0) a los nudillos (1); l, del índice (0) al meñique (1)
MCL=np.array([mc[2],mc[3],mc[4],mc[5]]);LL=np.array([0,.33,.66,1.])
def Psl(s,l): # punto de la línea de huesos
    a=np.stack([np.interp(l,LL,MCL[:,k]) for k in range(3)],-1);l=np.asarray(l,float);ex=np.where(l<0,l,np.where(l>1,l-1,0));a=a+ex[...,None]*np.linalg.norm(mc[5]-mc[2])*el;b=(l[...,None]-.45)*50*el;s=np.asarray(s,float)[...,None];return b*(1-s)+a*s if True else 0
dd=np.where(N@dor>.15)[0];tr=cKDTree(P[dd]-np.outer((P[dd])@dor,dor))
def sobre(q): # del hueso a la piel del dorso
    q=q-np.outer(q@dor,dor);return P[dd[tr.query(q)[1]]]
def curva(L,n=60):
    L=np.array(L,float);t=np.r_[0,np.cumsum(np.linalg.norm(np.diff(L,axis=0),axis=1))];from scipy.interpolate import PchipInterpolator;u=np.linspace(0,t[-1],n);return PchipInterpolator(t,L)(u)
def linea(L,n=70,tiembla=1.2,seed=0):
    c=curva(L,n);q=sobre(Psl(c[:,0],c[:,1]));q=q+tiembla*np.stack([fbm(q,14.,2,seed+k) for k in range(3)],1)*2.2;return q
def dist(q,x):
    t=cKDTree(q);d,i=t.query(P[x]);# distancia al segmento, no solo al punto
    out=d.copy()
    for k in(-1,1):
        a=q[i];b=q[np.clip(i+k,0,len(q)-1)];u=b-a;l=(u**2).sum(1);tt=np.clip(((P[x]-a)*u).sum(1)/np.maximum(l,1e-9),0,1);out=np.minimum(out,np.linalg.norm(P[x]-a-tt[:,None]*u,axis=1))
    return out,i/(len(q)-1)
# tendones de los extensores
for f,l1,l0 in((2,.03,.36),(3,.34,.43),(4,.66,.52),(5,.97,.60)):
    q=linea([(.02,l0),(.35,l0+(l1-l0)*.42),(.7,l0+(l1-l0)*.78),(1.02,l1)],60,.4,f);d,t=dist(q,do);e=.50*ss(.02,.30,t)*(1-.45*ss(.86,1.,t));Hh[do]+=e*g(d,2.5)-.22*e*g(d,6.0)
# venas
VE=[([(1.0,.20),(.80,.21),(.62,.24),(.52,.33)],1.25),([(1.02,.50),(.80,.47),(.62,.50),(.49,.53)],1.3),([(1.0,.80),(.78,.79),(.60,.74),(.45,.73)],1.25),([(.60,.05),(.55,.18),(.52,.33),(.49,.53),(.45,.73),(.33,.88),(.12,.96),(-.2,1.02),(-.6,1.0)],1.5),([(.66,-.12),(.46,-.06),(.24,.02),(.0,.10),(-.25,.13),(-.6,.12)],1.6),([(.52,.33),(.34,.30),(.16,.33),(-.05,.42),(-.35,.45)],1.2),([(.45,.73),(.25,.66),(.08,.70),(-.2,.74)],1.05)]
for i,(L,r) in enumerate(VE):
    q=linea(L,90,2.0,30+i);d,t=dist(q,do);w=ss(-.05,.35,N[do]@dor)*(.72+.56*ruido(P[do],16.,i));e=.40*w*ss(0,.12,t)*ss(1.,.86,t) if L[-1][0]>-.5 else .40*w*ss(0,.12,t);Hh[do]=np.maximum(Hh[do],Hh[do]*.35+e*np.exp(-(d/r)**2*.9)-.0);VEN[do]=np.maximum(VEN[do],w*np.exp(-(d/(r*1.25))**2))
print('venas',round(time.time()-T0,1))
# la red de líneas de la piel del dorso: celdas alargadas de lado a lado
def red(p,e,lat,k,seed):
    M_=np.eye(3)-(1-1/k)*np.outer(lat,lat);q=p@M_.T/e;lo=q.min(0)-2;hi=q.max(0)+2;nn=np.ceil(hi-lo).astype(int);G_=np.stack(np.meshgrid(*[np.arange(x) for x in nn],indexing='ij'),-1).reshape(-1,3)+lo;rg=np.random.default_rng(seed);C=G_+rg.random(G_.shape);t0=cKDTree(q[::7]);C=C[t0.query(C,distance_upper_bound=1.6)[0]<1.6];d,i=cKDTree(C).query(q,k=2);return (d[:,1]-d[:,0])
A=red(P,1.55,el,1.75,5);B=red(P,1.35,la1,1.7,6);Rj=A*(1-wt)+B*wt;A=red(P,.80,el,1.5,8);B=red(P,.75,la1,1.5,9);Rf=A*(1-wt)+B*wt
# cuánto mira cada punto al dorso (1) o a la palma (−1), dedo a dedo
CD=N@dor
for f in range(1,6):D_=DE[f];x=D_['w']>.45;k=np.cos(D_['th'][x]);w=ss(.45,.85,D_['w'][x]);CD[D_['j'][x]]=CD[D_['j'][x]]*(1-w)+k*w
dz=ss(-.35,.25,CD);nz=.55+.9*ruido(P,9.,3)
l1=np.exp(-(Rj/.16)**2);l2=np.exp(-(Rf/.20)**2);Hh+=-dz*nz*(.070*l1+.030*l2);CAV=np.maximum(CAV,dz*nz*(.20*l1+.09*l2));Hh+=.045*fbm(P,3.5,3,50)*dz+.035*fbm(P,2.0,2,51)
# en la palma, las tres rayas y pliegues menores
pm=np.where(N@dor<.1)[0];trp=cKDTree(P[pm]-np.outer(P[pm]@dor,dor))
def linp(L,n=70,seed=0):c=curva(L,n);q=Psl(c[:,0],c[:,1]);q=q-np.outer(q@dor,dor);q=P[pm[trp.query(q)[1]]];return q+1.4*np.stack([fbm(q,10.,2,seed+k) for k in range(3)],1)
for i,(L,pr) in enumerate([([(.83,-.16),(.70,.10),(.52,.30),(.30,.38),(.08,.40)],.55),([(.80,-.14),(.72,.15),(.62,.45),(.50,.75),(.42,.92)],.48),([(.93,.36),(.84,.50),(.76,.75),(.72,1.02)],.48),([(.62,.42),(.40,.52),(.15,.50)],.25),([(.02,.0),(.0,.3),(.0,.6),(.02,.95)],.35),([(.06,.05),(.045,.35),(.045,.65),(.06,.9)],.30)]):
    q=linp(L,80,60+i);d,t=dist(q,pm);w=ss(0,.08,t)*ss(1.,.88,t)*ss(.2,-.2,N[pm]@dor)*(.7+.6*ruido(P[pm],6.,i));surco(pm,d,.45,pr*w)
print('red y palma',round(time.time()-T0,1))
np.savez('/tmp/piel_a.npz',Hh=Hh,CAV=CAV,ROJ=ROJ,VEN=VEN,CD=CD)
