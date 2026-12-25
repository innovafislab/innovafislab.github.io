# disco.py: distancia con signo a las piezas del polarizador, en su marco (eje x: el del disco, la escala hacia +x; y, la palanca; −y, el vástago; +z, hacia quien lo coge)
import numpy as np
def caja2(p,a,b): # rectángulo en (r,x)
    c=(np.array(a)+np.array(b))/2;h=(np.array(b)-np.array(a))/2;q=np.abs(p-c)-h
    return np.linalg.norm(np.maximum(q,0),axis=1)+np.minimum(q.max(1),0)
def cap(P,a,b,r):
    a=np.array(a);b=np.array(b);u=b-a;t=np.clip((P-a)@u/(u@u),0,1);return np.linalg.norm(P-a-t[:,None]*u,axis=1)-r
def sdf(P,vas=True):
    r=np.hypot(P[:,1],P[:,2]);q=np.c_[r,P[:,0]]
    d=caja2(q,(.0414,-.0031),(.0736,.0031))-.0014
    d=np.minimum(d,caja2(q,(.0303,-.0055),(.0447,.0057))-.0005)
    d=np.minimum(d,caja2(q,(.0340,.0045),(.0385,.0119))-.0005)
    if vas:d=np.minimum(d,cap(P,(0,-.070,0),(0,-.1142,0),.0050))
    return d
# el mismo disco en un espejo (x al revés): la mano izquierda se calcula como si fuera la derecha
sdfm=lambda P:sdf(P*np.array([-1,1,1]))
def grad(f,P,e=1e-5):
    g=np.zeros_like(P)
    for k in range(3):
        a=P.copy();b=P.copy();a[:,k]+=e;b[:,k]-=e;g[:,k]=(f(a)-f(b))/(2*e)
    return g/np.maximum(np.linalg.norm(g,axis=1),1e-12)[:,None]
