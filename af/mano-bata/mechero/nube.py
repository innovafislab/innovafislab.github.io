# nube.py : las piezas del montaje sacado por exp.js, como una nube de puntos con su normal
from choque import muestra,malla
from scipy.spatial import cKDTree
import numpy as np
from esc import carga
def nube(G,cuales,h=2.,donde=None):
    t=np.concatenate([malla(G[k]) for k in cuales if k in G])
    if donde is not None:t=t[donde(t.mean(1))]
    return muestra(t,h)
def arbol(G,cuales,h=2.):
    P,_=nube(G,cuales,h);return cKDTree(P),P
# distancia con signo a una nube (P, N): hasta m mm
class Nube:
    def __init__(s,P,N):s.P,s.N=P,N;s.K=cKDTree(P)
    def d(s,V,m=12.):
        q,i=s.K.query(V,distance_upper_bound=m);r=np.full(len(V),float(m));k=np.isfinite(q);D=((V[k]-s.P[i[k]])*s.N[i[k]]).sum(1);r[k]=np.where(D<0,-1,1)*q[k];return r
