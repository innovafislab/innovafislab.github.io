# caso.py : piezas de prueba para foto.py (falta en el repositorio; hecho de nuevo)
import numpy as np
def cil(R,h,n=48):
    t=np.arange(n)/n*2*np.pi;c,s=R*np.cos(t),R*np.sin(t);V=np.array([[x,a,b] for x in(-h,h) for a,b in zip(c,s)]);F=[[i,(i+1)%n,n+(i+1)%n,n+i] for i in range(n)]
    k=len(V);V=np.vstack([V,[[-h,0,0],[h,0,0]]]);F+=[[k,(i+1)%n,i,i] for i in range(n)]+[[k+1,n+i,n+(i+1)%n,n+(i+1)%n] for i in range(n)];return V,np.array(F)
def esf(R,n=32,m=16):
    V=[];F=[]
    for i in range(m+1):
        a=np.pi*i/m
        for j in range(n):b=2*np.pi*j/n;V.append([R*np.sin(a)*np.cos(b),R*np.cos(a),R*np.sin(a)*np.sin(b)])
    for i in range(m):
        for j in range(n):F.append([i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j])
    return np.array(V),np.array(F)
def N(v):return np.asarray(v,float)/np.linalg.norm(v)
def marco(e,Ee,a,b):
    X=N(e);Z=N(np.cross(X,Ee));A=np.stack([X,np.cross(Z,X),Z],1);x=N(a);z=N(np.cross(x,b));B=np.stack([x,np.cross(z,x),z],1);return A@B.T
def guarda(p,V,o,a,b,piezas,mira=(0,0,0)):
    from post import M
    R=marco(o['e'],o['Ee'],a,b);W=(V-o['c'])@R;d=dict(v=W,f=M.F,uv=M.UV,np=len(piezas),mira=np.array(mira))
    for i,(v,f,c) in enumerate(piezas):d[f'pv{i}'],d[f'pf{i}'],d[f'pc{i}']=v,f,c
    np.savez(p,**d)
