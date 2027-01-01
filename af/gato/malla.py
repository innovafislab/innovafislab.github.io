# malla.py: las mallas del gato, de sus distancias (forma.py). Uso: python malla.py
import numpy as np,sys
from skimage.measure import marching_cubes
sys.path.insert(0,'/home/claude/w/gato/py')
from forma import *
S='/home/claude/w/gato/'
def rejilla(f,a,b,h):
    n=[int(round((b[i]-a[i])/h))+1 for i in range(3)];g=np.stack(np.meshgrid(*[np.linspace(a[i],a[i]+h*(n[i]-1),n[i],dtype=np.float32) for i in range(3)],indexing='ij'),-1);out=np.empty(n,np.float32)
    for i in range(0,n[0],24):out[i:i+24]=f(g[i:i+24])
    return out
def mc(V,a,h):v,f,_,_=marching_cubes(V,0.,spacing=(h,)*3);return (v+np.asarray(a)).astype(np.float32),f[:,::-1].astype(np.int32)
a1,b1,h1=(-7.2,-7.4,-10.),(7.2,5.2,3.2),.08;a2,b2,h2=(-10.5,-27.,-21.),(10.5,-5.2,2.4),.20
V1=rejilla(todo,a1,b1,h1);V2=rejilla(todo,a2,b2,h2);v1,f1=mc(V1,a1,h1);v2,f2=mc(V2,a2,h2);v3,f3=mc(rejilla(nariz,(-1.1,-3.1,.5),(1.1,-1.3,2.5),.025),(-1.1,-3.1,.5),.025)
# orejas: dos caras, con algo de grueso
nu,nv=41,49;U,W=np.meshgrid(np.linspace(-1,1,nu),np.linspace(0,1,nv),indexing='ij');O=oreja(U,W).astype(np.float32);fo=[]
for i in range(nu-1):
    for j in range(nv-1):k=i*nv+j;fo+=[(k,k+nv,k+nv+1,k+1)]
np.savez(S+'malla.npz',bo=borde(),V1=V1,a1=a1,h1=h1,V2=V2,a2=a2,h2=h2,v1=v1,f1=f1,v2=v2,f2=f2,v3=v3,f3=f3,O=O.reshape(-1,3),fo=np.array(fo),uo=np.stack([U,W],-1).reshape(-1,2).astype(np.float32));print(len(v1),len(f1),len(v2),len(f2),len(v3))
