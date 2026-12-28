#!/usr/bin/env python3
"""Luz de la prueba de realismo de Ondas sonoras: el panorama del laboratorio (common/fis_env.js), con los ventanales hacia delante y más luz en las otras paredes: clara por los cuatro lados. Uso, desde esta carpeta: python3 luz_ond.py env.js z0=0 nb=3 wo=.4 win=1.1 amb=1.9 tec=.9 lam=1.4 tot=.87. Con los ventanales al fondo (z0=-3.2 nb=2) todo lo que miraba hacia quien mira quedaba en sombra, y al profesor le pareció oscura"""
import sys,re,json,base64,numpy as np,cv2
from pathlib import Path
A_=dict(win=1.0,amb=1.0,tec=1.0,z0=-2.6,esc=1,lam=1.0,q=88,nb=0,wo=1.0,tot=1.0);A_.update({k:float(v) for k,v in (a.split('=') for a in sys.argv[2:])})
s=(Path(__file__).resolve().parent.parent/'common'/'fis_env.js').read_text();E=json.loads(re.search(r'const ENVD=(\{.*?\});',s,re.S)[1])
b=np.frombuffer(base64.b64decode(E['img'].split(',')[1]),np.uint8);im=cv2.imdecode(b,1)[:,:,::-1].astype(np.float32)/255;N=np.expm1(im*np.log1p(E['K']*E['M']))/E['K'];h,w=N.shape[:2];lw=np.array([.2126,.7152,.0722],np.float32)
esc=int(A_['esc'])
if esc>1:N=cv2.resize(N,(w*esc,h*esc),interpolation=cv2.INTER_CUBIC).clip(.01);h,w=N.shape[:2]
vv=(np.arange(h)+.5)/h;uu=(np.arange(w)+.5)/w;az=(uu-.5)*360;el=90-vv*180;th=np.pi*vv;t_=2*np.pi*(uu-.5)
D=np.stack(np.broadcast_arrays(np.sin(th)[:,None]*np.sin(t_)[None],np.cos(th)[:,None],np.sin(th)[:,None]*np.cos(t_)[None]),-1).astype(np.float32)
# sin ventanales: la sala se repite cada 120 grados, así que ese trozo se toma de otro lado
r=np.roll(N,-w//3,1);z=((az>-165)&(az<-20))[None,:]&((el>-3)&(el<32))[:,None];m=cv2.GaussianBlur(z.astype(np.float32),(0,0),1.2*esc)[...,None];N=N*(1-m)+r*m
# los ventanales de la izquierda, a dos metros y pico; z0: dónde empieza el primero
z0=A_['z0'];LW=dict(x=-2.3,z=[(z0+i*1.75,z0+i*1.75+1.45) for i in range(4)],y=(.28,1.72),L=np.array([11.,11.8,12.8])*A_['win']);c0=np.array([0,.35,0],np.float32);S=6 if esc==1 else 3;hs,ws=h*S,w*S
vs=(np.arange(hs)+.5)/hs;us=(np.arange(ws)+.5)/ws;ths=np.pi*vs;ts=2*np.pi*(us-.5);dx=(np.sin(ths)[:,None]*np.sin(ts)[None]).astype(np.float32);dy=(np.cos(ths)[:,None]*np.ones((1,ws))).astype(np.float32);dz=(np.sin(ths)[:,None]*np.cos(ts)[None]).astype(np.float32)
tt=np.where(dx<-1e-3,(LW['x']-c0[0])/np.minimum(dx,-1e-3),1e3);Py=c0[1]+dy*tt;Pz=c0[2]+dz*tt;col=np.zeros((hs,ws,3),np.float32);al=np.zeros((hs,ws),np.float32)
for iv,(a,b_) in enumerate(LW['z']):
    Lv=LW['L']*(1. if A_['nb']==0 or iv<A_['nb'] else A_['wo'])
    ma=.06;zm=(a+b_)/2;fu=(Pz>a)&(Pz<b_)&(Py>LW['y'][0])&(Py<LW['y'][1])&(dx<-1e-3);vi=fu&(Pz>a+ma)&(Pz<b_-ma)&(Py>LW['y'][0]+ma)&(Py<LW['y'][1]-ma)&(np.abs(Pz-zm)>ma*.6);al=np.maximum(al,fu.astype(np.float32));k=np.clip((Py-.55)/.35,0,1)[...,None]
    ar=np.array([.9,1.25,.75],np.float32)*(1.+.5*np.sin(Pz*9)*np.sin(Py*13+2))[...,None];col=np.where(vi[...,None],ar*(1-k)+Lv.astype(np.float32)*k,np.where(fu[...,None],np.array([.05,.052,.055],np.float32),col))
col=cv2.resize(col*al[...,None],(w,h),interpolation=cv2.INTER_AREA);al=cv2.resize(al,(w,h),interpolation=cv2.INTER_AREA)[...,None];N=N*(1-al)+col
# techo: placas de 60 cm y luminarias; la más cercana, algo detrás y a la izquierda
hc=1.50;dy_=D[...,1];d_=hc/np.maximum(dy_,.05);px=D[...,0]*d_;pz=D[...,2]*d_;li=(np.abs((px/.6)%1-.5)>.478)|(np.abs((pz/.6)%1-.5)>.478);te=np.array([.60,.595,.565],np.float32)*(1-.15*li)[...,None]*(1+.10*np.clip(-px/3,-1,1))[...,None]*A_['tec']
X0,Z0=-.8,-1.0;la=(np.abs(((px-X0)/2.4+.5)%1-.5)*2.4<.30)&(np.abs(((pz-Z0)/3.0+.5)%1-.5)*3.0<.30);te=np.where(la[...,None],np.array([8.4,8.,7.2],np.float32)*1.35*A_['lam'],te)
m=np.clip((el-19)/5,0,1)[:,None,None];m=m*m*(3-2*m)*(1-al);N=N*(1-m)+te.astype(np.float32)*m
# lo que no es ventana ni luminaria, más o menos apagado
L=N@lw;q=np.clip((L-1.4)/1.4,0,1)[...,None];N=N*(q+(1-q)*A_['amb']);N=np.maximum(N*A_['tot'],.012).astype(np.float32)
dO=(np.sin(th)[:,None]*(np.pi/h)*(2*np.pi/w)*np.ones((1,w))).reshape(-1);DD=D.reshape(-1,3);A=N.reshape(-1,3);LY=A@lw
Ei=lambda n:(A*(np.maximum(DD@np.array(n,np.float32),0)*dO)[:,None]).sum(0)
print({k:Ei(v).round(2).tolist() for k,v in dict(arriba=(0,1,0),izq=(-1,0,0),der=(1,0,0),frente=(0,0,1),detras=(0,0,-1)).items()})
def setd(NA,NK,seed=3):
    tau=2.6;hi=np.where((LY>tau)[:,None],A*(1-tau/np.maximum(LY,1e-6))[:,None],0.);lo=A-hi;up=DD[:,1]>-.02;out=[];i=np.arange(NA);yy=1-2*(i+.5)/NA;rr=np.sqrt(1-yy*yy);f_=i*2.399963;P=np.stack([rr*np.cos(f_),yy,rr*np.sin(f_)],-1);n=np.concatenate([np.argmax(DD[j:j+65536]@P.T,1) for j in range(0,len(DD),65536)])
    for k in range(NA):
        m=(n==k);om=dO[m].sum()
        if P[k,1]<0:continue
        out.append((P[k],(lo[m]*dO[m][:,None]).sum(0),om/np.pi,1.05*np.sqrt(4/NA),0))
    w_=(hi@lw)*dO*up;q=np.where(w_>0)[0];rng=np.random.default_rng(seed);C=DD[rng.choice(q,NK,replace=False,p=w_[q]/w_[q].sum())]
    for it in range(40):
        z=np.argmax(DD[q]@C.T,1);C2=np.array([(DD[q][z==k]*w_[q][z==k][:,None]).sum(0) if (z==k).any() else DD[rng.choice(q,p=w_[q]/w_[q].sum())] for k in range(NK)]);C=C2/np.linalg.norm(C2,axis=1)[:,None]
    z=np.argmax(DD[q]@C.T,1)
    for k in range(NK):
        m=q[z==k]
        if len(m)==0:continue
        c=(hi[m]*dO[m][:,None]).sum(0);sp=np.sqrt(max(1e-5,((1-DD[m]@C[k])*2*w_[m]).sum()/w_[m].sum()));out.append((C[k],c,0.,1.5*sp+.03,1))
    return out
# el motor multiplica por estos números las dos clases de luz: aquí se descuenta, para que la luz sea la del panorama
PES={1:np.array([2.20,2.10,1.93]),0:np.array([.70,.70,.70])};R={}
for nm,(na,nk) in {'g':(104,46),'m':(84,32)}.items():
    o=setd(na,nk);R[nm]=[[round(float(x),4) for x in(*d,*(c/PES[k]),om,tn)]+[k] for d,c,om,tn,k in o]
K=40.;MX=float(N.max());v=np.log1p(N*K)/np.log1p(MX*K);ok,e=cv2.imencode('.webp',(np.clip(v,0,1)*255+.5).astype(np.uint8)[:,:,::-1],[cv2.IMWRITE_WEBP_QUALITY,int(A_['q'])]);print('panorama',(w,h),'webp',len(e),'máx',round(MX,1))
Path(sys.argv[1]).write_text('/* ================= la luz de esta práctica ================= */\n// Como la de fis_env.js, pero más pareja: los ventanales, a la izquierda y hacia quien mira, y más luz en las otras tres paredes, para que ninguna cara quede en sombra al dar la vuelta al montaje. La calcula luz_ond.py\nconst ENVD='+json.dumps({'K':K,'M':MX,'g':R['g'],'m':R['m'],'img':'data:image/webp;base64,'+base64.b64encode(e.tobytes()).decode()},separators=(',',':'))+';\n')
p=np.clip(N/(1+N*.35),0,1)**(1/2.2);cv2.imwrite('/tmp/pano.png',cv2.resize((p*255).astype(np.uint8)[:,:,::-1],(1024,512)))
