# une.py : los seis trozos de tr/ en una sola vuelta (4320x816), fundiendo los 2 grados que se pisan -> tr/pano.npy
import sys;sys.argv=['','','']
import ver,numpy as np,cv2,os
TR=os.environ.get('D') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'tr') # D: otra carpeta con los trozos; PX: puntos por grado (18, el casi nítido de Maxwell, trozos_nit.sh)
PX=int(os.environ.get('PX',12));W=360*PX;S={a:ver.lee(TR+'/t%d.exr'%a) for a in(-180,-120,-60,0,60,120)};H=next(iter(S.values())).shape[0]
A=np.zeros((H,W,3));B=np.zeros((1,W,1));r=2*PX
for a,i in S.items():
    n=i.shape[1];w=np.minimum(1,np.minimum((np.arange(n)+.5)/r,(n-np.arange(n)-.5)/r))[None,:,None];x=(np.arange(n)+(a-1+180)*PX)%W;np.add.at(A,(slice(None),x),i*w);np.add.at(B,(slice(None),x),w)
print('pesos',B.min(),B.max());A/=B;np.save(TR+'/pano.npy',A.astype(np.float32))
for a,i in S.items(): # cuánto difieren dos vecinos donde se pisan
    b=a+60 if a<120 else -180;j=S[b];u=i[:,-r:];v=j[:,:r];print(a,'|',b,'dif media %.4f'%np.abs(u-v).mean(),'media',u.mean().round(4),v.mean().round(4))
P=A;print('media',P.mean((0,1)));cv2.imwrite('/tmp/pano.png',(ver.ton(P*1.25)[...,::-1]*255).round().astype(np.uint8))
