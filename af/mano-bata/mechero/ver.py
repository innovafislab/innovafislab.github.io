# ver.py : fotos rápidas de mallas con Embree. mallas: [(V, T, color, vidrio)], cámara: desde e, mirando a a (mm)
import numpy as np
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
from PIL import Image
def nor(V,T):
    n=np.zeros_like(V);k=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]])
    for i in range(3):np.add.at(n,T[:,i],k)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
class Esc:
    def __init__(s,L):
        s.L=[(np.asarray(V,float),np.asarray(T,int),np.array(c,float),g) for V,T,c,g in L];s.of=np.cumsum([0]+[len(q[1]) for q in s.L]);s.sc=rs.EmbreeScene();s.tr=np.concatenate([q[0][q[1]] for q in s.L]);TriangleMesh(s.sc,s.tr.astype(np.float32));s.N=[nor(q[0],q[1]) for q in s.L]
    def tira(s,o,d):return s.sc.run(o.astype(np.float32),d.astype(np.float32),output=1)
    def foto(s,e,a,fov=30,W=560,H=420,up=(0,1,0),sale=None):
        e,a=np.array(e,float),np.array(a,float);f=a-e;f/=np.linalg.norm(f);r=np.cross(f,up);r/=np.linalg.norm(r);u=np.cross(r,f);t=np.tan(np.radians(fov/2));y,x=np.mgrid[0:H,0:W];x=(x+.5-W/2)/(H/2)*t;y=-(y+.5-H/2)/(H/2)*t;D=(f+x[...,None]*r+y[...,None]*u).reshape(-1,3);D/=np.linalg.norm(D,axis=1,keepdims=True);O=np.repeat(e[None],len(D),0)
        col=np.full((len(D),3),[.86,.90,.93]);tra=np.ones((len(D),1));act=np.arange(len(D))
        for paso in range(4):
            if not len(act):break
            q=s.tira(O[act],D[act]);id=np.asarray(q['primID']);ok=(id>=0)&(id<s.of[-1]);id=id[ok];b=act[ok]
            if not len(b):break
            k=np.searchsorted(s.of,id,side='right')-1;n=np.zeros((len(b),3));c=np.zeros((len(b),3));g=np.zeros(len(b));uu,vv=np.asarray(q['u'])[ok],np.asarray(q['v'])[ok]
            for m,(V,T,co,gl) in enumerate(s.L):
                z=k==m
                if not z.any():continue
                t3=T[id[z]-s.of[m]];w0=1-uu[z]-vv[z];n[z]=s.N[m][t3[:,0]]*w0[:,None]+s.N[m][t3[:,1]]*uu[z][:,None]+s.N[m][t3[:,2]]*vv[z][:,None];c[z]=co;g[z]=gl
            n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9);back=(n*D[b]).sum(1)>0;n[back]*=-1;h=O[b]+D[b]*np.asarray(q['tfar'])[ok][:,None]
            l=np.array([.35,.80,.50]);l/=np.linalg.norm(l);so=np.asarray(s.tira(h+n*.3,np.repeat(l[None],len(h),0))['primID']);so=(so>=0)&(so<s.of[-1]);sh=.32+.30*(n[:,1]*.5+.5)+.55*np.clip(n@l,0,1)*np.where(so,.25,1)+.10*np.clip(-(n*D[b]).sum(1),0,1)
            C=np.clip(c*sh[:,None],0,1);z=g<=0;col[b[z]]=col[b[z]]*(1-tra[b[z]])+tra[b[z]]*C[z]
            z=g>0
            if z.any():
                bb=b[z];op=(g[z]*(.35+.65*(1-np.abs((n[z]*D[bb]).sum(1)))**2))[:,None];col0=C[z];  # vidrio
                if not hasattr(s,'_ac'):pass
                ac=getattr(s,'acu',None)
                if ac is None or len(ac)!=len(D):s.acu=ac=np.zeros((len(D),3))
                ac[bb]+=tra[bb]*op*col0;tra[bb]*=1-op;O[bb]=h[z]+D[bb]*.02
            act=b[z] if z.any() else np.array([],int)
        ac=getattr(s,'acu',None);im=col*1.
        if ac is not None:
            m=tra[:,0]<1;im[m]=col[m]*tra[m]+ac[m] if False else np.where(True,col[m]*tra[m]+ac[m],0);s.acu=None
        im=(np.clip(im,0,1)**(1/1.6)*255).astype(np.uint8).reshape(H,W,3);I=Image.fromarray(im)
        if sale:I.save(sale)
        return I
def pega(L,n,sale):
    w,h=L[0].size;m=-(-len(L)//n);R=Image.new('RGB',(n*(w+6),m*(h+6)),(150,150,150))
    for i,a in enumerate(L):R.paste(a,((i%n)*(w+6),(i//n)*(h+6)))
    R.save(sale);return R
# formas sencillas, en mm
def cil(r0,r1,y0,y1,n=64,tapas=True,c=(0,0,0)):
    a=np.arange(n)/n*2*np.pi;A=np.stack([np.cos(a),np.zeros(n),np.sin(a)],1);V=np.concatenate([A*r0+[0,y0,0],A*r1+[0,y1,0],[[0,y0,0],[0,y1,0]]])+np.array(c);T=[]
    for i in range(n):
        j=(i+1)%n;T+=[(i,i+n,j),(j,i+n,j+n)]
        if tapas:T+=[(2*n,i,j),(2*n+1,j+n,i+n)]
    return V,np.array(T)
def caja(a,b):
    a,b=np.array(a,float),np.array(b,float);V=np.array([[(a,b)[i&1][0],(a,b)[i>>1&1][1],(a,b)[i>>2&1][2]] for i in range(8)]);return V,np.array([(0,2,1),(1,2,3),(4,5,6),(5,7,6),(0,1,4),(1,5,4),(2,6,3),(3,6,7),(0,4,2),(2,4,6),(1,3,5),(3,7,5)])
