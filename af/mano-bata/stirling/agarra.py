# agarra.py: cómo coge la mano cada pieza del medidor de par: dónde toca cada yema, con la mano y la muñeca cómodas, sin meterse en nada y con las uñas a la vista. Todo en mm y en los ejes de la escena (x, derecha; y, arriba; z, hacia nosotros)
import sys;sys.path.insert(0,'/home/claude/w/hand')
from pose import *
from scipy.spatial import cKDTree
from scipy.optimize import least_squares
S_=H_+'sti/';CAM=np.array([12.7,551.4,1352.2])
nv=len(j['P']);ix=np.arange(0,nv,3);VR,NR,WR=PA[ix],NA[ix],WA[ix]
FD=[np.array([nm(f,k) for k in(1,2,3)]) for f in range(1,6)];wf=np.stack([WR[:,q].sum(1) for q in FD],1);W3=np.stack([WR[:,q[2]] for q in FD],1)
TQ={f:np.where(WR[:,FD[f-1][1:]].sum(1)>.6)[0] for f in range(1,6)}
Nq=np.load(S_+'nube.npz');nube={k:(Nq[k+'_p'].astype(float),Nq[k+'_n'].astype(float)) for k in('fijo','GSO','GFR','T0','T1')}
def zona(ks,c,r=330,d=None):
    P=np.concatenate([nube[k][0]+(0 if d is None or k not in d else np.array(d[k])) for k in ks]);N=np.concatenate([nube[k][1] for k in ks]);g=np.linalg.norm(P-c,axis=1)<r;return P[g],N[g],cKDTree(P[g])
# ángulos: índice (4), pulgar (5), corazón (4), anular (doblar, separar, 2, 3) y meñique (igual): 21
SG=np.array([20.,7,18,9, 16,14,18,14,14, 20,5,18,9, 22,5,20,9, 24,6,22,9])
RE=np.array([28.,1,30,12, 10,4,0,14,12, 32,0,34,14, 38,-1,38,15, 42,-4,38,15]) # relajada
LO=np.array([-25.,-12,-4,0,-32,-34,-50,-14,-24, -20,-9,-4,0, -15,-9,0,0, -15,-16,0,0]);HI=np.array([80.,16,95,45,48,46,55,45,55, 82,9,98,45, 84,8,100,45, 86,8,100,45])
def arma(x):
    A={}
    for f,o in((2,0),(3,9),(4,13),(5,17)):A[nm(f,1)]=(x[o],x[o+1],0);A[nm(f,2)]=(x[o+2],0,0);A[nm(f,3)]=(x[o+3],0,0)
    A[nm(1,1)]=(x[4],x[5],x[6]);A[nm(1,2)]=(x[7],0,0);A[nm(1,3)]=(x[8],0,0);q=np.clip(x[13]/60,0,1);A[IM[4]]=(4*q,0,0);A[IM[5]]=(9*q,0,0);return A
def exp3(w):
    t=np.linalg.norm(w);return np.eye(3) if t<1e-9 else rot(w/t,t)
_Y={}
def yem(T,f,t=.55,a=0.):
    k=(f,round(t,3),round(a,3))
    if k not in _Y:_Y[k]=yema(f,t,a)
    p,n=_Y[k];M=T[nm(f,3)];return ap(M,p),M[:3,:3]@n
e0=u(H[IA1]-H[IW]);RMU=lambda mu:rot(np.array([0,1.,0]),-np.radians(mu[2]))@rot(np.array([0,0,1.]),np.radians(mu[1]))@rot(np.array([1.,0,0]),np.radians(mu[0]))
# las piezas que se cogen: superficies (punto, normal) o un cilindro de eje vertical
class Plano:
    def __init__(s,q,n,lat=None):s.q,s.n=np.array(q,float),u(np.array(n,float));s.lat=lat
    def __call__(s,p):return (p-s.q)@s.n,s.n
class Cil:
    def __init__(s,c,r):s.c,s.r=np.array(c,float),r
    def __call__(s,p):d=(p-s.c)*np.array([1,0,1.]);l=np.linalg.norm(d)+1e-9;return l-s.r,d/l
def dcaja(P,a,b):
    # distancia con signo a una caja
    c=(a+b)/2;h=(b-a)/2;q=np.abs(P-c)-h;return np.linalg.norm(np.maximum(q,0),axis=1)+np.minimum(q.max(1),0)
def dcil(P,c,r,y0,y1):
    d=np.hypot(P[:,0]-c[0],P[:,2]-c[2])-r;e=np.maximum(y0-P[:,1],P[:,1]-y1);return np.hypot(np.maximum(d,0),np.maximum(e,0))+np.minimum(np.maximum(d,e),0)
def resuelve(G,ini,R0,o0,mu0=(-18.,0,0),it=60,ver=False,fijos=None):
    # G: con (contactos), pieza (función distancia), esc (nube), az, el (hacia dónde sale el antebrazo), wn (peso de las uñas)
    Pn,Nn,Tn=G['esc'];con=G['con'];pz=G.get('pz');nc=len(con)
    def abre(v):x=v[:21];R=exp3(v[21:24])@R0;o=o0+v[24:27]*10;mu=v[27:30]*10;return x,R,o,mu
    def r(v):
        x,R,o,mu=abre(v);T=fk(arma(x));o_=[]
        V=piel(T,VR,WR)@R.T+o
        for q in G.get('toca',()):
            f,sup,zn,w=q;i=TQ[f];p=V[i];g=zn(p);
            if g.any():d=np.array([sup(v)[0] for v in p[g]]);o_.append(w*(d.min()+.6))
            else:o_.append(w*6.)
        for f,t,a,sup,pref,wt in con:
            p,n=yem(T,f,t,a);p=R@p+o;n=R@n;d,ns=sup(p);o_+=[(d+G.get('ap',.5))*2.2,G.get('wa',5.)*(1+n@ns)*(wt[1] if isinstance(wt,tuple) else 1.)];wt=wt[0] if isinstance(wt,tuple) else wt
            if pref is not None:
                q=(p-np.array(pref));q=q-(q@ns)*ns;o_+=list(q*wt)
        o_+=list((x-G.get('x0',RE))/SG*G.get('wx',.45));o_+=[(mu[0]-G.get('ext',-18))/16*.5,max(0,abs(mu[1])-8)/6*.6,mu[1]/14*.35,mu[2]/14*.6,max(0,-mu[0]-48)/6,max(0,mu[0]-25)/8]
        e=R@RMU(mu)@e0;az=np.degrees(np.arctan2(e[0],e[2]));el=np.degrees(np.arcsin(np.clip(e[1],-1,1)));d=(az-G['az']+180)%360-180;o_+=[d/G.get('saz',14.)*1.1,max(0,G['el'][0]-el)/5*G.get('wel',1.),max(0,el-G['el'][1])/7*G.get('wel',1.)]
        # uñas: que miren hacia la cámara
        c=np.array(G['c'])
        for f,w in G.get('un',()):
            i=nm(f,3);q=R@T[i][:3,:3]@DOR[f-1];vv=u(CAM-c);o_.append(w*max(0,.72-q@vv))
        # sin meterse en nada
        d,k=Tn.query(V,distance_upper_bound=16.);h=np.full(len(V),99.);ok=np.isfinite(d);h[ok]=((V[ok]-Pn[k[ok]])*Nn[k[ok]]).sum(1);lej=np.zeros(len(V));lej[ok]=np.clip(G.get('mar',3.)-np.where(h[ok]<0,h[ok],d[ok]),0,None);z=np.sort(lej)[::-1];o_.append(1.0*np.sqrt((np.minimum(z[:60],8.)**2).sum()+1e-6))
        if pz is not None:q=np.clip(-pz(V)-.9,0,None);o_.append(1.6*np.sqrt((q**2).sum()+1e-6))
        o_.append(1.0*np.sqrt((np.clip(G.get('ym',2.)-V[:,1],0,None)**2).sum()+1e-6))
        # la manga: un tubo de 50 mm de radio desde 30 mm por detrás de la muñeca
        s=np.linspace(30,330,26);ce=o+s[:,None]*e;d,k=Tn.query(ce,distance_upper_bound=60.);q=np.clip(G.get('rm',54.)-np.where(np.isfinite(d),d,99),0,None);o_.append(.30*np.sqrt((q**2).sum()+1e-6));o_.append(.20*np.sqrt((np.clip(G.get('rm',54.)+4-ce[:,1],0,None)**2).sum()+1e-6))
        return np.array(o_)
    v0=np.r_[np.clip(ini,LO+.1,HI-.1),0,0,0,0,0,0,np.array(mu0)/10];lo=np.r_[LO,-2,-2,-2,-9,-9,-9,-5.5,-2.,-2.5];hi=np.r_[HI,2,2,2,9,9,9,3.5,2.6,2.5]
    s=least_squares(r,v0,bounds=(lo,hi),max_nfev=it,x_scale=np.r_[SG,np.full(3,.15),np.full(3,.6),1,.6,.6],diff_step=1e-3);x,R,o,mu=abre(s.x);return dict(x=x,R=R,o=o,mu=mu,coste=2*s.cost,r=r(s.x),n=s.nfev)
def informe(G,q):
    x,R,o,mu=q['x'],q['R'],q['o'],q['mu'];T=fk(arma(x));L=[]
    for f,t,a,sup,pref,wt in G['con']:p,n=yem(T,f,t,a);p=R@p+o;d,ns=sup(p);L.append('%d: d %.1f al %.2f en %s'%(f,d,-(R@n)@ns,p.round(0).astype(int).tolist()))
    e=R@RMU(mu)@e0;V=piel(T,VR,WR)@R.T+o;Pn,Nn,Tn=G['esc'];d,k=Tn.query(V);h=((V-Pn[k])*Nn[k]).sum(1);un=[round(float((R@T[nm(f,3)][:3,:3]@DOR[f-1])@u(CAM-np.array(G['c']))),2) for f in range(1,6)]
    return 'coste %.1f | %s | az %.0f el %.0f mu %s | más cerca %.1f mm, dentro %.1f | pieza %.1f | uñas %s | muñeca %s | x %s'%(q['coste'],' ; '.join(L),np.degrees(np.arctan2(e[0],e[2])),np.degrees(np.arcsin(e[1])),np.round(mu).astype(int).tolist(),d.min(),-min(0,h[d<12].min(initial=0)),-min(0,G['pz'](V).min()) if G.get('pz') else 0,un,o.round(0).astype(int).tolist(),np.round(x).astype(int).tolist())
def marco(p,f,pm,fm):
    # el giro que lleva la pinza (pm) y los dedos (fm) de la mano a p y f de la escena
    p=u(np.array(p,float));f=np.array(f,float);f=u(f-(f@p)*p);pm=u(pm);fm=u(fm-(fm@pm)*pm);return np.c_[p,f,np.cross(p,f)]@np.c_[pm,fm,np.cross(pm,fm)].T
Z=np.load(H_+'posturas.npz');PS={n:dict(x=Z['x'][i],c=Z['c'][i],p=Z['p'][i],f=Z['f'][i],w=Z['w'][i]) for i,n in enumerate(Z['n'])}
def x21(x):
    a,b,c=x[9],x[11],x[12];q=np.clip((72-b)/40,0,1);return np.r_[x[:9],a,x[10],b,c, a+5*q+1,-3*q,b+13*q+2,c+4*q+1, a+6*q+2,-7*q,b+17*q+3,c+5*q+2]
def choques(q,ks=('fijo','GSO','GFR','T0','T1'),tope=-.6,d=None):
    # con qué se mete la mano, y cuánto (mm), dedo a dedo
    V=piel(fk(arma(q['x'])),PA[:nv],WA[:nv])@q['R'].T+q['o'];N=np.einsum('vb,bij,vj->vi',WA[:nv],fk(arma(q['x']))[:,:3,:3],NA[:nv],optimize=True)@q['R'].T;tv=cKDTree(V);P=np.concatenate([nube[k][0]+(np.array(d[k]) if d and k in d else 0) for k in ks]);Q=np.concatenate([Nq[k+'_q'] for k in ks]);g=np.linalg.norm(P-q['o'],axis=1)<260;P,Q=P[g],Q[g];dd,k=tv.query(P);h=((P-V[k])*N[k]).sum(1);m=(h<tope)&(dd<14);B_=np.array(B);par=B_[WA[:nv].argmax(1)][k];R={}
    for a,b,e in zip(Q[m],par[m],h[m]):R[(str(a),str(b))]=min(R.get((str(a),str(b)),0),e)
    return sorted([(round(float(v),1),)+k for k,v in R.items()])
