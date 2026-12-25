# ver.py: mira una malla desde varios lados con una luz sencilla (embree)
import numpy as np
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
from PIL import Image
def tri(F):return np.r_[F[:,[0,1,2]],F[:,[0,2,3]]] if F.shape[1]==4 else F
def ver(L,az,el,c,ancho,W=700,H=700,col=None,luz=(-.45,.6,.65),ao=0):
    # L: lista de (V,F,color)
    sc=rs.EmbreeScene();T=[];C=[];N=[];o=0;Ns=[]
    for V,F,k in L:
        t=tri(F);T.append(V[t].astype(np.float32));C+= [k]*len(t);n=np.zeros_like(V);fn=np.cross(V[t[:,1]]-V[t[:,0]],V[t[:,2]]-V[t[:,0]])
        for j in range(3):np.add.at(n,t[:,j],fn)
        n/=np.maximum(np.linalg.norm(n,axis=1),1e-15)[:,None];Ns.append(n[t])
    T=np.concatenate(T);Ns=np.concatenate(Ns);C=np.array(C);TriangleMesh(sc,T)
    d=np.array([np.sin(az)*np.cos(el),np.sin(el),np.cos(az)*np.cos(el)]);x=np.cross([0,1,0],d);x/=np.linalg.norm(x);y=np.cross(d,x)
    u=(np.arange(W)+.5-W/2)/W*ancho;v=-(np.arange(H)+.5-H/2)/W*ancho;U,VV=np.meshgrid(u,v)
    O=(np.array(c)+U[...,None]*x+VV[...,None]*y+d*2).reshape(-1,3).astype(np.float32);Dn=np.tile(-d,(len(O),1)).astype(np.float32)
    r=sc.run(O,Dn,output=1);h=r['primID'];ok=h>=0;im=np.ones((W*H,3))*.93;i=h[ok];a,b=r['u'][ok],r['v'][ok];n=Ns[i];n=n[:,0]*(1-a-b)[:,None]+n[:,1]*a[:,None]+n[:,2]*b[:,None];n/=np.linalg.norm(n,axis=1)[:,None]
    l=np.array(luz)/np.linalg.norm(luz);p=O[ok]+Dn[ok]*r['tfar'][ok][:,None]+n*.0004
    s=sc.run(p.astype(np.float32),np.tile(l,(len(p),1)).astype(np.float32),output=1)['primID']<0
    di=np.clip(n@l,0,1)*(.25+.75*s);am=.35+.25*n[:,1]+.15*(n@d);g=np.clip(n@((l+d)/np.linalg.norm(l+d)),0,1)**40*.25*s
    im[ok]=np.clip(C[i]*(di*.75+am)[:,None]+g[:,None],0,1);return Image.fromarray((im.reshape(H,W,3)**(1/1.6)*255).astype(np.uint8))
def hoja(L,vistas,c,ancho,W=560,H=560,**k):
    I=[ver(L,a,e,c,ancho,W,H,**k) for a,e in vistas];o=Image.new('RGB',(W*len(I),H))
    for i,m in enumerate(I):o.paste(m,(i*W,0))
    return o
