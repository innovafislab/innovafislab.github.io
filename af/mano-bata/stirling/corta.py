# corta.py: ¿corta la malla de la mano (o la de la manga) a la del montaje? Se mira arista a arista, con Embree, en los dos sentidos
import numpy as np
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
from escena import lee
class Malla:
    def __init__(s,V,F):
        s.V=np.asarray(V,np.float32);s.F=np.asarray(F,np.int32);s.s=rs.EmbreeScene();TriangleMesh(s.s,s.V,s.F);e=np.sort(np.r_[s.F[:,[0,1]],s.F[:,[1,2]],s.F[:,[2,0]]],1);s.E=np.unique(e,axis=0)
    def corta(s,V,E):
        a=V[E[:,0]].astype(np.float32);d=(V[E[:,1]]-V[E[:,0]]).astype(np.float32);l=np.linalg.norm(d,axis=1);k=l>1e-4;a,d,l=a[k],d[k]/l[k,None],l[k];r=s.s.run(a,d,dists=l.astype(np.float32),query='INTERSECT');return np.where(k)[0][r>=0],a[r>=0]
def monta(ks,L=None):
    # junta las mallas de esos grupos: vértices, caras y a qué pieza pertenece cada cara
    L=L or lee();V=[];F=[];Q=[];n=0
    for k in ks:
        for P,I,i in L.get(k,[]):V.append(P);F.append(I+n);Q+=[k+':'+i]*len(I);n+=len(P)
    return np.concatenate(V),np.concatenate(F),np.array(Q)
class Escena:
    def __init__(s,L=None):
        s.L=L or lee();s.G={}
        for k in('fijo','GSO','GFR','T0','T1'):V,F,Q=monta([k],s.L);s.G[k]=(Malla(V,F),Q)
    # choca(V, F, E, {grupo: (R, t)}): piezas con las que se corta la malla (V, F), con cada grupo movido
    def choca(s,V,F,E,mov,quita=()):
        R=[];M=None
        for k,m in mov.items():
            if m is None:continue
            A,Q=s.G[k];Rk,tk=m;W=(V-tk)@Rk;i,p=A.corta(W,E)
            if len(i):
                r=A.s.run(p.astype(np.float32),(W[E[i,1]]-W[E[i,0]]).astype(np.float32),query='INTERSECT');n=[q for q in np.unique(Q[r[r>=0]]) if not any(q.startswith(z) for z in quita)]
                if n:R.append((k,len(i),n,(p.mean(0)@Rk.T+tk).round().astype(int).tolist()))
                continue
            # y al revés: aristas del montaje cerca de la malla
            b0,b1=W.min(0)-2,W.max(0)+2;e=A.E;c=((A.V[e[:,0]]>b0)&(A.V[e[:,0]]<b1)).all(1)
            if not c.any():continue
            B=Malla(W,F);j,p=B.corta(A.V,e[c])
            if len(j):R.append((k,-len(j),['?'],(p.mean(0)@Rk.T+tk).round().astype(int).tolist()))
        return R
ID3=(np.eye(3),np.zeros(3))
