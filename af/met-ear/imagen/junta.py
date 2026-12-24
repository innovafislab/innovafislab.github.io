# Une las tres fuentes en un mapa por hora
from mundo import *
D={h:np.load(f'N/disco-{h:02d}.npz') for h in HS};A={h:D[h]['A'].astype(np.float32) for h in HS}
busca_luces(C,E);F=arregla({h:(A[h],E[h],t) for h in HS},C,yb,mar,11.,6)
for h in HS:e=E[h];D[h]=(1-np.maximum(ss(t,56,66),ss(t,36,50)*ss(e,-9,-3)*ss(e,26,13))).astype(np.float32)
ir=np.load('N/ir.npz');qv=np.load('N/viirs.npy').astype(np.float32);IQ={h:ir[f'q{h}'].astype(np.float32) for h in HS};IO={h:ir[f'o{h}'].astype(np.float32) for h in HS}
u8,v8=[np.fromfile(f'W/{k}850.f32',np.float32).reshape(181,360) for k in 'uv']
def w1(a):   # campo de 1° (0…359 E, 90…−90) a la malla
    x=np.mod(LOw,360).astype(np.float32);y=(90-LAw).astype(np.float32);a=np.hstack([a,a[:,:1]]);return cv2.remap(cv2.GaussianBlur(a,(0,0),1.2),x,y,cv2.INTER_LINEAR)
U,V=w1(u8),w1(v8)
# nubes bajas: lo que VIIRS vio hacia las 13:30 de cada lugar y no es nube alta
tv=13.5-LOw/15;alta=np.zeros_like(qv)
for i in range(8):
    a,b=3*i,3*i+3;m=(np.clip(tv,0,23.99)>=a)&(np.clip(tv,0,23.99)<b);f=(np.clip(tv,0,24)-a)/3;alta=np.where(m,IQ[a]*(1-f)+IQ[b]*f,alta)
alta=cv2.dilate(alta.astype(np.float32),np.ones((3,3)));baj=np.clip((qv-.85*alta)/(1.02-.85*alta),0,1);baj=np.minimum(baj,.86)*np.clip(1.15-1.1*alta,0,1)
def lleva(q,dt):   # q hace dt horas, arrastrada por el viento
    lo,la=LOw.copy(),LAw.copy();n=5;hh=dt/n
    for _ in range(n):
        x=np.mod(lo,360).astype(np.float32);yy=(90-la).astype(np.float32);u=cv2.remap(U1,x,yy,cv2.INTER_LINEAR);v=cv2.remap(V1,x,yy,cv2.INTER_LINEAR);k=.032335*hh;la=np.clip(la-v*k,-89.9,89.9);lo=lo-u*k/np.maximum(np.cos(la*G),.12)
    return toma(q,((lo+180)%360-180).astype(np.float32),la.astype(np.float32),-180,180,-90,90,True)
s_=lambda a:cv2.GaussianBlur(np.hstack([a,a[:,:1]]),(0,0),1.6);fr=np.interp(np.arange(90,-91,-1),[-90,-60,-40,-25,25,40,60,90],[.3,.45,.6,.85,.85,.6,.45,.3]).astype(np.float32)[:,None];U1=s_(u8)*fr;V1=s_(v8)*fr
def bajas(h):
    dt=(h-tv+12)%24-12;R=0
    for o in(0,24):   # las dos vueltas, para fundirlas donde se juntan
        d=dt-o if o==0 else dt-24*np.sign(dt);w=np.clip((12.5-abs(d))/1.0,0,1)
        if w.max()<=0:continue
        q=lleva(baj,d);q=q*np.where(maw,1-.25*abs(d)/12,np.exp(-(d/6.5)**2)*.85+.15);R=R+q*w;Wt=w if isinstance(R,int) else None
        if o==0:S0=w
        else:S0=S0+w
    return R/np.maximum(S0,1e-3)
def polo(o,ppg):   # cerca de los polos, los puntos del mapa están muy juntos a lo ancho: se promedian para que no salgan rayas
    H=o.shape[0];o=o.copy()
    for j in range(H):
        c=np.cos((90-(j+.5)/H*180)*G)
        if c<.45:s=min(.55/max(c,.004),o.shape[1]/6);P=int(min(4*s,o.shape[1]-1));r=np.concatenate([o[j:j+1,-P:],o[j:j+1],o[j:j+1,:P]],1);o[j:j+1]=cv2.GaussianBlur(r,(0,0),sigmaX=s,sigmaY=.01)[:,P:-P]
    return o
rec=lambda v,I=cv2.INTER_CUBIC:toma(v,LOw,LAw,-76,76,-62,62,False,I)
dentro=np.clip(np.minimum(np.minimum(LOw+75.5,75.5-LOw),np.minimum(LAw+61.8,61.8-LAw))/2,0,1)
os.makedirs('M',exist_ok=True)
if __name__=='__main__':
    ims=[]
    for h in HS:
        l=bajas(h);i_=IQ[h]*IO[h];pol=ss(abs(LAw),66,71);g=1-(1-i_)*(1-l);g=g*(1-pol)+np.maximum(g*.6,qv)*pol;f=np.clip(rec(D[h],cv2.INTER_LINEAR),0,1)*dentro;o=np.clip(g*(1-f)+np.clip(rec(F[h]),0,1)*f,0,1);o=polo(o,8.);np.save(f'M/m{h:02d}.npy',o.astype(np.float16));print(h,round(float(o.mean()),3),end=' ',flush=True)
        r=bw*(1-o[...,None])+Wb*1.04*o[...,None];ims.append(cv2.resize((r[90:1350,:,::-1]*255).clip(0,255).astype(np.uint8),(960,420),interpolation=cv2.INTER_AREA))
    cv2.imwrite('M/hoja.jpg',np.vstack([np.hstack(ims[i:i+2]) for i in(0,2,4,6)]),[1,86])
