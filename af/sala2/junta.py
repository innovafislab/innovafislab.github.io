# junta.py k salida.js [calidad] : los seis trozos (trozos.sh), en una sola vuelta de 6480x1224, fundiendo los 2 grados que se pisan; de luz a imagen (webp) y al archivo que lleva la página, common/fis_fondo2.js. Los tableros de las mesas se oscurecen aquí, a juego con la mesa del montaje. NI: cuánto se avivan los bordes, que es un pelín menos de desenfoque (lo pidió el profesor el 27 dic 2026)
import sys;ARG=sys.argv[1:];sys.argv=['','','']
import ver,numpy as np,cv2,base64,os,re
D=os.environ.get('D') or '/home/claude/w/fo3';PX=18;W=360*PX;r=2*PX;NI=float(os.environ.get('NI','.55'))
def une(q):
    S={a:ver.lee(D+'/%s%d.exr'%(q,a)) for a in(-180,-120,-60,0,60,120)};H=next(iter(S.values())).shape[0];A=np.zeros((H,W,3));B=np.zeros((1,W,1))
    for a,i in S.items():
        n=i.shape[1];w=np.minimum(1,np.minimum((np.arange(n)+.5)/r,(n-np.arange(n)-.5)/r))[None,:,None];x=(np.arange(n)+(a-1+180)*PX)%W;np.add.at(A,(slice(None),x),i*w);np.add.at(B,(slice(None),x),w)
    return A/B
k,sal=float(ARG[0]),ARG[1];cal=int(ARG[2]) if len(ARG)>2 else 76
P=np.maximum(une('t'),0)*k;M=np.clip(une('m')[...,:1],0,1);print('imagen',P.shape,'media',P.mean((0,1)),'tableros %.3f'%M.mean());s=np.clip(P/1.6,0,1);s=np.where(s<=.0031308,s*12.92,1.055*np.power(np.maximum(s,1e-9),1/2.4)-.055)
s=s*(1+(np.array([208,225,240])/255-1)*M)
w=np.concatenate([s[:,-24:],s,s[:,:24]],1).astype(np.float32);s=np.clip(w+NI*(w-cv2.GaussianBlur(w,(0,0),1.3,borderType=cv2.BORDER_REPLICATE)),0,1)[:,24:-24]
n=np.random.default_rng(1).uniform(-.5,.5,s.shape[:2])[...,None]*.6;u=np.clip(np.round(s*255+n),0,255).astype(np.uint8)[...,::-1];cv2.imwrite('/tmp/fondo2.png',u);b=cv2.imencode('.webp',u,[cv2.IMWRITE_WEBP_QUALITY,cal])[1].tobytes()
t=open(sal,encoding='utf8').read();t,c=re.subn(r'(base64,)[A-Za-z0-9+/=]+',lambda m:m.group(1)+base64.b64encode(b).decode(),t);assert c==1;open(sal,'w',encoding='utf8').write(t);print(len(b),'bytes')
