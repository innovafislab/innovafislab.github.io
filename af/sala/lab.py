# El laboratorio de Física, para las siete prácticas del bloque: (1) FONDO, lo que se ve detrás, desenfocado; (2) ENVD, el panorama con el que brillan los metales y la lista de direcciones de luz
import numpy as np, cv2, json, base64, sys
from pathlib import Path
srg=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.maximum(c,1e-9)**(1/2.4)-.055)
lw=np.array([.2126,.7152,.0722],np.float32)
b=np.load('placa.npy').astype(np.float32);H,W0=b.shape[:2];f=(W0/2)/np.tan(np.radians(33.5));cx=W0/2-.5
# ---------- la foto, con más luz y con la que de verdad entra por las ventanas (en la foto salen quemadas) ----------
X=np.arange(W0);Y=np.arange(H)
V1=dict(x0=158,x1=398,y0=318,y1=420) # ventana que da a la calle
q=b.min(-1);hot=np.clip((q-.88)/.10,0,1)[...,None]
b=b*1.45
b+=hot*np.where(Y[:,None,None]<430,4.5,.25)
# las otras dos ventanas del fondo, de día y con la persiana a medias, como la primera: en la foto dan a una sala oscura y enseñan reflejos
YY,XX=np.mgrid[:H,:W0].astype(np.float32);rn=np.random.default_rng(4)
for n,(x0,x1) in enumerate(((560,692),(706,838),(916,1036),(1040,1160))):
    x0+=9;x1-=9;y0=331;y1=431;m=((XX>x0)&(XX<x1)&(YY>y0)&(YY<y1)).astype(np.float32);p0=y0+(y1-y0)*(.34,.42,.30,.38)[n];pe=np.clip((p0-YY)/3+.5,0,1)[...,None]
    la=.92+.08*np.sin((YY-y0)*1.35)[...,None];hoja=.75+.35*np.sin(XX*.09+n*2.1+np.sin(YY*.07)*1.6)[...,None]*np.clip((YY-y1+58)/40,0,1)[...,None]
    luz=pe*la*np.array([.98,.98,.95],np.float32)+(1-pe)*(hoja*np.array([1.75,1.95,1.80],np.float32));m=cv2.GaussianBlur(m,(0,0),1.2)[...,None];b=b*(1-m)+luz*m
XR=1118                              # hasta aquí: hasta media hoja de la última ventana; en el espejo queda una ventana de tres hojas
XL=182                               # y desde el centro del primer poste de tomas: en el espejo queda un poste entero
d=b[684:,208:234][:,::-1].copy();b[684:,182:208]=d;b[676:,150:182]=b[676:,182:183]
a0=np.degrees(np.arctan((XL-cx)/f));a1=np.degrees(np.arctan((XR-cx)/f));esc=60/(a1-a0) # se estira por igual a lo ancho y a lo alto
def tesela(PX,EL0,EL1,R,seed=1):
    w=int(60*PX);h=int((EL1-EL0)*PX);u=(np.arange(w)+.5)/w;az=np.radians(a0+u*(a1-a0));el=EL1-(np.arange(h)+.5)/PX
    A,E=np.meshgrid(az,np.radians(el/esc));Xp=f*np.tan(A)+cx;D=f/np.cos(A);Yp=(H/2-10)-D*np.tan(E)
    P=np.pad(b,((60,60),(0,0),(0,0)),mode='symmetric').astype(np.float32)
    k=max(1.,f*np.radians(1/PX/esc)*1.0)
    if k>1.3:P=cv2.GaussianBlur(P,(0,0),k*.45)
    t=cv2.remap(P,Xp.astype(np.float32),(Yp+60).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    # techo de placas con sus luminarias, desde donde acaba la foto
    hc=1.55;Er=np.radians(el)[:,None]*np.ones((1,w));Ew=np.maximum(np.radians(6),Er);Az=np.radians(-30+60*u)[None,:];d=hc/np.tan(Ew);px=d*np.sin(Az);pz=d*np.cos(Az)
    li=(np.abs((px/.6)%1-.5)>.480)|(np.abs((pz/.6)%1-.5)>.480);ct=np.array([.74,.735,.70],np.float32)
    te=np.ones_like(t)*ct*(1-.15*li)[...,None];i=np.floor(px/.6+.5);j=np.floor(pz/.6);la=(np.mod(i,4)==0)&(np.mod(j,4)==1);te=np.where(la[...,None],np.array([4.6,4.6,4.4],np.float32),te)
    m=np.clip((el-17)/4,0,1)[:,None,None];m=m*m*(3-2*m);t=t*(1-m)+te.astype(np.float32)*m
    su=np.array([.46,.435,.395],np.float32);m=np.clip((Yp-(H-26))/70.,0,1)[...,None];m=m*m*(3-2*m);t=t*(1-m)+su*(1.-.22*np.clip((Yp-H)/400.,0,1))[...,None]*m
    if R>0:
        r=R*PX;n=int(np.ceil(r))*2+3;yy,xx=np.mgrid[:n,:n]-(n//2);k=np.clip(r+.5-np.hypot(xx,yy),0,1);k/=k.sum();p=n+4
        t=np.pad(t.astype(np.float32),((p,p),(p,p),(0,0)),mode='symmetric');t=cv2.filter2D(t,-1,k.astype(np.float32),borderType=cv2.BORDER_REFLECT);t=cv2.GaussianBlur(t,(0,0),max(.6,r*.14))[p:-p,p:-p]
    return t.astype(np.float32)
RB=float(sys.argv[1]) if len(sys.argv)>1 else .62 # radio del desenfoque, en grados
F=tesela(20,-34,34,RB);M=1.6
# el resplandor que deja en el objetivo lo muy claro
br=np.pad(np.clip(F-1.,0,4),((160,160),(160,160),(0,0)),mode='symmetric');br=cv2.resize(br,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA);br=cv2.GaussianBlur(br,(0,0),4)*.55+cv2.GaussianBlur(br,(0,0),13)*.45;br=cv2.resize(br,(F.shape[1]+320,F.shape[0]+320),interpolation=cv2.INTER_LINEAR)[160:-160,160:-160];F=F+.10*br
v=(np.clip(srg(np.clip(F/M,0,1)),0,1)*255+np.random.default_rng(1).random(F.shape)).astype(np.uint8)[:,:,::-1];ok,e=cv2.imencode('.webp',v,[cv2.IMWRITE_WEBP_QUALITY,80]);FB=e.tobytes();print('fondo',F.shape,'webp',len(FB),'media',F.mean((0,1)).round(2))
z=np.concatenate([F,F[:,::-1]],1);cv2.imwrite('tesela2.png',cv2.resize((np.clip(srg(np.clip(z*.9,0,1)),0,1)*255+.5).astype(np.uint8)[:,:,::-1],None,fx=.6,fy=.6,interpolation=cv2.INTER_AREA))
# ---------- panorama ----------
h,w=256,512;PP=w/360.;T=tesela(PP*2,-90,90,0.35);T=cv2.resize(T,(int(60*PP),h),interpolation=cv2.INTER_AREA) if False else T
vv=(np.arange(h)+.5)/h;uu=(np.arange(w)+.5)/w;az=(uu-.5)*360 # 0: hacia quien mira (+z)
azb=((180-az)+180)%360-180          # acimut desde el fondo (−z), hacia la derecha (+x)
el=90-vv*180;s=azb/60+.5;n=np.floor(s);fr=s-n;fr=np.where(np.mod(n,2)==1,1-fr,fr)
mx=np.tile((fr*T.shape[1]-.5).astype(np.float32)[None],(h,1));my=np.tile(((90-el)*PP*2-.5).astype(np.float32)[:,None],(1,w));N=cv2.remap(T,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
th=np.pi*vv;t_=2*np.pi*(uu-.5);D=np.stack(np.broadcast_arrays(np.sin(th)[:,None]*np.sin(t_)[None],np.cos(th)[:,None],np.sin(th)[:,None]*np.cos(t_)[None]),-1).astype(np.float32)
# la ventana que manda: una fila de ventanales a la izquierda, a dos metros y pico, desde el fondo hasta por detrás de quien mira
LW=dict(x=-2.3,z=[(-.9,.55),(.85,2.3),(2.6,4.05)],y=(.28,1.72),L=(11.0,11.8,12.8))
c0=np.array([0,.35,0],np.float32);S=6;hs,ws=h*S,w*S
vs=(np.arange(hs)+.5)/hs;us=(np.arange(ws)+.5)/ws;ths=np.pi*vs;ts=2*np.pi*(us-.5)
dx=np.sin(ths)[:,None]*np.sin(ts)[None];dy=np.cos(ths)[:,None]*np.ones((1,ws));dz=np.sin(ths)[:,None]*np.cos(ts)[None]
tt=np.where(dx<-1e-3,(LW['x']-c0[0])/np.minimum(dx,-1e-3),1e3);Py=c0[1]+dy*tt;Pz=c0[2]+dz*tt
col=np.zeros((hs,ws,3),np.float32);al=np.zeros((hs,ws),np.float32)
for z0,z1 in LW['z']:
    ma=.06;zm=(z0+z1)/2;fu=(Pz>z0)&(Pz<z1)&(Py>LW['y'][0])&(Py<LW['y'][1])&(dx<-1e-3);vi=fu&(Pz>z0+ma)&(Pz<z1-ma)&(Py>LW['y'][0]+ma)&(Py<LW['y'][1]-ma)&(np.abs(Pz-zm)>ma*.6)
    al=np.maximum(al,fu.astype(np.float32));k=np.clip((Py-.55)/.35,0,1)[...,None]   # abajo, los árboles; arriba, el cielo
    ar=np.array([.9,1.25,.75],np.float32)*(1.+.5*np.sin(Pz*9)*np.sin(Py*13+2))[...,None];ci=np.array(LW['L'],np.float32)
    col=np.where(vi[...,None],ar*(1-k)+ci*k,np.where(fu[...,None],np.array([.05,.052,.055],np.float32),col))
col=cv2.resize(col*al[...,None],(w,h),interpolation=cv2.INTER_AREA);al=cv2.resize(al,(w,h),interpolation=cv2.INTER_AREA)[...,None]
N=N*(1-al)+col
# el techo, en su sitio: placas de 60 cm y una luminaria cada 2,4 por 3 metros, a 1,5 m por encima del montaje
hc=1.50;dy_=D[...,1];d_=hc/np.maximum(dy_,.05);px=D[...,0]*d_;pz=D[...,2]*d_
li=(np.abs((px/.6)%1-.5)>.478)|(np.abs((pz/.6)%1-.5)>.478);te=np.array([.60,.595,.565],np.float32)*(1-.15*li)[...,None]*(1+.10*np.clip(-px/3,-1,1))[...,None]
la=(np.abs(((px+.8)/2.4+.5)%1-.5)*2.4<.30)&(np.abs(((pz-.5)/3.0+.5)%1-.5)*3.0<.30);te=np.where(la[...,None],np.array([8.4,8.,7.2],np.float32),te);ce=(np.abs(px+.8)<.30)&(np.abs(pz-.5)<.30);te=np.where(ce[...,None],np.array([20.,18.8,16.6],np.float32),te)
m=np.clip((el-19)/5,0,1)[:,None,None];m=m*m*(3-2*m)*(1-al);N=N*(1-m)+te.astype(np.float32)*m
N=np.maximum(N,.012);np.save('env.npy',N)
cv2.imwrite('env.png',cv2.resize((np.clip(srg(np.clip(N*.6/(1+N*.12),0,1)),0,1)*255+.5).astype(np.uint8)[:,:,::-1],(1536,768)))
dO=(np.sin(th)[:,None]*(np.pi/h)*(2*np.pi/w)*np.ones((1,w))).reshape(-1);DD=D.reshape(-1,3);A=N.reshape(-1,3)
def E(nrm,A=A):return (A*(np.maximum(DD@np.array(nrm,np.float32),0)*dO)[:,None]).sum(0)
for nm,nn in dict(arriba=(0,1,0),izq=(-1,0,0),der=(1,0,0),frente=(0,0,1),detras=(0,0,-1)).items():print(nm,E(nn).round(2))

# ---------- direcciones de luz ----------
A=N.reshape(-1,3);LY=A@lw
def setd(NA,NK,seed=3):
    tau=2.6;hi=np.where((LY>tau)[:,None],A*(1-tau/np.maximum(LY,1e-6))[:,None],0.);lo=A-hi;up=DD[:,1]>-.02;out=[]
    i=np.arange(NA);yy=1-2*(i+.5)/NA;rr=np.sqrt(1-yy*yy);f_=i*2.399963;P=np.stack([rr*np.cos(f_),yy,rr*np.sin(f_)],-1);n=np.argmax(DD@P.T,1)
    for k in range(NA):
        m=(n==k);om=dO[m].sum()
        if P[k,1]<0: continue
        out.append((P[k],(lo[m]*dO[m][:,None]).sum(0),om/np.pi,1.05*np.sqrt(4/NA),0))
    w_=(hi@lw)*dO*up;q=np.where(w_>0)[0];rng=np.random.default_rng(seed);C=DD[rng.choice(q,NK,replace=False,p=w_[q]/w_[q].sum())]
    for it in range(40):
        z=np.argmax(DD[q]@C.T,1);C2=np.array([(DD[q][z==k]*w_[q][z==k][:,None]).sum(0) if (z==k).any() else DD[rng.choice(q,p=w_[q]/w_[q].sum())] for k in range(NK)]);C=C2/np.linalg.norm(C2,axis=1)[:,None]
    z=np.argmax(DD[q]@C.T,1)
    for k in range(NK):
        m=q[z==k]
        if len(m)==0: continue
        c=(hi[m]*dO[m][:,None]).sum(0);sp=np.sqrt(max(1e-5,((1-DD[m]@C[k])*2*w_[m]).sum()/w_[m].sum()));out.append((C[k],c,0.,1.5*sp+.03,1))
    return out
PES={1:np.array([2.20,2.10,1.93]),0:np.array([.70,.70,.70])} # el motor multiplica así las dos clases de luz: aquí se descuenta
Rz={}
for nm,(na,nk) in {'g':(104,46),'m':(84,32)}.items():
    o=setd(na,nk);e=lambda v:sum(c*max(0,float(np.dot(d,v))) for d,c,_,_,_ in o).round(2);print(nm,len(o),'arriba',e((0,1,0)),'izq',e((-1,0,0)),'frente',e((0,0,1)),'der',e((1,0,0)),'detras',e((0,0,-1)))
    Rz[nm]=[[round(float(x),4) for x in (*d,*(c/PES[k]),om,tn)]+[k] for d,c,om,tn,k in o]
K=40.;MX=float(N.max());v=np.log1p(N*K)/np.log1p(MX*K);ok,e=cv2.imencode('.webp',(np.clip(v,0,1)*255+.5).astype(np.uint8)[:,:,::-1],[cv2.IMWRITE_WEBP_QUALITY,88]);print('panorama webp',len(e),'max',MX)
js='const ENVD='+json.dumps({'K':K,'M':MX,'g':Rz['g'],'m':Rz['m'],'img':'data:image/webp;base64,'+base64.b64encode(e.tobytes()).decode()},separators=(',',':'))+';'
C=Path(__file__).resolve().parent.parent/'common'
(C/'fis_env.js').write_text('/* ================= el laboratorio de Física: reflejos y luz ================= */\n// Vista esférica del laboratorio de Física de la URJC, hecha con una fotografía suya (de Rubén Capeáns, sin nadie en ella) y una fila de ventanales a la izquierda; la calcula af/sala/lab.py. En lugar de la del motor, que es la de una sala casi vacía: el metal se ve por lo que refleja. img: radiancia en escala logarítmica, log(1+K·L)/log(1+K·M); g y m: direcciones de luz [x, y, z, r, g, b, ángulo sólido/pi, penumbra, principal] para ordenador y móvil\n'+js+'\n',encoding='utf8')
(C/'fis_fondo.js').write_text("/* ================= el laboratorio que se ve detrás (prácticas del Laboratorio de Física) ================= */\n// La misma fotografía, desenfocada: 60° de ancho, que se repiten en espejo para dar la vuelta, y de -34° a 34° de altura. La hace af/sala/lab.py\nconst FONDO='data:image/webp;base64,"+base64.b64encode(FB).decode()+"';\n",encoding='utf8')
