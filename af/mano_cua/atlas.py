# atlas.py: el desplegado de la piel. El de MakeHuman (casi sin deformar), al doble, y las yemas con uña aparte, tres veces más finas
from base import *
import ctypes
ESC=.94;W,H=1494,1216
P0m=P0*ESC*1000 # mm
NVr=normales(P0,F)
# uñas: caras de la placa por filas (de la raíz a la punta) y el borde libre
UNA={1:dict(pl=[848,849,847,846],li=[844,845]),2:dict(pl=[174,895,894,175,173,172,170,171],li=[1046,1047]),3:dict(pl=[360,933,932,361,359,358,356,357],li=[1084,1085]),4:dict(pl=[546,971,970,547,545,544,542,543],li=[1122,1123]),5:dict(pl=[732,1009,1008,733,731,730,728,729],li=[1160,1161])}
fn=np.cross(P0m[F[:,2]]-P0m[F[:,0]],P0m[F[:,3]]-P0m[F[:,1]]);fn/=np.maximum(np.linalg.norm(fn,axis=1),1e-12)[:,None];fc=P0m[F].mean(1)
unit=lambda v:v/np.linalg.norm(v)
for f,u in UNA.items():
    L=u['pl'];n=unit(fn[L].mean(0));b=BO[NOM.index(f'f{f}-3')];d=np.array(b['d']);d=unit(d-n*(d@n));l=np.cross(d,n) # l: hacia un lado; d: hacia la punta
    vs=np.unique(F[L+u['li']]);vp=np.unique(F[L]);c=P0m[vp].mean(0);q=P0m[vs]-c
    # el borde de la placa: vértices que tocan caras de fuera
    dentro=np.zeros(len(F),bool);dentro[L+u['li']]=True;bv=[v for v in vs if (~dentro[np.where((F==v).any(1))[0]]).any()]
    B=P0m[bv]-c;u.update(n=n,d=d,l=l,c=c,B=np.c_[B@l,B@d],hn=B@n);print('uña',f,'ancho %.1f largo %.1f'%(np.ptp(B@l),np.ptp(B@d)),'normal',np.round(n,2))
# parches
PAR={1:(1160,650,196,216),5:(1364,650,126,140),2:(1160,874,160,166),3:(1328,874,160,166),4:(1160,1046,160,164)};PXM=8.6
MMW=3*498/2048 # sin uso
U=CU*np.array([W,H]);Q2=QC.copy();CV2=list(CV);U2=[tuple(u) for u in U];
# en la imagen, la y va hacia abajo: CU trae la v hacia arriba
U2=[(a,H-b) for a,b in U2];enp=np.zeros(len(F),int)
ult={f:WM[F,NOM.index(f'f{f}-3')].mean(1)>.6 for f in UNA}
for f,u in UNA.items():
    x0,y0,w,h=PAR[f];q=fc-u['c'];s=(fn@u['n']>.40)&ult[f]&(np.abs(q@u['l'])<(12 if f==1 else 9.5))&(q@u['d']>-(14.5 if f==1 else 11))
    ix=np.where(s)[0];k={}
    # el arco de lado a lado: el dedo es casi un cilindro
    rad=10.5 if f==1 else 7.6 if f<5 else 6.4
    vs=np.unique(F[ix]);q=P0m[vs]-u['c'];X=q@u['l'];Z=q@u['n'];a=np.arctan2(X,Z+rad);X=a*rad;Y=-(q@u['d']) # la punta, hacia arriba
    cx,cy=(X.max()+X.min())/2,(Y.max()+Y.min())/2;esc=min(PXM,(w-8)/np.ptp(X),(h-8)/np.ptp(Y));m={v:(x0+w/2+(x-cx)*esc,y0+h/2+(y-cy)*esc) for v,x,y in zip(vs,X,Y)}
    for i in ix:
        enp[i]=f
        for j in range(4):
            v=F[i,j]
            if v not in k:k[v]=len(CV2);CV2.append(v);U2.append(m[v])
            Q2[i,j]=k[v]
    print('parche',f,len(ix),'caras, %.1f px por mm'%esc)
# se quitan los rincones que ya no usa nadie
us=np.unique(Q2);re=np.full(len(CV2),-1);re[us]=np.arange(len(us));Q2=re[Q2];CV2=np.array(CV2)[us];U2=np.array(U2)[us];print('rincones',len(CV),'→',len(CV2))
assert (CV2[Q2]==F).all()
M1,F1,_,FE1=cc(F,nV);M2,F2,_,_=cc(F1,M1.shape[0])
def sub_uv(X): # bilineal por cara: X (nF,4,k) → nivel 1 (4 caras por cara)
    e=(X+np.roll(X,-1,1))/2;c=X.mean(1,keepdims=True);O=[]
    for j in range(4):O.append(np.stack([X[:,j],e[:,j],c[:,0],e[:,(j+3)%4]],1))
    return np.stack(O,1).reshape(-1,4,X.shape[2])
UV1=sub_uv(U2[Q2]);UV2=sub_uv(UV1)
_l=ctypes.CDLL('/home/claude/w/mano/ras.so')
def raster(uv,at,W=W,H=H):
    # uv (n,4,2), at (n,4,k): caras de cuatro
    k=at.shape[2];T=[0,1,2,0,2,3];u=uv[:,T].reshape(-1,3,2).astype(np.float32).copy();a=at[:,T].reshape(-1,3,k).astype(np.float32).copy();o=np.zeros((H*W,k),np.float32);m=np.zeros(H*W,np.uint8);i=np.zeros(H*W,np.int32)
    p=lambda x,t:x.ctypes.data_as(ctypes.POINTER(t));_l.ras(len(u),p(u,ctypes.c_float),p(a,ctypes.c_float),k,W,H,p(o,ctypes.c_float),p(m,ctypes.c_ubyte),p(i,ctypes.c_int));return o.reshape(H,W,k),m.reshape(H,W)>0,i.reshape(H,W)
if __name__=='__main__':
    V2=M2@(M1@P0m);N2=normales(V2,F2);o,m,i=raster(UV2,np.concatenate([V2[F2],N2[F2]],2));print('lleno %.2f'%m.mean());from PIL import Image
    im=(o[...,3:]*.5+.5)*m[...,None]+(~m[...,None])*1.;Image.fromarray((im*255).astype(np.uint8)).save('/tmp/atl.png')
