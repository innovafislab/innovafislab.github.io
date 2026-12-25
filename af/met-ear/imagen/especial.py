# El recuadro especial de algunos días (un ciclón tropical), cada tres horas: 40° de ancho por 30° de alto, 30 puntos por grado. Imagen térmica y, debajo, las nubes bajas de VIIRS
from junta import *
x0,y0=CFG['t'];Z=(x0,x0+40,y0,y0+30);WT,HT=1200,900;LT_,AT_=malla(WT,HT,*Z);b=toma(S,LT_,AT_,-180,180,-90,90,True);y=Y(b);ma=(y<.10)&(b[...,2]>=b[...,0]*.9)
# VIIRS a 16 puntos por grado, con un margen alrededor
c=(x0-7,x0+47,y0-6,y0+36);m=cv2.imread('mapa.png');i0,i1=int((c[0]+180)*16),int((c[1]+180)*16);j0,j1=int((90-c[3])*16),int((90-c[2])*16);m=m[j0:j1,i0:i1,::-1].astype(np.float32)/255;Lm,Am=malla(m.shape[1],m.shape[0],*c);bmm=toma(S,Lm,Am,-180,180,-90,90,True);ym=Y(bmm);mm_=(ym<.10)&(bmm[...,2]>=bmm[...,0]*.9);X=Xd(bmm,ym,0*ym,0*ym+40);Mv=ajusta(m,X,ym,mm_,ym>-1,(20,25));g=fondo(Mv,X,mm_,m);v=np.array([.97]*3,np.float32)-g;q=np.clip(((m-g)*v).sum(2)/(v*v).sum(2),0,1);p=local(q,mm_,14,68);q=nublado(m,np.where(mm_,np.clip(q-np.clip(p,0,.35)*(1-q**2),0,1),q),g,ym,mm_,16.);u=np.where(mm_,.05,.09);q=np.clip((q-u)/(1-u),0,1).astype(np.float32);al=toma(alta,Lm,Am,-180,180,-90,90,True);B_=np.clip((q-.85*al)/(1.02-.85*al),0,1);B_=(np.minimum(B_,.86)*np.clip(1.15-1.1*al,0,1)).astype(np.float32)
MS=mares(ma,30);G_={h:rd(f'tif-{h:02d}.png').mean(2) for h in HS};W_={h:rd(f'irm-{h:02d}.png').mean(2) for h in HS};Hh,Wh=W_[0].shape;k_=Wh/1552;O={}
for h in HS:   # lo que falte, de las horas vecinas
    g=G_[h];no=cv2.morphologyEx((g<.012).astype(np.uint8),cv2.MORPH_OPEN,np.ones((25,25)))
    if no.sum()>400:
        a,d=[q for q in(h-3,h+3) if q in G_];r=lambda a:cv2.resize(a,(600,450),interpolation=cv2.INTER_AREA);F,_=flujo(r(G_[a]),r(G_[d]),False,sg=9.);F=np.dstack([cv2.resize(F[...,i],(WT,HT))*2 for i in(0,1)]).astype(np.float32);w=np.clip(cv2.GaussianBlur(cv2.dilate(no,np.ones((41,41))).astype(np.float32),(0,0),5.)*2-1,0,1);G_[h]=(g*(1-w)+inter(G_[a],G_[d],F,.5,False)*w).astype(np.float32);print('hueco',h,int(no.sum()))
# misma base despejada que en el mapa del mundo, para que no haya salto de un nivel a otro
L,A_=malla(Wh,Hh,-180,180,-75,75);bb=toma(S,L,A_,-180,180,-90,90,True,cv2.INTER_AREA);yy=Y(bb);mw=(yy<.10)&(bb[...,2]>=bb[...,0]*.9)
for h in HS:
    w=W_[h];ba=np.zeros_like(w)
    for z in(mw,~mw):ba=np.where(z,local(w,z&(abs(A_)<58)&(w>.012),12,26*k_),ba)
    ba=toma(ba,LT_,AT_,-180,180,-75,75);d=np.clip(cv2.GaussianBlur(G_[h],(0,0),.6)-ba-.012,0,1);O[h]=np.clip(1-(1-opacaIR(d))*(1-bajas(h,LT_,AT_,MS,B_,c)),0,1).astype(np.float32)
np.savez_compressed('M/tif.npz',**{f'{h:02d}':(v*255+.5).clip(0,255).astype(np.uint8) for h,v in O.items()})
f=lambda a,h:cv2.putText(cv2.resize(((b*(1-a[...,None])+Wb*1.04*a[...,None])[:,:,::-1]*255).clip(0,255).astype(np.uint8),(640,480),interpolation=cv2.INTER_AREA),nom(h),(5,18),0,.5,(0,0,255),1)
q=[f(O[h],h) for h in HS];cv2.imwrite('M/htif.jpg',np.vstack([np.hstack(q[i:i+3]) for i in(0,3,6)]),[1,86])
