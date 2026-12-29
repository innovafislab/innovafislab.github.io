# choque.py movimiento.json escena.json : mira, fotograma a fotograma, si la mano, la manga o lo que lleva se meten en algo. movimiento.json sale de acc.js con REC=1 (postura de la mano y sitio de cada pieza); escena.json, de exp.js
import sys,json,numpy as np
from scipy.spatial import cKDTree
from scipy.spatial.transform import Rotation as RO
from mano import *
from esc import carga
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
aris=lambda T:np.unique(np.sort(np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1),axis=0)
def malla(L):
    A=[]
    for V,T,i,tr in L:A.append(V[T])
    return np.concatenate(A) if A else np.zeros((0,3,3))
def muestra(t,h,rng=np.random.default_rng(1)):
    n=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]);a=np.linalg.norm(n,axis=1)/2;ok=a>1e-6;t,n,a=t[ok],n[ok],a[ok];n/=np.linalg.norm(n,axis=1)[:,None]
    k=np.maximum(1,np.ceil(a/h**2)).astype(int);k=np.minimum(k,40000);i=np.repeat(np.arange(len(t)),k);r=rng.random((len(i),2));f=r.sum(1)>1;r[f]=1-r[f];return t[i,0]+(t[i,1]-t[i,0])*r[:,:1]+(t[i,2]-t[i,0])*r[:,1:],n[i]
class Cosa:
    def __init__(s,t,h=1.3,corta=None):
        if corta is not None:t=t[corta(t.mean(1))]
        s.p,s.n=muestra(t,h);s.sc=rs.EmbreeScene();TriangleMesh(s.sc,t.astype(np.float32));s.nt=len(t)
        s.K=cKDTree(s.p)
    # lo más que se mete una malla (V, aristas A): solo cuentan los puntos que están detrás de la superficie y cerca de donde alguna arista la cruza
    def mete(s,V,A,m=14):
        a,b=V[A[:,0]],V[A[:,1]];l=np.linalg.norm(b-a,axis=1);k=l>1e-4;a,b,l=a[k],b[k],l[k]
        if s.caja is None:s.caja=(s.p.min(0)-3,s.p.max(0)+3)
        k=(np.maximum(a,b)>s.caja[0]).all(1)&(np.minimum(a,b)<s.caja[1]).all(1)
        if not k.any():return 9.,None
        a,b,l=a[k],b[k],l[k];q=s.sc.run(a.astype(np.float32),((b-a)/l[:,None]).astype(np.float32),output=1);id=np.asarray(q['primID']);t=np.asarray(q['tfar']);c=(id>=0)&(id<s.nt)&(t<l)
        if not c.any():return 9.,None
        x=a[c]+(b[c]-a[c])*(t[c]/l[c])[:,None];K=cKDTree(x);z,_=K.query(V,distance_upper_bound=12);z=np.isfinite(z);d=s.d(V[z],m);i=d.argmin();return min(float(d[i]),-.01),V[z][i]
    caja=None
    def d(s,V,m=14):
        q,i=s.K.query(V,k=1,distance_upper_bound=m);r=np.full(len(V),float(m));k=np.isfinite(q);D=((V[k]-s.p[i[k]])*s.n[i[k]]).sum(1);g=np.sign(D);r[k]=g*q[k];return r
def mat(e):return np.array(e).reshape(4,4).T
def main(mov,esc,paso=2):
    F=json.load(open(mov));R,G=carga(esc);LS=['otro','motor','medidor','oscil','balanza','crono'];MB=mat(R['M']['GBQ']);MG=mat(R['M']['GEN'])
    lejos=lambda p:(p[:,1]<330)&(p[:,0]>-330)&(p[:,0]<520)&(p[:,2]>-190)&(p[:,2]<520)
    est={k:Cosa(malla(G[k]),1.6,lejos) for k in LS if k in G};mesa=np.array([[[-400,0,-300],[-400,0,600],[700,0,600]],[[-400,0,-300],[700,0,600],[700,0,-300]]],float);est['mesa']=Cosa(mesa,4)
    loc=lambda t,M:((t.reshape(-1,3)/1000-M[:3,3])@M[:3,:3]*1000).reshape(-1,3,3)
    tb,tc,te=loc(malla(G['mechero']),MB),loc(malla(G['chimenea']),MB),loc(malla(G['encendedor']),MG);mb,ch,en=Cosa(tb,1.),Cosa(tc,.9),Cosa(te,.9)
    def ma(t):
        V=t.reshape(-1,3);return V,aris(np.arange(len(V)).reshape(-1,3))
    EJ=np.array([-46.,110,0]);fre=Cosa(malla(G['freno']),1.) if G.get('freno') else None
    (Vb,Ab),(Vc,Ac),(Ve,Ae)=ma(tb),ma(tc),ma(te);AH,AS,AC=aris(TQ),aris(TS),aris(TC);out=[]
    for j in range(0,len(F),paso):
        x,qo,b,c,gp,gq,ru,tv=F[j][:8];fz=F[j][8] if len(F[j])>8 else 0.;Rf=RO.from_euler('z',fz).as_matrix();b,c,gp=[np.array(v)*1000 for v in(b,c,gp)];Rg=RO.from_quat(gq).as_matrix();r=dict(t=round(j/60,2))
        def con(n,V,A,sal=()):
            for k,o in est.items():
                if k not in sal:
                    d,p=o.mete(V,A)
                    if d<0:r[(n,k)]=(d,p)
            for k,o,f in(('mechero',mb,lambda V:V-b),('chimenea',ch,lambda V:V-b-c),('encendedor',en,lambda V:(V-gp)@Rg),('freno',fre,lambda V:(V-EJ)@Rf+EJ)):
                if o is None:continue
               
                if k not in sal:
                    d,p=o.mete(f(V),A)
                    if d<0:r[(n,k)]=(d,p)
        if x is not None:
            X=np.zeros(24);X[:23]=x;q=RO.from_quat(qo[:4]).as_matrix();o=np.array(qo[4:])*1000;V=piel(X)@q.T+o;e,Rb=brazo(X,q);con('mano',V,AH);con('manga',S0.reshape(-1,3)@Rb.T+o,AS);con('puño',C0.reshape(-1,3)@(q@RMU(X[21:24])).T+o,AC)
        con('MECHERO',Vb+b,Ab,('mechero','chimenea'));con('CHIMENEA',Vc+b+c,Ac,('chimenea',)+(('mechero',) if np.abs(c).max()<1 else ()));con('ENCENDEDOR',Ve@Rg.T+gp,Ae,('encendedor',));out.append(r)
    return out
def resume(out,lim=-.6):
    L={}
    for r in out:
        for k,v in r.items():
            if k!='t' and v[0]<lim:L.setdefault(k,[]).append((r['t'],round(v[0],1),v[1].round(0).astype(int).tolist()))
    for k,v in L.items():
        T=[];a=None
        for q in v:
            if a and q[0]-a[-1][0]<.07:a.append(q)
            else:a=[q];T.append(a)
        print('%s en %s:'%k,'; '.join('%.2f–%.2f s, %.1f en %s'%(a[0][0],a[-1][0],min(q[1] for q in a),min(a,key=lambda q:q[1])[2]) for a in T))
    if not L:print('nada se mete en nada')
if __name__=='__main__':
    o=main(*sys.argv[1:3]);resume(o,float(sys.argv[3]) if len(sys.argv)>3 else -.6)
