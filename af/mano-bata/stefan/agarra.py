# agarra.py S|T [cuáles]: cómo coge la mano cada cosa en Stefan-Boltzmann, con el brazo entero (el de sti/manga2.py) entrando por la derecha: cómoda, sin meterse en nada, sin que se vea dónde acaba el brazo y dejando ver lo que hace → agarres_<S|T>.json
import sys,json,time;sys.path.insert(0,'/home/claude/w/hand')
from pose import *
from coge2 import arma
from scipy.optimize import minimize
from scipy.spatial import cKDTree
Zp=np.load(H_+'posturas.npz');PS={n:dict(x=Zp['x'][i],c=Zp['c'][i],p=Zp['p'][i],f=Zp['f'][i],w=Zp['w'][i]) for i,n in enumerate(Zp['n'])}
e0=-u(E[IA]-H[IA]);RX=lambda th,de:rot(np.array([0,0,1.]),np.radians(de))@rot(np.array([1.,0,0]),np.radians(-th))
QA=z['Q'];TA=np.r_[QA[:,[0,1,2]],QA[:,[0,2,3]]]
def norm(P,T):
    n=np.zeros_like(P);k=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]])
    for i in range(3):np.add.at(n,T[:,i],k)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
# la manga, en sus ejes: el antebrazo, hacia −y; z, arriba
_m=np.load(H_+'sti/manga2.npz');NT,NS=int(_m['NT']),int(_m['NS']);MP=_m['P'].astype(float);_g=np.arange(NT*(NS-1)).reshape(NS-1,NT);_b=np.roll(_g,-1,1);TM=np.concatenate([np.stack([_g,_b,_b+NT],-1).reshape(-1,3),np.stack([_g,_b+NT,_g+NT],-1).reshape(-1,3)]);MN=norm(MP,TM);_c=MP.reshape(NS,NT,3).mean(1).repeat(NT,0)
if ((MP-_c)*MN).sum(1).mean()<0:MN=-MN
EJ=MP.reshape(NS,NT,3).mean(1);d_=u(EJ[-1]-EJ[-22]);EJ=np.r_[EJ,EJ[-1]+d_*np.arange(20,460,20)[:,None]] # el eje, alargado hasta 1,2 m
MP,MN=MP[::2],MN[::2];KM=cKDTree(MP)
def ejes(e):
    Y=-e;Zs=np.array([0,1.,0]);Zs=u(Zs-(Zs@e)*e);return np.c_[np.cross(Y,Zs),Y,Zs]
CA={}
def cara(n):
    if n not in CA:
        T=fk(arma(PS[n]['x']),(-22,0,0));P=piel(T,PA,WA);NN=norm(P,TA);k=np.arange(0,len(P),3);k=k[P[k][:,1]>-20];CA[n]=(P[k],NN[k],cKDTree(P[k]),[T[nm(f,3)][:3,:3]@DOR[f-1] for f in(1,2)])
    return CA[n]
def coloca(P,M,psi,tau,beta,zc):
    X,Y,Z_=M[:3,0],M[:3,1],M[:3,2];p=np.cos(psi)*X+np.sin(psi)*Y;f=-np.cos(tau)*Z_-np.sin(tau)*np.cross(Z_,p);cb,sb=np.cos(beta),np.sin(beta);p,f=cb*p+sb*f,-sb*p+cb*f
    R=np.c_[p,f,np.cross(p,f)]@np.c_[P['p'],P['f'],np.cross(P['p'],P['f'])].T;return R,M[:3,3]*1000+Z_*zc-R@P['c']
def dentro(T,S,NN,Q,lim=26.):
    d,k=T.query(Q,distance_upper_bound=lim);ok=np.isfinite(d);o=np.zeros(len(Q));kk=k[ok];o[ok]=np.clip(-((Q[ok]-S[kk])*NN[kk]).sum(1),0,None);return o
def muneca(v):
    th=np.clip(np.degrees(np.arcsin(np.clip(v[2],-.99,.99)))+2.64,-14,50);y=e0[1]*np.cos(np.radians(th))+e0[2]*np.sin(np.radians(th));d=np.degrees(np.arctan2(v[1],v[0])-np.arctan2(y,e0[0]));d-=360*round(d/360);return (-th,np.clip(d,-24,28))
# la cámara de la vista inicial (mm) y lo que se ve: medio ancho y medio alto, en la pantalla más ancha
CAMS=dict(S=dict(o=(47.6,998.9,1421.4),t=(3.7,80,-43.6),f=30,a=1.55),T=dict(o=(128.,1124.1,1610.5),t=(-24.4,80,91.9),f=30,a=.72))
VI_=dict(cla=[(0,0,30),(0,-7,27),(0,6,25),(3,0,24),(-3,0,24),(0,-14,34)],dic=[(0,13,10),(0,8,11),(0,-6,11),(0,-13,10),(11,11,1),(-11,11,1),(0,19,1)],man=[(0,17,20),(12,12,20),(-12,12,20),(0,8,23),(0,0,23),(0,-10,23),(-16,0,20)],res=[(-7,0,27),(-18,0,25),(8,0,27),(-20,-10,20),(-10,-10,22)])
class Esc:
    def __init__(s,K):
        s.K=K;d=np.load('/home/claude/w/hand/ste/nube_%s.npz'%K);s.P=[d['P0'].astype(float),d['P1'].astype(float)];s.C=[d['C0'],d['C1']];s.M=[d['M0'],d['M1']];s.F={k[2:]:d[k] for k in d.files if k[:2]=='F_'};c=CAMS[K];s.o=np.array(c['o'],float);s.t=np.array(c['t'],float);f=u(s.t-s.o);r=u(np.cross(f,[0,1.,0]));s.B=np.c_[r,np.cross(r,f),f];s.ty=np.tan(np.radians(c['f']/2));s.tx=s.ty*c['a']
    def dentroImg(s,Q):q=(Q-s.o)@s.B;return (np.abs(q[:,0])<s.tx*q[:,2]*1.04)&(np.abs(q[:,1])<s.ty*q[:,2]*1.04)&(q[:,2]>0)
def busca(S,n,sitios,zc,sin=(),fijos=None,alt=0.,ex=11.,az0=52.,saz=16.,el0=8.,el1=24.,th0=16.,sbe=9.,tau0=5.,stau=34.,sde=12.,PV=3.,sw=(0.,),n0=9000,ntop=70,seed=0,psi=None):
    P=PS[n];HP,HN,HT,UD=cara(n);L=[];vi=np.array(VI_[n]);V=[]
    for k,par in sitios:
        M=S.F[k];c=M[:3,3]*1000+M[:3,2]*zc;Q,C=S.P[par],S.C[par];kk=~np.isin(S.M[par],sin);Q,C=Q[kk],C[kk];g=np.linalg.norm(Q-c,axis=1);kk=(g<260)|((g<650)&(np.arange(len(g))%5==0));Q,C=Q[kk],C[kk];q=Q-M[:3,3]*1000;zz=q@M[:3,2];rad=np.linalg.norm(np.cross(q,M[:3,2]),axis=1);kk=~((rad<ex)&(zz>-1)&(zz<62));L.append((M,Q[kk],C[kk],np.array([M[:3,3]*1000+M[:3,:3]@v for v in vi]),u(S.o-M[:3,3]*1000)))
        if alt:M2=M.copy();M2[:3,3]+=M[:3,2]*alt/1000;L.append((M2,Q[kk],C[kk],L[-1][3],L[-1][4]))
    def comodo(v):
        ps,tau,be,th,de=v;return ((th-th0)/20)**2+max(0,th-46)**2*.05+max(0,-8-th)**2*.02+(de/sde)**2+max(0,abs(de)-20)**2*.05+(be/sbe)**2+((tau-tau0)/stau)**2
    def brazo(e):
        az=np.degrees(np.arctan2(e[0],e[2]));el=np.degrees(np.arcsin(np.clip(e[1],-1,1)));return az,el,((az-az0)/saz)**2+(max(0,el0-el)/5)**2+(max(0,el-el1)/6)**2
    def coste(v,det=False):
        ps,tau,be,th,de=v;s=comodo(v);Rm0=RX(th,de);k=1./len(sw);D={}
        for M,Q,C,X,Vc in L:
            R0,o0=coloca(P,M,np.radians(ps),np.radians(tau),np.radians(be),zc);ew=u(R0@Rm0@e0);eje=M[:3,2];ce=M[:3,3]*1000;pm=bm=0;B=ejes(ew)
            for ga in sw:
                G=rot(eje,np.radians(ga)) if ga else np.eye(3);R=G@R0;o=G@(o0-ce)+ce
                pe=np.maximum(dentro(HT,HP,HN,(Q-o)@R),dentro(KM,MP,MN,(Q-o)@B));h=C==1;a,b=pe[h].max(initial=0),pe[~h].max(initial=0);s+=k*(.5*min(a,14)**2+.02*min(b,14)**2+.012*np.minimum(pe[h],8).sum());pm=max(pm,a);bm=max(bm,b)
                y1=(HP@R.T+o)[:,1].min();y2=(MP@B.T+o)[:,1].min();s+=k*(.4*max(0,1.5-y1)**2+.05*max(0,4-y2)**2)
            az,el,q=brazo(ew);s+=q
            # el final del brazo, fuera de la imagen
            ax=EJ@B.T+o0;l=-EJ[:,1];fin=S.dentroImg(ax[l>760]).mean() if (l>760).any() else 0;s+=6*fin
            A=np.r_[HP@R0.T+o0,MP@B.T+o0];tp=0
            for x in X:
                q=A-x;t=q@Vc;tp+=bool(((t>1.5)&((q*q).sum(1)-t*t<9.)).any())
            tp/=len(X);s+=PV*tp;un=[max(0,float((R0@d)@Vc)) for d in UD];s+=.7*(1-un[0])+.4*(1-un[1]);D=dict(az=az,el=el,pen=pm,penb=bm,tapa=tp,fin=float(fin),una=un,y1=y1,y2=y2)
        return (s,D) if det else s
    # primero, sin mirar choques: solo cómoda y con el brazo por la derecha
    rng=np.random.default_rng(seed);W=[]
    for _ in range(n0):
        v=np.array([fijos[rng.integers(len(fijos))] if fijos else rng.uniform(-180,180) if psi is None else rng.normal(psi,30),rng.normal(tau0,stau),rng.normal(0,sbe*.8),rng.uniform(-6,46),rng.normal(0,11)]);s=comodo(v);Rm0=RX(v[3],v[4])
        for M,*_q in L:R0,o0=coloca(P,M,np.radians(v[0]),np.radians(v[1]),np.radians(v[2]),zc);s+=brazo(u(R0@Rm0@e0))[2]/len(L)
        W.append((s,tuple(v)))
    W.sort();T=[];
    for s,v in W:
        if len(T)>=ntop:break
        if all(abs((v[0]-t[1][0]+180)%360-180)+abs(v[1]-t[1][1])*.7+abs(v[3]-t[1][3])*.5>9 for t in T):T.append((s,v))
    F=sorted((coste(np.array(v)),v) for s,v in T);R=[]
    for s,v in F[:3]:
        if fijos:p0=v[0];q=minimize(lambda w:coste(np.r_[p0,w]),np.array(v[1:]),method='Nelder-Mead',options=dict(maxiter=130,xatol=.3,fatol=.03,initial_simplex=np.array(v[1:])+np.r_[np.zeros((1,4)),np.diag([9,5,8,6])]));R.append((q.fun,np.r_[p0,q.x]));continue
        q=minimize(coste,np.array(v),method='Nelder-Mead',options=dict(maxiter=130,xatol=.3,fatol=.03,initial_simplex=np.array(v)+np.r_[np.zeros((1,5)),np.diag([9,9,5,8,6])]));R.append((q.fun,q.x))
    R.sort(key=lambda q:q[0]);return [(x,)+coste(x,True) for _,x in R]
J=dict(ph=('cla',[('dp',0),('a1',1)],20.,{}),pl=('cla',[('dn',0),('a2',1)],20.,dict(tau0=20.)),I=('cla',[('mA',0),('10A',1)],20.,dict(tau0=-10.)),a=('cla',[('MRo',0),('MLb',1)],20.,dict(sbe=16.,sin=('reg',))),res=('res',[('REG',0)],19.,dict(ex=24.,fijos=(84.,90.,96.,102.),sde=16.,saz=20.)),
   kf=('man',[('kf',0)],14.,dict(ex=24.,sw=(-30.,0.,30.),tau0=0.)),d1=('dic',[('d1',0)],9.5,dict(ex=19.,el0=6.,el1=14.,sde=15.,sw=(-5.,5.),fijos=(7.7,187.7))),d2=('dic',[('d2',0)],9.5,dict(ex=19.,sw=(-13.,13.),fijos=(35.2,215.2))),d3=('dic',[('d3',0)],9.5,dict(ex=19.,sw=(-33.,0.,33.),fijos=(-19.7,160.3))))
if __name__=='__main__':
    K=sys.argv[1];S=Esc(K);qu=sys.argv[2].split(',') if len(sys.argv)>2 else list(J);AF='/home/claude/w/hand/ste/agarres_%s.json'%K
    for n in qu:
        t=time.time();ps,si,zc,o=J[n];o=dict(o);
        if K=='T':
            o.setdefault('az0',50.)
            # en vertical, la fuente queda detrás de los polímetros: el brazo baja por encima de ellos
            if n in('ph','pl'):o.update(alt=26.,az0=62.,saz=22.,el0=36.,el1=54.,sbe=14.,stau=45.,sde=16.)
            if n=='kf':o.update(az0=62.,saz=22.,el0=30.,el1=52.,sbe=14.,stau=45.,sde=16.)
        R=busca(S,ps,si,zc,**o)
        for v,s,D in R:print(K,n,ps,'psi %.0f tau %.0f beta %.0f | ext %.0f desv %.0f | codo az %.0f el %.0f | choca %.1f cables %.1f tapa %.2f fin %.2f uñas %.1f %.1f mesa %.0f %.0f | %.2f (%.0f s)'%(*v,D['az'],D['el'],D['pen'],D['penb'],D['tapa'],D['fin'],*D['una'],D['y1'],D['y2'],s,time.time()-t),flush=True)
        try:O=json.load(open(AF))
        except Exception:O={}
        O[n]=[dict(ps=ps,psi=round(float(v[0]),1),tau=round(float(v[1]),1),beta=round(float(v[2]),1),th=round(float(v[3]),1),de=round(float(v[4]),1),zc=zc,s=round(float(s),2)) for v,s,D in R];json.dump(O,open(AF,'w'),indent=1)
