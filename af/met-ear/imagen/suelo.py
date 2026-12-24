# El suelo sin nubes a tres resoluciones: mundo (12 puntos por grado), Europa (24) y España (64). El detalle, de la Blue Marble de GIBS; el color, de la de octubre, salvo donde aquella tiene nieve de otro año
from lib import *
import os
os.makedirs('S',exist_ok=True);SC=lambda n,a:cv2.imwrite('S/'+n+'.png',(a[:,:,::-1]*255+.5).clip(0,255).astype(np.uint8))
nieve=lambda c:ss(c.min(2),.20,.34)*ss(c.max(2)-c.min(2),.16,.06)
def casa(n,LO,LA,s):   # n: imagen con detalle; se le pone el color de octubre a gran escala (s: radio en puntos de n)
    o=toma(BM,LO,LA,-180,180,-90,90,True,cv2.INTER_CUBIC);mas=ss(cv2.GaussianBlur(Y(o)-Y(n),(0,0),s*.8),.025,.07)*ss(LA,40,48)*ss(cv2.GaussianBlur(o.max(2)-o.min(2),(0,0),s*.5),.12,.06);w=np.clip(1-1.6*cv2.GaussianBlur(np.maximum(np.maximum(nieve(o),nieve(n)),mas).astype(np.float32),(0,0),s*1.6),0,1)+1e-4;bl=lambda z:cv2.GaussianBlur(z*w[...,None],(0,0),s)/np.maximum(cv2.GaussianBlur(w,(0,0),s),1e-3)[...,None];k=np.clip(cv2.GaussianBlur(w,(0,0),s)*1.3,0,1)[...,None];return np.clip(n+(bl(o)-bl(n))*k,0,1)
m=np.vstack([np.hstack([rd(f'bm-{b}{i}.jpg') for i in range(3)]) for b in 'ns']);H,W=m.shape[:2];LO,LA=malla(W,2160,-180,180,-90,90);T_=toma(BM,LO,LA,-180,180,-90,90,True,cv2.INTER_CUBIC);y0=(2160-H)//2;n=T_.copy();n[y0:y0+H]=m;e=np.clip((67.4-abs(LA[:,:1]))/4,0,1)[...,None]
g=casa(np.concatenate([n[:,-60:],n,n[:,:60]],1),*np.meshgrid(np.linspace(-185+1/24,185-1/24,W+120).astype(np.float32),LA[:,0]),5.)[:,60:-60];mun=T_*(1-e)+g*e
for j in range(2160):   # cerca de los polos, sin rayas
    c=np.cos((90-(j+.5)/12)*G)
    if c<.35:
        s=min(.6/max(c,.004),700);P=int(min(4*s,W-1));r=np.concatenate([mun[j:j+1,-P:],mun[j:j+1],mun[j:j+1,:P]],1);mun[j:j+1]=cv2.GaussianBlur(r,(0,0),sigmaX=s,sigmaY=.01)[:,P:-P]
SC('mundo',mun)
for f,z,w,h,s,k in(('bme.jpg',(-30,30,28,62),1440,816,10.,'europa'),('bms.jpg',(-14,9,32,47),1472,960,26.,'espana')):
    a=cv2.resize(rd(f),(w,h),interpolation=cv2.INTER_CUBIC);SC(k,casa(a,*malla(w,h,*z),s))
