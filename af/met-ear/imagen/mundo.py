# Nubes de todo el planeta cada tres horas (2880 × 1440, 8 puntos por grado): dentro del disco de Meteosat, el GeoColour; fuera, la imagen térmica del anillo de geoestacionarios (nubes altas y medias) y, debajo, las nubes bajas del mosaico VIIRS de ese día, que el viento a 850 hPa arrastra
from est import *
import os
os.makedirs('N',exist_ok=True)
Wb=np.array([.88,.89,.885],np.float32);W2,H2=2880,1440;LOw,LAw=malla(W2,H2,-180,180,-90,90);bw=toma(S,LOw,LAw,-180,180,-90,90,True,cv2.INTER_AREA);yw=Y(bw);maw=(yw<.10)&(bw[...,2]>=bw[...,0]*.9);tw=th(LOw,LAw)
Xd=lambda b,yb,t,e:np.stack([np.ones_like(yb),b[...,0],b[...,1],b[...,2],1/np.cos(np.minimum(t,72)*G)-1,yb*yb,np.clip(20-e,0,20)/20],-1).astype(np.float32)
def ajusta(c,X,yb,mar,k0,u=(22,30)):
    y=Y(c);R=[]
    for sea,zona in((1,mar),(0,~mar)):
        k=zona&k0
        if k.sum()<4000:R.append(None);continue
        cl=y-(.03+.05*X[...,4]) if sea else y-yb*1.05;q=k&(cl<np.percentile(cl[k],u[0] if sea else u[1]))
        for it in range(5):
            A=X[q][::3];B=c[q][::3];M=np.linalg.lstsq(A.T@A+1e-3*np.eye(7),A.T@B,rcond=None)[0].astype(np.float32);r=Y(c-X@M);q=k&((r<.018)&(r>-.05) if sea else (r<.03)&(r>-.07))
        R.append(M)
    return R
def fondo(MM,X,mar,c):
    g=np.zeros_like(c)
    for M,z in zip(MM,(mar,~mar)):
        if M is not None:g[z]=(X@M)[z]
    return np.clip(g,.01,.70)
def reflejo(h,LO,LA):   # ángulo entre la mirada de Meteosat y el reflejo del sol en el mar en calma
    dec=-13.4*G;sl=(-15*(h-12)-4.05)*G;s=np.array([np.cos(dec)*np.cos(sl),np.cos(dec)*np.sin(sl),np.sin(dec)]);n=np.stack([np.cos(LA*G)*np.cos(LO*G),np.cos(LA*G)*np.sin(LO*G),np.sin(LA*G)],-1);sat=np.array([6.6107,0,0])-n;sat/=np.linalg.norm(sat,axis=2,keepdims=True);r=2*(n@s)[...,None]*n-s;return np.arccos(np.clip((r*sat).sum(2),-1,1))/G
def costa(A,mar):   # en la orilla, un punto puede ser mitad tierra y mitad mar: ahí no vale una línea clara que no siga a los lados
    H=A.shape[1];k=5 if H<2000 and H!=1472 else 5;e=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5));m=mar.astype(np.uint8);b=cv2.GaussianBlur((cv2.dilate(m,e)-cv2.erode(m,e)).astype(np.float32),(0,0),.7).clip(0,1);md=cv2.medianBlur((A*255+.5).clip(0,255).astype(np.uint8),9).astype(np.float32)/255;return (A*(1-b)+np.minimum(A,md)*b).astype(np.float32)
# de la imagen térmica: cuanto más fría la cima, más alta y más blanca la nube
opacaIR=lambda d:.80*(1-np.exp(-d/.15))+.21*ss(d,.25,.62)
LUZ={}   # ciudades: lo único dorado de la noche (más rojo que azul); vale cualquier hora en que no las tape una nube
def busca_luces(Cs,Es):
    sh=next(iter(Cs.values())).shape[:2];P=np.zeros(sh,np.float32)
    for h in Cs:
        d=np.where(Es[h]<-9,Cs[h][...,0]-Cs[h][...,2],0)*(Y(Cs[h])>.09);P=np.maximum(P,d)
    k=3 if sh[1]<1300 else 5;L=(P>.022).astype(np.uint8);n=np.zeros(sh,np.int16);v=np.zeros(sh,np.int16);kk=(7 if k==3 else 13)
    for h in Cs:   # pueblos pequeños: el mismo punto, algo más dorado y más brillante que alrededor, en casi todas las horas
        z=Es[h]<-9;c=Cs[h];d=c[...,0]-c[...,2]+.25;y=Y(c);md=lambda a:cv2.medianBlur((a*255).clip(0,255).astype(np.uint8),kk).astype(np.float32)/255;n+=(z&(d-md(d)>.010)&(y-md(y)>.012));v+=z
    L|=((n>=2)&(n>=.4*v)).astype(np.uint8);L=cv2.morphologyEx(L,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)));L=cv2.dilate(L,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(k,k)));LUZ[sh]=L;return L
def quita_luces(c,y):   # se tapan con lo que las rodea
    lu=LUZ[y.shape];yy=y.copy();z=lu==0
    fal=~z
    for r in(5,9,17,33,65):
        s=cv2.blur(np.where(z,y,0),(r,r));n=cv2.blur(z.astype(np.float32),(r,r));m=fal&(n>.10);yy=np.where(m,s/np.maximum(n,.05),yy);fal=fal&~m
    s=cv2.GaussianBlur(yy.astype(np.float32),(0,0),1.4);yy=np.where(z,yy,s)
    return yy.astype(np.float32),z
def opaca(c,LO,LA,h,bm,yb,mar,MM,gran=26,cam=None):
    """opacidad de las nubes en una imagen GeoColour; cam: campos ya calculados (velo, base de noche)"""
    e=sol(h,LO,LA);t=th(LO,LA);y=Y(c);X=Xd(bm,yb,t,e);g=fondo(MM,X,mar,c);v=Wb-g;ad=np.clip(((c-g)*v).sum(2)/(v*v).sum(2),0,1.06)
    # reflejo del sol en el mar y bruma del borde: lo que hay de más en toda una zona
    w=np.maximum(ss(reflejo(h,LO,LA),36,12),ss(t,46,60))*mar*ss(e,1,8)
    if cam is None:p=local(ad,mar&(e>2),12,gran) if (w>.05).sum()>3000 else np.zeros_like(y)
    else:p=cam[0]
    ad=ad-w*np.clip(p-.03,0,.6)*(1-np.clip(ad,0,1)**2)
    yy,z=quita_luces(c,y);b=np.clip((c[...,2]-c[...,0])/(yy+.02),0,2);az=cv2.GaussianBlur(ss(b,.22,.5),(0,0),.8);
    if cam is None:pn=np.clip(local(yy,~mar&(e<-4)&z,14,gran),.04,.17) if ((e<-6)&~mar).sum()>3000 else np.full_like(y,.10)
    else:pn=cam[1]
    gt=np.where(mar,.018,pn-.006)
    n=np.clip(yy-gt,0,1);desierto=ss(yb,.20,.32)*(~mar);an=(1-az)*(1-np.exp(-6.5*n))+az*(1-np.exp(-5*n))*(1-.95*desierto);an=an*.93
    d=ss(e,1,9);A=ad*d+an*(1-d);u=np.where(mar,.04,.085);A=costa(np.clip((A-u)/(1-u),0,1).astype(np.float32),mar)
    return A,(p.astype(np.float32),pn.astype(np.float32))
G9=lambda v,s:cv2.GaussianBlur(v.astype(np.float32),(0,0),s)
def banda(e,t):   # dónde no vale la imagen por estar amaneciendo o anocheciendo
    return np.maximum(ss(e,-12,-7)*ss(e,13,8),ss(e,-12,-7)*ss(e,32,18)*ss(t,30,46)).astype(np.float32)
def arregla(L,Cs,yb,mar,sg,alc):
    """L: {hora: (opacidad, altura del sol, theta)}; en la banda, el detalle sale de su imagen, y el nivel y el contraste, de las horas vecinas en que allí era de día o de noche del todo"""
    B={h:banda(e,t) for h,(a,e,t) in L.items()};mm={h:G9(a,sg) for h,(a,_,_) in L.items()};m2={h:G9(a*a,sg) for h,(a,_,_) in L.items()};R={}
    for h,(a,e,t) in L.items():
        w=B[h]
        if w.max()<=0:R[h]=a;continue
        y,z=quita_luces(Cs[h],Y(Cs[h]));y=np.clip(y-np.where(mar,.0,.4*yb),0,1);m=G9(y,sg);s=np.sqrt(np.maximum(G9(y*y,sg)-m*m,1e-6))+.004;S0=1e-4;M=0;Q=0
        for k in L:
            if k!=h and abs(k-h)<=alc:q=(1.001-B[k])**2*np.exp(-abs(k-h)/(alc*.45));S0=S0+q;M=M+q*mm[k];Q=Q+q*m2[k]
        M=M/S0;Q=Q/S0;an=np.clip(M+np.clip((y-m)/s,-3,3)*np.sqrt(np.maximum(Q-M*M,1e-6))*.95,0,1);R[h]=(a*(1-w)+an*w).astype(np.float32)
    return R
if __name__=='__main__':
    Xc={h:Xd(bm,yb,t,E[h]) for h in HS};MM={h:ajusta(C[h],Xc[h],yb,mar,(E[h]>12)&(t<58)) for h in HS};MM={h:[next(MM[k][z] for k in sorted(HS,key=lambda k:abs(k-h)) if MM[k][z] is not None) for z in(0,1)] for h in HS};import pickle;pickle.dump(MM,open('N/MM.pkl','wb'))
    # la térmica, en gris sobre la base despejada
    IR={};
    for h in HS:
        g=rd(f'irm-{h:02d}.jpg').mean(2);Hh,Wh=g.shape;L,A_=malla(Wh,Hh,-180,180,-75,75);b=toma(S,L,A_,-180,180,-90,90,True,cv2.INTER_AREA);y=Y(b);ma=(y<.10)&(b[...,2]>=b[...,0]*.9)
        no=((g>.985)|(g<.05)).astype(np.uint8);no=cv2.morphologyEx(no,cv2.MORPH_OPEN,np.ones((3,3)));no[abs(A_)<58]=0
        if h in(3,6,15,18):no|=((g>.80)&(abs(A_)>58)).astype(np.uint8)
        no=cv2.dilate(no,np.ones((11,11)));ok=no==0;ba=np.zeros_like(g)
        for z in(ma,~ma):ba=np.where(z,local(np.where(ok,g,0),ok&z,12,26),ba)
        d=np.clip(cv2.GaussianBlur(g,(0,0),.5)-ba-.012,0,1);q=opacaIR(d);IR[h]=(toma(q.astype(np.float32),LOw,LAw,-180,180,-75,75,True,cv2.INTER_CUBIC).clip(0,1),toma(cv2.GaussianBlur(ok.astype(np.float32),(0,0),2.5),LOw,LAw,-180,180,-75,75,True)*ss(75-abs(LAw),1.5,6))
    np.savez('N/ir.npz',**{f'{k}{h}':v.astype(np.float16) for h in HS for k,v in zip('qo',IR[h])})
    # nubes del mosaico VIIRS
    m=cv2.resize(cv2.imread('/home/claude/tmp/ear/mapa.png'),(W2,H2),interpolation=cv2.INTER_AREA)[:,:,::-1].astype(np.float32)/255;z0=np.zeros_like(yw);X=Xd(bw,yw,z0,z0+40);Mv=ajusta(m,X,yw,maw,abs(LAw)<58,(20,25));g=fondo(Mv,X,maw,m);v=np.array([.97,.97,.97],np.float32)-g;qv=np.clip(((m-g)*v).sum(2)/(v*v).sum(2),0,1);p=local(qv,maw&(abs(LAw)<60),14,34);qv=np.where(maw,np.clip(qv-np.clip(p,0,.35)*(1-qv**2),0,1),qv);u=np.where(maw,.05,.10);qv=costa(np.clip((qv-u)/(1-u),0,1).astype(np.float32),maw);np.save('N/viirs.npy',qv.astype(np.float16));print('VIIRS',round(float(qv.mean()),3))
    cv2.imwrite('N/viirs.jpg',cv2.resize((qv*255).astype(np.uint8),(1440,720),interpolation=cv2.INTER_AREA),[1,85]);cv2.imwrite('N/ir12.jpg',cv2.resize((IR[12][0]*255).astype(np.uint8),(1440,720),interpolation=cv2.INTER_AREA),[1,85])
    D={};print('luces',round(float(busca_luces(C,E).mean()),4))
    for h in HS:
        A,cm=opaca(C[h],LO,LA,h%24,bm,yb,mar,MM[h]);D[h]=(A,0);np.savez(f'N/disco-{h:02d}.npz',A=A.astype(np.float16),p=cm[0].astype(np.float16),pn=cm[1].astype(np.float16));print(h,round(float(A.mean()),3),end=' ',flush=True)
    ims=[]
    for h in HS:
        A,_=D[h];o=bm*(1-A[...,None])+Wb*1.04*A[...,None];ims.append(cv2.resize(np.dstack([o[:,:,::-1]*255]).clip(0,255).astype(np.uint8),(640,522),interpolation=cv2.INTER_AREA))
    cv2.imwrite('N/hoja.jpg',np.vstack([np.hstack(ims[i:i+3]) for i in(0,3,6)]),[1,86])
