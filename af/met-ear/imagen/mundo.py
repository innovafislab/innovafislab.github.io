# Nubes de todo el planeta cada tres horas (2880 × 1440, 8 puntos por grado): dentro del disco de Meteosat, el GeoColour; fuera, la imagen térmica del anillo de geoestacionarios (nubes altas y medias) y, debajo, las nubes bajas del mosaico VIIRS de ese día, que el viento a 850 hPa arrastra
from est import *
from flujo import flujo,inter
import pickle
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
    dec=DEC*G;sl=(-15*(h-12)-EOT/4)*G;s=np.array([np.cos(dec)*np.cos(sl),np.cos(dec)*np.sin(sl),np.sin(dec)]);n=np.stack([np.cos(LA*G)*np.cos(LO*G),np.cos(LA*G)*np.sin(LO*G),np.sin(LA*G)],-1);sat=np.array([6.6107,0,0])-n;sat/=np.linalg.norm(sat,axis=2,keepdims=True);r=2*(n@s)[...,None]*n-s;return np.arccos(np.clip((r*sat).sum(2),-1,1))/G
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
# Sobre tierra, la opacidad que hace que una nube se vea en la página tan clara como la vería sobre el mar. El dibujo del suelo solo cuenta en las nubes muy tenues: así, bajo una nube espesa no asoman ni los campos ni la costa. Las curvas son las de globo.js
def _n0(a):return 1-(1-a)**1.3
def _cb(a):return .807+.165*ss(a,.55,.98)
def _inv():
    a=np.linspace(0,1,1025);R=np.zeros((65,513),np.float32)
    for i in range(65):l=i/64*.8*(1-_n0(a))+_cb(a)*_n0(a);R[i]=np.interp(np.linspace(0,1,513),np.maximum.accumulate(l),a)
    return R
INV=_inv()
def nublado(c,ad,g,yb,mar,ppg):   # g: el suelo despejado a esa hora; ppg: puntos por grado
    B=lambda a,r:cv2.GaussianBlur(a.astype(np.float32),(0,0),r);gs=B(yb,.22*ppg);t=(~mar).astype(np.float32);yc=Y(c);gg=B(Y(g)*t,.25*ppg)/np.maximum(B(t,.25*ppg),.02)
    m=np.clip((np.where(mar,ad,(yc-.05)/.836)-.04)/.96,0,1);l=(.10*(1-_n0(m))+_cb(m)*_n0(m)).astype(np.float32);a=cv2.remap(INV,l*512,(gs/.8*64).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    q=np.clip((yc-gg)/(.886-gg),0,1);q=ad+(q-ad)*ss(B(q*t,1.6)/np.maximum(B(t,1.6),.05),.12,.30)   # con bastante nube, cuenta el suelo medio de los alrededores
    return np.where(mar,a*.96+.04*(ad>.04),(a*.915+.085)*ss(q,.03,.45)).astype(np.float32)
def opaca(c,LO,LA,h,bm,yb,mar,MM,gran=26,cam=None):
    """opacidad de las nubes en una imagen GeoColour; cam: campos ya calculados (velo, base de noche)"""
    e=sol(h,LO,LA);t=th(LO,LA);y=Y(c);X=Xd(bm,yb,t,e);g=fondo(MM,X,mar,c);v=Wb-g;ad=np.clip(((c-g)*v).sum(2)/(v*v).sum(2),0,1.06)
    # reflejo del sol en el mar y bruma del borde: lo que hay de más en toda una zona
    w=np.maximum(ss(reflejo(h,LO,LA),36,12),ss(t,46,60))*mar*ss(e,1,8)
    if cam is None:p=local(ad,mar&(e>2),12,gran) if (w>.05).sum()>3000 else np.zeros_like(y)
    else:p=cam[0]
    ad=ad-w*np.clip(p-.03,0,.6)*(1-np.clip(ad,0,1)**2);ad=nublado(c,ad,g,yb,mar,abs(1/(LO[0,1]-LO[0,0])))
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
    B={h:banda(e,t) for h,(a,e,t) in L.items()};mm={h:G9(a,sg) for h,(a,_,_) in L.items()};m2={h:G9(a*a,sg) for h,(a,_,_) in L.items()};R={};ys=G9(yb,sg/4)
    for h,(a,e,t) in L.items():
        w=B[h]
        if w.max()<=0:R[h]=a;continue
        y0=Y(Cs[h]);y,z=quita_luces(Cs[h],y0);y=y+(y0-y)*ss(e,-1,4);y=np.clip(y-np.where(mar,.0,.4*ys),0,1);m=G9(y,sg);S0=1e-4;M=0;Q=0
        for k in L:
            if k!=h and abs(k-h)<=alc:q=(1.001-B[k])**2*np.exp(-abs(k-h)/(alc*.45));S0=S0+q;M=M+q*mm[k];Q=Q+q*m2[k]
        M=M/S0;Q=Q/S0;con=np.sqrt(np.maximum(Q-M*M,1e-6))*.95;s=np.sqrt(np.maximum(G9(y*y,sg)-m*m,1e-6))+.004;k=ss(con/s,1.2,4.)
        for r in(.9,1.6):y=y+(G9(y,r)-y)*k   # donde hay que subir mucho el contraste, antes se quita el grano
        s=np.sqrt(np.maximum(G9(y*y,sg)-m*m,1e-6))+.004;an=np.clip(M+np.clip((y-m)/s,-3,3)*con,0,1);R[h]=(a*(1-w)+an*w).astype(np.float32)
    return R
# entre dos imágenes: cada nube, a medio camino
def entre(A0,A1,f,rep=False,an=640):
    H,W=A0.shape;w,h=an,round(an*H/W);r=lambda a:cv2.resize(a,(w,h),interpolation=cv2.INTER_AREA);F,_=flujo(r(A0),r(A1),rep,sg=9.);F=np.dstack([cv2.resize(F[...,i],(W,H),interpolation=cv2.INTER_CUBIC)*(W/w) for i in(0,1)]).astype(np.float32);return np.clip(inter(A0,A1,F,f,rep),0,1).astype(np.float32)
def tapa_huecos(k,F):
    for h,(a,b) in HUECO.get(k,{}).items():F[h]=entre(F[a],F[b],(h-a)/(b-a))
# el eclipse: las nubes altas, de la imagen térmica de esa hora; las bajas, de las dos imágenes limpias
def eclipse(k,F,L,A_,ir):
    if k not in ECLIPSE:return
    a,b,hs=ECLIPSE[k];g=ir(a);u=np.linspace(0,1,41);i=np.clip((g*40).astype(int),0,39);m=F[a];tab=np.array([np.median(m[i==j]) if (i==j).sum()>200 else np.nan for j in range(40)]);ok=~np.isnan(tab);tab=np.interp(np.arange(40),np.arange(40)[ok],tab[ok]);tab=np.maximum.accumulate(cv2.GaussianBlur(tab[None].astype(np.float32),(0,0),1.)[0]);z=tab[:12].min();alta=lambda q:np.interp(q*40-.5,np.arange(40),np.clip((tab-z)/(1-z),0,1)).astype(np.float32);baja={h:np.clip((F[h]-alta(ir(h)))/(1.02-alta(ir(h))),0,1) for h in(a,b)}
    for h in hs:
        q=1-(1-alta(ir(h)))*(1-entre(baja[a],baja[b],(h-a)/(b-a)));o=tapado(h,L,A_);e=sol(h,L,A_);w=cv2.GaussianBlur((ss(o,.02,.12)*ss(e,-9,-4)).astype(np.float32),(0,0),6);F[h]=(F[h]*(1-w)+q*w).astype(np.float32)
if __name__=='__main__':
    os.makedirs('N',exist_ok=True);Xc={h:Xd(bm,yb,t,E[h]) for h in HD};MM={h:ajusta(C[h],Xc[h],yb,mar,(E[h]>12)&(t<58)&(tapado(h,LO,LA)<.01 if ECLIPSE and 15<h<20 else True)) for h in HD};MM={h:[next(MM[k][z] for k in sorted(HD,key=lambda k:abs(k-h)) if MM[k][z] is not None) for z in(0,1)] for h in HD}
    # la térmica, en gris sobre la base despejada. Lo que falta (negro) o está quemado en los bordes, fuera; si falta un trozo en el centro, se saca de las horas vecinas
    G_={h:rd(f'irm-{h:02d}.png').mean(2) for h in HS};Hh,Wh=G_[0].shape;k_=Wh/1552;L,A_=malla(Wh,Hh,-180,180,-75,75);b=toma(S,L,A_,-180,180,-90,90,True,cv2.INTER_AREA);y=Y(b);ma=(y<.10)&(b[...,2]>=b[...,0]*.9);IR={};im=lambda n:np.ones((max(3,round(n*k_))|1,)*2)
    for h in HS:
        g=G_[h];no=((g>.95)&(abs(A_)>55)|(g<.05)&(abs(A_)>55)|(g<.012)).astype(np.uint8);no=cv2.morphologyEx(no,cv2.MORPH_OPEN,im(3));cen=cv2.morphologyEx(no*(abs(A_)<52).astype(np.uint8),cv2.MORPH_OPEN,im(9))
        if cen.sum()>400:
            v=[q for q in(h-3,h+3) if q in G_];cen=cv2.dilate(cen,im(9));r=lambda a:cv2.resize(a,(1440,600),interpolation=cv2.INTER_AREA)
            if len(v)==2:Fq,_=flujo(r(G_[v[0]]),r(G_[v[1]]),True,sg=9.);Fq=np.dstack([cv2.resize(Fq[...,i],(Wh,Hh))*(Wh/1440) for i in(0,1)]).astype(np.float32);x=inter(G_[v[0]],G_[v[1]],Fq,.5,True)
            else:x=G_[v[0]]
            w=np.clip(cv2.GaussianBlur(cen.astype(np.float32),(0,0),2.)*2-1,0,1);g=(g*(1-w)+x*w).astype(np.float32);no[cen>0]=0;print('hueco en la térmica',h,int(cen.sum()))
        no[abs(A_)<52]=0;no=cv2.dilate(no,im(13));ok=no==0;ba=np.zeros_like(g)
        for z in(ma,~ma):ba=np.where(z,local(np.where(ok,g,0),ok&z,12,26*k_),ba)
        d=np.clip(cv2.GaussianBlur(g,(0,0),.5*k_)-ba-.012,0,1);q=opacaIR(d);IR[h]=(toma(q.astype(np.float32),LOw,LAw,-180,180,-75,75,True,cv2.INTER_LINEAR).clip(0,1),toma(cv2.GaussianBlur(ok.astype(np.float32),(0,0),2.5*k_),LOw,LAw,-180,180,-75,75,True)*ss(75-abs(LAw),1.5,6))
    np.savez('N/ir.npz',**{f'{k}{h}':v.astype(np.float16) for h in HS for k,v in zip('qo',IR[h])})
    # nubes del mosaico VIIRS
    m=cv2.resize(cv2.imread('mapa.png'),(W2,H2),interpolation=cv2.INTER_AREA)[:,:,::-1].astype(np.float32)/255;z0=np.zeros_like(yw);X=Xd(bw,yw,z0,z0+40);Mv=ajusta(m,X,yw,maw,abs(LAw)<58,(20,25));g=fondo(Mv,X,maw,m);v=np.array([.97,.97,.97],np.float32)-g;qv=np.clip(((m-g)*v).sum(2)/(v*v).sum(2),0,1);p=local(qv,maw&(abs(LAw)<60),14,34);qv=nublado(m,np.where(maw,np.clip(qv-np.clip(p,0,.35)*(1-qv**2),0,1),qv),g,yw,maw,8.);u=np.where(maw,.05,.10);qv=costa(np.clip((qv-u)/(1-u),0,1).astype(np.float32),maw);np.save('N/viirs.npy',qv.astype(np.float16));print('VIIRS',round(float(qv.mean()),3))
    print('luces',round(float(busca_luces(C,E).mean()),4));A={};P={}
    for h in HD:A[h],P[h]=opaca(C[h],LO,LA,h%24,bm,yb,mar,MM[h]);print(nom(h),round(float(A[h].mean()),3),end=' ',flush=True)
    med=lambda f:lambda a,b:tuple(f(x,y) for x,y in zip(a,b));mm=lambda a,b:[(x+y)/2 for x,y in zip(a,b)]
    for h,(a,b) in HUECO.get('disco',{}).items():P[h]=med(lambda x,y:(x+y)/2)(P[a],P[b]);MM[h]=mm(MM[a],MM[b])
    if ECLIPSE:
        a,b,hs=ECLIPSE['disco']
        for h in hs:P[h]=med(lambda x,y:(x+y)/2)(P[a],P[b]);MM[h]=mm(MM[a],MM[b])
    pickle.dump(MM,open('N/MM.pkl','wb'));np.savez('N/disco.npz',**{f'{k}{nom(h)}':v.astype(np.float16) for h in P for k,v in zip(('p','q'),P[h])},**{f'A{nom(h)}':v.astype(np.float16) for h,v in A.items()})
    ims=[]
    for h in HD:o=bm*(1-A[h][...,None])+Wb*1.04*A[h][...,None];ims.append(cv2.resize(np.dstack([o[:,:,::-1]*255]).clip(0,255).astype(np.uint8),(480,392),interpolation=cv2.INTER_AREA));cv2.putText(ims[-1],nom(h),(6,384),0,.6,(0,255,255),1)
    while len(ims)%4:ims.append(np.zeros_like(ims[0]))
    cv2.imwrite('N/hoja.jpg',np.vstack([np.hstack(ims[i:i+4]) for i in range(0,len(ims),4)]),[1,86])
