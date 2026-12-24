# Los dos niveles de cerca: Europa cada tres horas (24 puntos por grado) y España cada hora (64)
from mundo import *
import pickle
MM=pickle.load(open('N/MM.pkl','rb'));K={h:np.load(f'N/disco-{h:02d}.npz') for h in HS}
def a_la_hora(h):   # ajuste y campos del disco, interpolados entre las dos imágenes vecinas
    a=int(h//3*3);b=min(a+3,24);f=(h-a)/3 if b>a else 0;return [MM[a][i]*(1-f)+MM[b][i]*f for i in(0,1)],[K[a][k].astype(np.float32)*(1-f)+K[b][k].astype(np.float32)*f for k in('p','pn')]
def nivel(n,ims,z,suelo,sg,alc):
    b=cv2.imread('S/'+suelo+'.png')[:,:,::-1].astype(np.float32)/255;H,W=b.shape[:2];L,A_=malla(W,H,*z);y=Y(b);ma=(y<.10)&(b[...,2]>=b[...,0]*.9);t=th(L,A_);R={};Cs={h:(lambda c:c if c.shape[:2]==(H,W) else cv2.resize(c,(W,H),interpolation=cv2.INTER_CUBIC).clip(0,1))(rd(f)) for h,f in ims.items()};print('luces',round(float(busca_luces(Cs,{h:sol(h%24,L,A_) for h in ims}).mean()),4))
    for h,c in Cs.items():
        M,cam=a_la_hora(h);cam=[toma(v,L,A_,-76,76,-62,62) for v in cam];a,_=opaca(c,L,A_,h%24,b,y,ma,M,cam=cam);R[h]=(a,sol(h%24,L,A_),t);print(h,round(float(a.mean()),3),end=' ',flush=True)
    # las luces de las ciudades: lo que brilla cada punto dorado por encima de lo que lo rodea, en la hora en que mejor se ve
    Z=np.zeros((H,W),np.float32)
    for h,c in Cs.items():
        yy,z=quita_luces(c,Y(c));Z=np.maximum(Z,np.where((sol(h%24,L,A_)<-9)&(z==0),np.clip(Y(c)-yy,0,1)*ss(c[...,0]-c[...,2],-.03,.02),0))
    cv2.imwrite(f'S/luz-{n}.png',(Z*255+.5).clip(0,255).astype(np.uint8));print('luz',round(float(Z.mean()),4),np.round(np.percentile(Z[Z>.02],[10,50,90,99]),2))
    F=arregla(R,Cs,y,ma,sg,alc);np.savez_compressed(f'M/{n}.npz',**{f'{h:02d}':(v*255+.5).clip(0,255).astype(np.uint8) for h,v in F.items()});print();return b,F
if __name__=='__main__':
    be,E_=nivel('eu',{h:f'eum-{h:02d}.jpg' for h in HS},(-30,30,28,62),'europa',33.,6)
    bs,S_=nivel('es',{**{h:f'src/mtg-{h:02d}.webp' for h in range(24)},24:'esp-24.jpg'},(-14,9,32,47),'espana',80.,5)
    v=lambda b,a,w:cv2.resize(((b*(1-a[...,None])+Wb*1.04*a[...,None])[:,:,::-1]*255).clip(0,255).astype(np.uint8),(w,round(w*b.shape[0]/b.shape[1])),interpolation=cv2.INTER_AREA)
    q=[v(be,E_[h],640) for h in HS];cv2.imwrite('M/heu.jpg',np.vstack([np.hstack(q[i:i+3]) for i in(0,3,6)]),[1,86]);q=[v(bs,S_[h],384) for h in range(24)];cv2.imwrite('M/hes.jpg',np.vstack([np.hstack(q[i:i+5]) for i in(0,5,10,15)]),[1,86])
