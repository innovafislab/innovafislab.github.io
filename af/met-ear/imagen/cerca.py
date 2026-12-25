# Los dos niveles de cerca: Europa cada tres horas (24 puntos por grado) y España cada hora (64)
from mundo import *
MM=pickle.load(open('N/MM.pkl','rb'));z_=np.load('N/disco.npz');K={h:[z_[k+nom(h)].astype(np.float32) for k in('p','q')] for h in HS}
def a_la_hora(h):   # ajuste y campos del disco, interpolados entre las dos imágenes vecinas
    a=int(h//3*3);b=min(a+3,24);f=(h-a)/3 if b>a else 0;return [MM[a][i]*(1-f)+MM[b][i]*f for i in(0,1)],[K[a][k]*(1-f)+K[b][k]*f for k in(0,1)]
def nivel(n,k,z,suelo,sg,alc,fin):
    b=cv2.imread(SU+suelo+'.png')[:,:,::-1].astype(np.float32)/255;H,W=b.shape[:2];L,A_=malla(W,H,*z);y=Y(b);ma=(y<.10)&(b[...,2]>=b[...,0]*.9);t=th(L,A_);R={};abre=lambda f:(lambda c:c if c.shape[:2]==(H,W) else cv2.resize(c,(W,H),interpolation=cv2.INTER_CUBIC).clip(0,1))(rd(f));Cs={h:abre(f'{k}-{nom(h)}.png') for h in horas(k)};print('luces',round(float(busca_luces(Cs,{h:sol(h%24,L,A_) for h in Cs}).mean()),4))
    for h,c in Cs.items():
        M,cam=a_la_hora(h);cam=[toma(v,L,A_,-76,76,-62,62) for v in cam];a,_=opaca(c,L,A_,h%24,b,y,ma,M,cam=cam);R[h]=(a,sol(h%24,L,A_),t);print(nom(h),round(float(a.mean()),3),end=' ',flush=True)
    if DIA=='20241029':   # las luces de las ciudades: lo que brilla cada punto dorado por encima de lo que lo rodea, en la hora en que mejor se ve
        Z=np.zeros((H,W),np.float32)
        for h,c in Cs.items():yy,q=quita_luces(c,Y(c));Z=np.maximum(Z,np.where((sol(h%24,L,A_)<-9)&(q==0),np.clip(Y(c)-yy,0,1)*ss(c[...,0]-c[...,2],-.03,.02),0))
        cv2.imwrite(SU+f'luz-{n}.png',(Z*255+.5).clip(0,255).astype(np.uint8))
    F=arregla(R,Cs,y,ma,sg,alc);tapa_huecos(k,F);eclipse(k,F,L,A_,lambda h:abre(f'ir{k}-{nom(h)}.png').mean(2));np.savez_compressed(f'M/{n}.npz',**{f'{h:02d}':(F[h]*255+.5).clip(0,255).astype(np.uint8) for h in fin});print();return b,F
if __name__=='__main__':
    be,E_=nivel('eu','eum',(-30,30,28,62),'europa',33.,6,HS);bs,S_=nivel('es','esp',(-14,9,32,47),'espana',80.,5,range(25))
    v=lambda b,a,w,h:cv2.putText(cv2.resize(((b*(1-a[...,None])+Wb*1.04*a[...,None])[:,:,::-1]*255).clip(0,255).astype(np.uint8),(w,round(w*b.shape[0]/b.shape[1])),interpolation=cv2.INTER_AREA),nom(h),(5,18),0,.5,(0,0,255),1)
    q=[v(be,E_[h],640,h) for h in HS];cv2.imwrite('M/heu.jpg',np.vstack([np.hstack(q[i:i+3]) for i in(0,3,6)]),[1,86]);q=[v(bs,S_[h],384,h) for h in range(25)];cv2.imwrite('M/hes.jpg',np.vstack([np.hstack(q[i:i+5]) for i in range(0,25,5)]),[1,86])
