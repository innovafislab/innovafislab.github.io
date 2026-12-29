# denso.py : la piel tal como se dibuja (malla fina, con los centros de caras y aristas), y su distancia a la tuerca
from g_tor7 import *
from mano import piel,TQ
import numpy as np
NB={v:k for k,v in IB.items()};nom=lambda i:NB.get(int(BO[i][W[i].argmax()]),'c')
# a qué dedo pertenece cada punto de la malla fina: el del más cercano de la de base, con la mano abierta
X0=np.zeros(24);V0=piel(X0);b0,_=coloca(X0,np.eye(3),np.zeros(3))
from scipy.spatial import cKDTree
_,ii=cKDTree(b0).query(V0[:,:3]);FA=np.array([nom(i)[:2] for i in range(nb)]);FV=FA[ii];TT={k:TQ[(FV[TQ]==k).all(1)] for k in('f1','f2','f3')}
print('puntos',len(V0),'caras del pulgar',len(TT['f1']),'del índice',len(TT['f2']))
def nube_(V,k):
    a,b,c=[V[TT[k][:,i]] for i in range(3)];return np.concatenate([a,b,c,(a+b)/2,(b+c)/2,(a+c)/2,(a+b+c)/3])
def ddd(T,x,Rr,oo,k='f1'):
    X=np.zeros(24);X[:21]=x[:21];V=piel(X)@(T.R@Rr).T+T.R@oo+T.c;L=nube_(V,k)@T.R-[XT,YT,0];return float(sdf.cilx(L,RT,-2,3.4,(0,0)).min())
