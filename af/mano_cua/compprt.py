from pre import *
import pre
from prt import *
from mira import disco
c=np.load('cajas.npz');T=np.load('prt.npz');M=(M2@M1).tocsr()
fin=np.array([-.2,.2234,0]);V=M@c['G'];Tv=M@T['G'];N=normales(V,F2)
LSH=(Y(LD)[:,:,None]*LC[:,None,:]).sum(0) # 9 x 3
E=np.maximum(Tv@LSH,0)
# la suma directa, con sombras
sc=rs.EmbreeScene();DP,DQ=disco();DP=DP*np.array([-1,1,1]);TriangleMesh(sc,np.concatenate([V[tri(F2)],DP[tri(DQ[:,::-1])]]).astype(np.float32));G_=np.zeros_like(E);O=(V+N*.0004).astype(np.float32)
for d,cl in zip(LD,LC):
    v=sc.run(O,np.tile(d,(len(O),1)).astype(np.float32),output=1)['primID']<0;G_+=(np.clip(N@d,0,None)*v)[:,None]*cl
print('media directa',G_.mean(0),'media armónicos',E.mean(0),'error medio',np.abs(G_-E).mean(0),'sin tapar, hacia arriba',(np.clip(LD[:,1],0,None)[:,None]*LC).sum(0))
from ver import ver
from PIL import Image
# pinta por caras los dos
def pinta(Ev,az,el):
    al=np.array([.42,.24,.165]);col=pre.cuT(al*Ev/np.pi);t=tri(F2);d=np.array([np.sin(az)*np.cos(el),np.sin(el),np.cos(az)*np.cos(el)]);x=np.cross([0,1,0],d);x/=np.linalg.norm(x);y=np.cross(d,x);W=H=520;an=.20;ce=np.array([.035,.095,.02]);X,Y_=np.meshgrid((np.arange(W)+.5-W/2)/W*an,-(np.arange(H)+.5-H/2)/W*an);O=(ce+X[...,None]*x+Y_[...,None]*y+d).reshape(-1,3).astype(np.float32);s2=rs.EmbreeScene();TriangleMesh(s2,V[t].astype(np.float32));r=s2.run(O,np.tile(-d,(len(O),1)).astype(np.float32),output=1);i=r['primID'];ok=i>=0;u,v=r['u'][ok][:,None],r['v'][ok][:,None];c_=col[t[i[ok]]];im=np.ones((W*H,3))*.85;im[ok]=c_[:,0]*(1-u-v)+c_[:,1]*u+c_[:,2]*v;return (im.reshape(H,W,3)*255).astype(np.uint8)
L=[]
for a,e in((.68,.22),(-1.1,.3)):L+= [pinta(G_,a,e),pinta(E,a,e)]
Image.fromarray(np.concatenate(L,1)).save('/tmp/cp.png')
