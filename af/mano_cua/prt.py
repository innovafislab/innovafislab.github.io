# prt.py: cuánta luz de cada parte del laboratorio llega a cada punto de la mano, contando con lo que se tapan los dedos unos a otros (armónicos esféricos de orden 2)
import numpy as np,scipy.sparse as sp,scipy.sparse.linalg as sl
from atlas import M1,M2,F1,F2,normales
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
def Y(d):
    x,y,z=d[...,0],d[...,1],d[...,2];return np.stack([.282095+0*x,.488603*y,.488603*z,.488603*x,1.092548*x*y,1.092548*y*z,.315392*(3*z*z-1),1.092548*x*z,.546274*(x*x-y*y)],-1)
def tri(F):return np.r_[F[:,[0,1,2]],F[:,[0,2,3]]] if F.shape[1]==4 else F
def transfer(V,N,ocl,n=600,seed=1,eps=.0004):
    sc=rs.EmbreeScene();TriangleMesh(sc,np.concatenate([v[tri(f)] for v,f in ocl]).astype(np.float32))
    k=np.arange(n)+.5;r=np.sqrt(k/n);ph=k*2.399963;rg=np.random.default_rng(seed);T=np.zeros((len(V),9));a=np.where(np.abs(N[:,1:2])<.9,np.array([[0,1.,0]]),np.array([[1.,0,0]]));X=np.cross(a,N);X/=np.linalg.norm(X,axis=1)[:,None];Yv=np.cross(N,X);gi=rg.random(len(V))*2*np.pi;O=(V+N*eps).astype(np.float32)
    for i in range(n):
        p=ph[i]+gi;d=(r[i]*np.cos(p))[:,None]*X+(r[i]*np.sin(p))[:,None]*Yv+np.sqrt(max(0,1-r[i]**2))*N;v=sc.run(O,d.astype(np.float32),output=1)['primID']<0;T+=Y(d)*v[:,None]
    return T*np.pi/n
def ajusta(T,peso=None,lam=2e-3):
    M=(M2@M1).tocsr();A=(M.T@M+lam*sp.identity(M.shape[1])).tocsc();lu=sl.splu(A);return lu.solve(np.asarray(M.T@T))
if __name__=='__main__':
    import time;from mira import disco;from posturas import EJ
    c=np.load('cajas.npz');M=(M2@M1).tocsr();DP,DQ=disco();DP=DP*np.array([-1,1,1]);DQ=DQ[:,::-1];out={}
    for k in 'GOR':
        t0=time.time();V=M@c[k];N=normales(V,F2);oc=[(V,F2)]
        if k=='G':oc.append((DP,DQ))
        # el puño, como un tubo
        A,t=c['A'+k],c['t'+k];e=A@EJ;a=np.cross(e,[0,1,0]);a/=np.linalg.norm(a);b=np.cross(e,a);n=40;P=[];Q=[];S=[.043,.10,.20,.34]
        for s in S:
            for i in range(n):w=2*np.pi*i/n;P.append(t+e*s+a*.038*np.cos(w)+b*.038*np.sin(w))
        for j in range(3):
            for i in range(n):Q.append([j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i])
        oc.append((np.array(P),np.array(Q)));T=transfer(V,N,oc);C=ajusta(T);R=M@C;print(k,'error medio %.3f, p99 %.3f'%(np.abs(R-T).mean(),np.percentile(np.abs(R-T),99)),'ao medio %.2f'%(T[:,0].mean()/.8862),round(time.time()-t0,1));out[k]=C;out['f'+k]=T.astype(np.float32)
    np.savez('prt.npz',**out)
