# Une las tres fuentes en un mapa por hora
from mundo import *
z_=np.load('N/disco.npz');A={h:z_['A'+nom(h)].astype(np.float32) for h in HD}
busca_luces(C,E);F=arregla({h:(A[h],E[h],t) for h in HD},C,yb,mar,11.,6);tapa_huecos('disco',F);eclipse('disco',F,LO,LA,lambda h:rd(f'irdisco-{nom(h)}.png').mean(2))
D={}
for h in HS:e=E[h] if h in E else sol(h%24,LO,LA);D[h]=(1-np.maximum(ss(t,56,66),ss(t,36,50)*ss(e,-9,-3)*ss(e,26,13))).astype(np.float32)
ir=np.load('N/ir.npz');qv=np.load('N/viirs.npy').astype(np.float32);IQ={h:ir[f'q{h}'].astype(np.float32) for h in HS};IO={h:ir[f'o{h}'].astype(np.float32) for h in HS}
# el viento a 850 hPa, cada tres horas, uno debajo de otro en una sola matriz
s_=lambda a:cv2.GaussianBlur(np.hstack([a,a[:,:1]]),(0,0),1.6);fr=np.interp(np.arange(90,-91,-1),[-90,-60,-40,-25,25,40,60,90],[.3,.45,.6,.85,.85,.6,.45,.3]).astype(np.float32)[:,None];U1=np.vstack([s_(gfs('u850',h))*fr for h in HS]);V1=np.vstack([s_(gfs('v850',h))*fr for h in HS])
def sopla(lo,la,hr):
    i=np.clip(np.round(hr/3),0,8);x=np.mod(lo,360).astype(np.float32);y=(i*181+np.clip(90-la,0,180)).astype(np.float32);return cv2.remap(U1,x,y,cv2.INTER_LINEAR),cv2.remap(V1,x,y,cv2.INTER_LINEAR)
# nubes bajas: lo que VIIRS vio hacia las 13:30 de cada lugar y no es nube alta, ni nieve, ni hielo
tv=13.5-LOw/15;alta=np.zeros_like(qv)
for i in range(8):
    a,b=3*i,3*i+3;m=(np.clip(tv,0,23.99)>=a)&(np.clip(tv,0,23.99)<b);f=(np.clip(tv,0,24)-a)/3;alta=np.where(m,IQ[a]*(1-f)+IQ[b]*f,alta)
bl=blanco(LOw,LAw).clip(0,1);alta=cv2.dilate(alta.astype(np.float32),np.ones((3,3)));baj=np.clip((qv-.85*alta)/(1.02-.85*alta),0,1);baj=np.minimum(baj,.86)*np.clip(1.15-1.1*alta,0,1)*(1-ss(bl,.15,.6))
def camino(lo,la,h,dt,n=5):   # de dónde viene, siguiendo el viento, lo que está en (lo, la) a la hora h, dt horas antes
    lo,la=lo.copy(),la.copy()
    for i in range(n):
        u,v=sopla(lo,la,h-dt*(i+.5)/n);k=.032335*dt/n;la=np.clip(la-v*k,-89.9,89.9);lo=lo-u*k/np.maximum(np.cos(la*G),.12)
    return ((lo+180)%360-180).astype(np.float32),la.astype(np.float32)
# sobre tierra, las nubes bajas se deshacen de noche; junto a la costa, el paso es gradual
mares=lambda ma,p:cv2.GaussianBlur(ma.astype(np.float32),(0,0),1.6*p)
MAS=mares(maw,8)
def bajas(h,lo=LOw,la=LAw,ms=None,q0=None,caja=(-180,180,-90,90)):
    q0=baj if q0 is None else q0;ms=MAS if ms is None else ms;dt=(h-(13.5-lo/15)+12)%24-12;R=0;S0=0
    for o in(0,24):   # las dos vueltas, para fundirlas donde se juntan
        d=dt-o if o==0 else dt-24*np.sign(dt);w=np.clip(12.5-abs(d),0,1)
        if w.max()<=0:continue
        a,b=camino(lo,la,h,d);q=toma(q0,a,b,*caja,caja[1]-caja[0]>359);q=q*(ms*(1-.25*abs(d)/12)+(1-ms)*(np.exp(-(d/8)**2)*.68+.32));R=R+q*w;S0=S0+w
    return R/np.maximum(S0,1e-3)
def polo(o,ppg):   # cerca de los polos, los puntos del mapa están muy juntos a lo ancho: se promedian para que no salgan rayas
    H=o.shape[0];o=o.copy()
    for j in range(H):
        c=np.cos((90-(j+.5)/H*180)*G)
        if c<.45:s=min(.55/max(c,.004),o.shape[1]/6);P=int(min(4*s,o.shape[1]-1));r=np.concatenate([o[j:j+1,-P:],o[j:j+1],o[j:j+1,:P]],1);o[j:j+1]=cv2.GaussianBlur(r,(0,0),sigmaX=s,sigmaY=.01)[:,P:-P]
    return o
rec=lambda v,I=cv2.INTER_CUBIC:toma(v,LOw,LAw,-76,76,-62,62,False,I)
dentro=np.clip(np.minimum(np.minimum(LOw+75.5,75.5-LOw),np.minimum(LAw+61.8,61.8-LAw))/2,0,1)
if __name__=='__main__':
    os.makedirs('M',exist_ok=True);ims=[];nv=np.array([.86,.88,.90],np.float32);bo=np.where(maw,.92,.50+.42*ss(yw,.07,.25))[...,None];br=bw*(1-bl[...,None])+nv*bo*bl[...,None];np.save('N/blanco.npy',bl.astype(np.float16))
    for h in HS:
        l=bajas(h);i_=IQ[h]*IO[h];pol=ss(abs(LAw),66,71)*(1-ss(bl,.3,.9));g=1-(1-i_)*(1-l);g=g*(1-pol)+np.maximum(g*.6,qv)*pol;f=np.clip(rec(D[h],cv2.INTER_LINEAR),0,1)*dentro;o=np.clip(g*(1-f)+np.clip(rec(F[h]),0,1)*f,0,1);o=polo(o,8.);np.save(f'M/m{h:02d}.npy',o.astype(np.float16));print(h,round(float(o.mean()),3),end=' ',flush=True)
        r=br*(1-o[...,None])+Wb*1.04*o[...,None];ims.append(cv2.resize((r[90:1350,:,::-1]*255).clip(0,255).astype(np.uint8),(960,420),interpolation=cv2.INTER_AREA));cv2.putText(ims[-1],nom(h),(6,412),0,.6,(0,255,255),1)
    cv2.imwrite('M/hoja.jpg',np.vstack([np.hstack(ims[i:i+2]) for i in(0,2,4,6)]),[1,86])
