# El tifón Kong-rey, cada tres horas (107–147° E, 4–34° N, 30 puntos por grado): imagen térmica y, debajo, las nubes bajas de VIIRS
from junta import *
Z=(107,147,4,34);WT,HT=1200,900;LT_,AT_=malla(WT,HT,*Z);b=toma(S,LT_,AT_,-180,180,-90,90,True);y=Y(b);ma=(y<.10)&(b[...,2]>=b[...,0]*.9)
# VIIRS a 16 puntos por grado
m=cv2.imread('/home/claude/tmp/ear/mapa.png');x0,x1=int((100+180)*16),int((154+180)*16);y0,y1=int((90-40)*16),int((90+2)*16);m=m[y0:y1,x0:x1,::-1].astype(np.float32)/255;Lm,Am=malla(m.shape[1],m.shape[0],100,154,-2,40);bmm=toma(S,Lm,Am,-180,180,-90,90,True);ym=Y(bmm);mm_=(ym<.10)&(bmm[...,2]>=bmm[...,0]*.9);X=Xd(bmm,ym,0*ym,0*ym+40);Mv=ajusta(m,X,ym,mm_,ym>-1,(20,25));g=fondo(Mv,X,mm_,m);v=np.array([.97]*3,np.float32)-g;q=np.clip(((m-g)*v).sum(2)/(v*v).sum(2),0,1);p=local(q,mm_,14,68);q=np.where(mm_,np.clip(q-np.clip(p,0,.35)*(1-q**2),0,1),q);u=np.where(mm_,.05,.09);q=np.clip((q-u)/(1-u),0,1).astype(np.float32);al=toma(alta,Lm,Am,-180,180,-90,90,True);B_=np.clip((q-.85*al)/(1.02-.85*al),0,1);B_=(np.minimum(B_,.86)*np.clip(1.15-1.1*al,0,1)).astype(np.float32)
def baj_t(h):
    tv=13.5-LT_/15;dt=(h-tv+12)%24-12;R=0;S0=0
    for o in(0,1):
        d=dt if o==0 else dt-24*np.sign(dt);w=np.clip((12.5-abs(d)),0,1);
        if w.max()<=0:continue
        lo,la=LT_.copy(),AT_.copy()
        for _ in range(5):
            xx=np.mod(lo,360).astype(np.float32);yy=(90-la).astype(np.float32);uu=cv2.remap(U1,xx,yy,cv2.INTER_LINEAR);vv=cv2.remap(V1,xx,yy,cv2.INTER_LINEAR);k=.032335*d/5;la=la-vv*k;lo=lo-uu*k/np.cos(la*G)
        qq=toma(B_,lo.astype(np.float32),la.astype(np.float32),100,154,-2,40);qq=qq*np.where(ma,1-.25*abs(d)/12,np.exp(-(d/6.5)**2)*.85+.15);R=R+qq*w;S0=S0+w
    return R/np.maximum(S0,1e-3)
O={}
# misma base despejada que en el mapa del mundo, para que no haya salto de un nivel a otro
for h in HS:
    g=rd(f'tif-{h:02d}.jpg').mean(2);gb=cv2.resize(cv2.GaussianBlur(g,(0,0),1.),(172,129),interpolation=cv2.INTER_AREA);w=rd(f'irm-{h:02d}.jpg').mean(2);Hh,Wh=w.shape;L,A_=malla(Wh,Hh,-180,180,-75,75);bb=toma(S,L,A_,-180,180,-90,90,True,cv2.INTER_AREA);yy=Y(bb);mw=(yy<.10)&(bb[...,2]>=bb[...,0]*.9);ba=np.zeros_like(w)
    for z in(mw,~mw):ba=np.where(z,local(w,z&(abs(A_)<58),12,26),ba)
    ba=toma(ba,LT_,AT_,-180,180,-75,75);d=np.clip(cv2.GaussianBlur(g,(0,0),.6)-ba-.012,0,1);qi=opacaIR(d);O[h]=np.clip(1-(1-qi)*(1-baj_t(h)),0,1).astype(np.float32)
np.savez_compressed('M/tif.npz',**{f'{h:02d}':(v*255+.5).clip(0,255).astype(np.uint8) for h,v in O.items()})
f=lambda a:cv2.resize(((b*(1-a[...,None])+Wb*1.04*a[...,None])[:,:,::-1]*255).clip(0,255).astype(np.uint8),(640,480),interpolation=cv2.INTER_AREA)
wm=toma(np.load('M/m12.npy').astype(np.float32),LT_,AT_,-180,180,-90,90,True)
from flujo import flujo,inter
P={h:cv2.resize(O[h],(400,300),interpolation=cv2.INTER_AREA) for h in HS}
for sg in(4.,7.,12.):
    F,er=flujo(P[6],P[12],False,sg=sg);print('tifón 6-12',sg,round(float(np.sqrt(((inter(P[6],P[12],F,.5,False)-P[9])**2).mean())),4),'fundido',round(float(np.sqrt(((.5*(P[6]+P[12])-P[9])**2).mean())),4))
F,er=flujo(P[9],P[12],False,sg=6.);F3=np.dstack([cv2.resize(F[...,i],(WT,HT),interpolation=cv2.INTER_CUBIC)*3 for i in(0,1)])
cv2.imwrite('M/z.jpg',np.vstack([np.hstack([f(O[9]),f(inter(O[9],O[12],F3,.33,False)),f(inter(O[9],O[12],F3,.67,False))]),np.hstack([f(O[12]),f(wm),f(O[24])])]),[1,88])
