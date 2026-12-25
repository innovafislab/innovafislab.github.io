# elige2.py S|T [cuáles]: cómo pone la mano para coger cada cosa: cómoda, sin meterse en nada (con la malla de la mano y de la manga) y dejando ver lo que hace → agarres_<S|T>.json
from pose import *
import json,sys
from scipy.optimize import minimize
from scipy.spatial import cKDTree
from coge2 import arma
K=sys.argv[1];Z=np.load(H_+'posturas.npz');PS={n:dict(x=Z['x'][i],c=Z['c'][i],p=Z['p'][i],f=Z['f'][i],w=Z['w'][i]) for i,n in enumerate(Z['n'])}
N=[json.load(open('/tmp/res/nube%s%d.json'%(K,i))) for i in(0,1)];F={k:np.array(v).reshape(4,4).T for k,v in N[0]['F'].items()}
def pts(i):
    P=[];C=[]
    for l in N[i]['L']:q=np.array(l['p']).reshape(-1,3);P.append(q);C.append(np.full(len(q),0 if l['n']=='otro' or l['id'] in('cbl','cbr') else 1))
    P=np.concatenate(P);C=np.concatenate(C);k=np.round(P/.0035).astype(int);_,ix=np.unique(np.c_[k,C],axis=0,return_index=True);return P[ix]*1000,C[ix]
SC_=[pts(0),pts(1)];V=u(np.array(N[0]['F']['cam'])[8:11])
CJ={'MRo':(36.4,11),'MLb':(-9.5,11),'REG':(7,11)}
def marco(k):
    if k in CJ:M=np.eye(4);M[:3,0]=(1,0,0);M[:3,1]=(0,0,-1);M[:3,2]=(0,1,0);M[:3,3]=(CJ[k][0]*.001,.032,CJ[k][1]*.001);return F['caj']@M
    return F[k]
e0=-u(E[IA]-H[IA]);RX=lambda th,de:rot(np.array([0,0,1.]),np.radians(de))@rot(np.array([1.,0,0]),np.radians(-th))
nv=len(j['P']);QA=z['Q'];TA=np.r_[QA[:,[0,1,2]],QA[:,[0,2,3]]]
def norm(P,T):
    n=np.zeros_like(P);k=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]])
    for i in range(3):np.add.at(n,T[:,i],k)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
import gzip
b_=gzip.open('/home/claude/w/webrepo/img/mano/mano.bin').read();n_=np.frombuffer(b_,np.uint32,1)[0];h_=json.loads(b_[4:4+n_]);a_=[q for q in h_['ar'] if q[0]=='S'][0];MS=np.frombuffer(b_,np.int16,a_[3],4+n_+a_[2]).reshape(-1,3)/100.;NT,NS=h_['NT'],h_['NS'];g=np.arange(NT*(NS-1)).reshape(NS-1,NT);TS=np.concatenate([np.stack([g,np.roll(g,-1,1),np.roll(g,-1,1)+NT],-1).reshape(-1,3),np.stack([g,np.roll(g,-1,1)+NT,g+NT],-1).reshape(-1,3)]);MN=norm(MS,TS);c_=MS.reshape(NS,NT,3).mean(1).repeat(NT,0)
if ((MS-c_)*MN).sum(1).mean()<0:MN=-MN
sv=MS[:,1]>-215;MS,MN=MS[sv],MN[sv];KM=cKDTree(MS);CA={}
def cara(n):
    if n not in CA:
        P=piel(fk(arma(PS[n]['x']),(-22,0,0)),PA,WA);NN=norm(P,TA);k=np.arange(0,len(P),3);k=k[P[k][:,1]>-20];CA[n]=(P[k],NN[k],cKDTree(P[k]))
    return CA[n]
def coloca(P,M,psi,tau,beta,zc):
    X,Y,Z_=M[:3,0],M[:3,1],M[:3,2];p=np.cos(psi)*X+np.sin(psi)*Y;f=-np.cos(tau)*Z_-np.sin(tau)*np.cross(Z_,p);cb,sb=np.cos(beta),np.sin(beta);p,f=cb*p+sb*f,-sb*p+cb*f
    R=np.c_[p,f,np.cross(p,f)]@np.c_[P['p'],P['f'],np.cross(P['p'],P['f'])].T;return R,M[:3,3]*1000+Z_*zc-R@P['c']
def dentro(T,S,NN,Q,lim=26.):
    # cuánto se mete cada punto de Q en la malla (mm)
    d,k=T.query(Q,distance_upper_bound=lim);ok=np.isfinite(d);o=np.zeros(len(Q));kk=k[ok];o[ok]=np.clip(-((Q[ok]-S[kk])*NN[kk]).sum(1),0,None);return o
VI_=dict(cla=[(0,0,30),(0,-7,27),(0,6,25),(3,0,24),(-3,0,24),(0,-14,34)],dia=[(0,13,10),(0,8,11),(0,-6,11),(0,-13,10),(11,11,1),(-11,11,1),(0,19,1)],man=[(0,17,20),(12,12,20),(-12,12,20),(0,8,23),(0,0,23),(0,-10,23),(-16,0,20)],res=[(-7,0,27),(-18,0,25),(8,0,27),(-20,-10,20),(-10,-10,22)])
def muneca(v):
    th=np.clip(np.degrees(np.arcsin(np.clip(v[2],-.99,.99)))+2.64,-14,50);y=e0[1]*np.cos(np.radians(th))+e0[2]*np.sin(np.radians(th));d=np.degrees(np.arctan2(v[1],v[0])-np.arctan2(y,e0[0]));d-=360*round(d/360);return (-th,np.clip(d,-24,28))
def busca(n,sitios,psi0,zc,lib=12.,ex=11.,tau0=0.,st=30.,az0=-50.,saz=38.,el0=3.,el1=46.,PV=4.,seed=0,ini=None,nr=230,sw=(0.,),th0=20.,sbe=9.,kv=.80):
    P=PS[n];HP,HN,HT=cara(n);L=[];vi=np.array(VI_['cla' if n[:2]=='cl' else 'dia' if n[:2]=='di' else n])
    for k,par in sitios:
        M=marco(k);c=M[:3,3]*1000+M[:3,2]*zc;Q,C=SC_[par];g=np.linalg.norm(Q-c,axis=1)<300;Q,C=Q[g],C[g];q=Q-M[:3,3]*1000;zz=q@M[:3,2];rad=np.linalg.norm(np.cross(q,M[:3,2]),axis=1);g=~((rad<ex)&(zz>-1)&(zz<62));L.append((M,Q[g],C[g],np.array([M[:3,3]*1000+M[:3,:3]@v for v in vi])))
    def coste(v,det=False):
        ps,tau,be,th,de=v;D={};s=((th-th0)/20)**2+max(0,th-46)**2*.05+max(0,-8-th)**2*.02+(de/12)**2+max(0,abs(de)-20)**2*.05+(be/sbe)**2+((tau-tau0)/st)**2+(ps/lib)**2;Rm0=RX(th,de);k=1./len(sw)
        for M,Q,C,X in L:
            R0,o0=coloca(P,M,np.radians(psi0+ps),np.radians(tau),np.radians(be),zc);ew=R0@Rm0@e0;eje=M[:3,2];ce=M[:3,3]*1000;pm=0;bm=0
            for ga in sw:
                G=rot(eje,np.radians(ga)) if ga else np.eye(3);R=G@R0;o=G@(o0-ce)+ce;Rm=Rm0
                if ga:mu=muneca(R.T@ew);Rm=RX(-mu[0],mu[1])
                qh=(Q-o)@R;pe=np.maximum(dentro(HT,HP,HN,qh),dentro(KM,MS,MN,qh@Rm));h=C==1;a,b=pe[h].max(initial=0),pe[~h].max(initial=0);s+=k*(.5*min(a,14)**2+.02*min(b,14)**2+.012*np.minimum(pe[h],8).sum());pm=max(pm,a);bm=max(bm,b)
                W=HP@R.T+o;W2=(MS@Rm.T)@R.T+o;y1,y2=W[:,1].min(),W2[:,1].min();s+=k*(.4*max(0,1.-y1)**2+.02*max(0,-y2-22)**2)
            R,o,Rm=R0,o0,Rm0;W=HP@R.T+o;W2=(MS@Rm.T)@R.T+o;e=ew;az=np.degrees(np.arctan2(e[0],e[2]));el=np.degrees(np.arcsin(e[1]));s+=((az-az0)/saz)**2+(max(0,el0-el)/6)**2+(max(0,el-el1)/12)**2+40*max(0,e@V-kv)**2
            A=np.r_[W,W2];tp=0
            for x in X:
                q=A-x;t=q@V;tp+=bool(((t>1.5)&((q*q).sum(1)-t*t<9.)).any())
            tp/=len(X);s+=PV*tp;D=dict(az=az,el=el,pen=pm,penb=bm,vis=float(e@V),tapa=tp,y1=y1,y2=y2)
        return (s,D) if det else s
    rng=np.random.default_rng(seed);S=[]
    if ini:S.append((coste(ini),tuple(ini)))
    for _ in range(nr):v=np.array([rng.normal(0,lib),rng.normal(tau0,st*.9),rng.normal(0,7),rng.uniform(5,46),rng.normal(0,10)]);S.append((coste(v),tuple(v)))
    S.sort();best=None
    for s,v in S[:2]:
        q=minimize(coste,v,method='Nelder-Mead',options=dict(maxiter=150,xatol=.3,fatol=.03))
        if best is None or q.fun<best.fun:best=q
    s,D=coste(best.x,True);return best.x,s,D
D0=dict(st=30.,az0=-50.,saz=38.)
FU=dict(az0=-80.,saz=16.,th0=8.,kv=.62) if K=='S' else dict(az0=-55.,saz=35.)
J=dict(ph=('cla',[('dp',0),('a1',1)],-34.,20.,dict(FU,tau0=2.,st=16.)),pl=('cla',[('dn',0),('a2',1)],2.,20.,dict(FU,tau0=40.,st=20.)),I=('cla',[('mA',0),('10A',1)],162.,20.,dict(tau0=-50.,az0=45.,el0=14.,el1=55.)),a=('cla',[('MRo',0),('MLb',1)],173.,20.,dict(tau0=5.,az0=48.,el0=14.,el1=55.,sbe=16.)),res=('res',[('REG',0)],90.,19.,dict(tau0=-28.,az0=55.,saz=26.,el0=14.,el1=55.)),
   kf=('man',[('kf',0)],-14.,14.,dict(FU,tau0=-14.,st=14.,sw=(-30.,0.,30.),az0=-62.,saz=20.,th0=14.,el0=15.)),d1=('dic',[('d1',0)],0.,9.5,dict(tau0=-20.,st=14.,sw=(-8.,8.))),d2=('dic',[('d2',0)],11.,9.5,dict(tau0=-20.,st=14.,sw=(-24.,0.,24.),el1=40.)),d3=('dic',[('d3',0)],-18.,9.5,dict(tau0=-20.,st=14.,sw=(-35.,0.,35.),el1=40.)))
if __name__=='__main__':
    qu=sys.argv[2].split(',') if len(sys.argv)>2 else list(J);AF=H_+'agarres_%s.json'%K
    for n in qu:
        ps,si,p0,zc,o=J[n];o=dict(D0,**o);v,s,D=busca(ps,si,p0,zc,ex=24. if n in('kf','res') else 19. if n[0]=='d' else 11.,**o)
        print(K,n,ps,'psi %.0f tau %.0f beta %.0f | ext %.0f desv %.0f | codo az %.0f el %.0f vis %.2f | choca %.1f cables %.1f tapa %.2f mesa %.0f %.0f | %.1f'%(p0+v[0],*v[1:],D['az'],D['el'],D['vis'],D['pen'],D['penb'],D['tapa'],D['y1'],D['y2'],s),flush=True)
        try:O=json.load(open(AF))
        except Exception:O={}
        O[n]=dict(ps=ps,psi=round(p0+v[0],1),tau=round(v[1],1),beta=round(v[2],1),th=round(v[3],1),de=round(v[4],1),zc=zc,s=round(float(s),2));json.dump(O,open(AF,'w'),indent=1)
