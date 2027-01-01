# mira3.py: dibujo rápido de mallas con una luz sencilla, para juzgar posturas
import numpy as np
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
from PIL import Image
def tri(F):F=np.asarray(F);return np.r_[F[:,[0,1,2]],F[:,[0,2,3]]] if F.shape[1]==4 else F
def cil(R,y0,y1,eje='y',n=64,r0=0):
    a=np.linspace(0,2*np.pi,n,endpoint=False);P=[];Q=[]
    for y in(y0,y1):
        for t in a:P.append([R*np.cos(t),y,R*np.sin(t)])
    P+= [[0,y0,0],[0,y1,0]]
    for i in range(n):
        j=(i+1)%n;Q.append([i,i+n,j+n]);Q.append([i,j+n,j]);Q.append([2*n,i,j]);Q.append([2*n+1,j+n,i+n])
    P=np.array(P,float)
    if eje=='z':P=P[:,[0,2,1]]*np.array([1,1,1]);Q=[q[::-1] for q in Q]
    return P,np.array(Q)
def dib(L,az,el,c,ancho,W=420,H=420):
    T=[];C=[]
    for V,F,col in L:
        t=V[tri(F)];T.append(t);C.append(np.tile(col,(len(t),1)))
    T=np.concatenate(T).astype(np.float32);C=np.concatenate(C);s=rs.EmbreeScene();TriangleMesh(s,T)
    d=np.array([np.sin(az)*np.cos(el),np.sin(el),np.cos(az)*np.cos(el)]);x=np.cross([0,1,0],d);x/=np.linalg.norm(x);y=np.cross(d,x)
    X,Y=np.meshgrid((np.arange(W)+.5-W/2)/W*ancho,-(np.arange(H)+.5-H/2)/W*ancho);O=(np.array(c)+d*1.+X[...,None]*x+Y[...,None]*y).reshape(-1,3).astype(np.float32);D=np.tile(-d,(len(O),1)).astype(np.float32)
    r=s.run(O,D,output=1);i=r['primID'];ok=i>=0;im=np.ones((len(O),3))*.93;n=np.cross(T[i[ok],1]-T[i[ok],0],T[i[ok],2]-T[i[ok],0]).astype(float);n/=np.maximum(np.linalg.norm(n,axis=1),1e-12)[:,None];n*=np.sign((n@d))[:,None]
    l=x*(-.5)+y*.6+d*.62;l/=np.linalg.norm(l);sh=np.clip(n@l,0,1)*.75+.28;p=O[ok]+D[ok]*r['tfar'][ok][:,None]+n*.0006
    v=s.run(p.astype(np.float32),np.tile(l,(ok.sum(),1)).astype(np.float32),output=1)['primID']<0;im[ok]=C[i[ok]]*(sh*(.62+.38*v))[:,None]
    return Image.fromarray((np.clip(im,0,1)*255).astype(np.uint8).reshape(H,W,3))
def hoja(L,V,c,ancho,W=420,H=420):
    I=[dib(L,a,e,c,ancho,W,H) for a,e in V];o=Image.new('RGB',(W*len(I),H))
    for k,i in enumerate(I):o.paste(i,(W*k,0))
    return o
