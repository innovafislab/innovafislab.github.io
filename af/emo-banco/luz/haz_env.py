#!/usr/bin/env python3
# haz_env.py: de sala.npy (radiancia esférica de la sala) a ../../common/emo_env.js: la imagen para reflejos y fondo, y las direcciones de luz (sin la luz principal, que la página dibuja en vivo)
import numpy as np, cv2, base64, json
b=np.load('sala.npy').astype(np.float64);H,W=b.shape[:2]
th=(np.arange(H)+.5)/H*np.pi;ph=((np.arange(W)+.5)/W-.5)*2*np.pi
D=np.stack([np.sin(th)[:,None]*np.sin(ph)[None],np.repeat(np.cos(th)[:,None],W,1),np.sin(th)[:,None]*np.cos(ph)[None]],-1)
dO=np.sin(th)[:,None]*(np.pi/H)*(2*np.pi/W)*np.ones((1,W))
K=np.array([-.47,.64,.61]);K/=np.linalg.norm(K)
lum=b@[.2126,.7152,.0722]
clar=(D@K>np.cos(.36))&(lum>2.2)          # el lucernario
print('lucernario: %.3f sr'%dO[clar].sum(),'radiancia',b[clar].mean(0))
A=b.copy();cer=cv2.dilate(clar.astype(np.uint8),np.ones((9,9)))>0;ring=cer&~clar;A[cer]=b[ring].mean(0)*0+np.median(b[ring],0) # la luz de alrededor, sin él
E=(A*np.maximum(D[...,1],0)[...,None]*dO[...,None]).sum((0,1));print('luz horizontal sin el lucernario',E)
# escala y balance de blancos: la mesa recibe en total TT·pi; de ella, FA del ambiente y el resto de la luz principal: cuanto mayor es FA, más suaves son las sombras
FA,TT=.68,1.10;key=np.array([1.0,.985,.950]);key/=key@[.2126,.7152,.0722]
s=np.pi*TT*FA/(E@[.2126,.7152,.0722]);amb=E*s
wb=np.array([1.012,1.0,.980])/(E/(E@[.2126,.7152,.0722]))  # el ambiente, casi neutro y un punto cálido
A*=s*wb;b2=b*s*wb;amb=amb*wb;kc=key*np.pi*TT*(1-FA)/K[1]
print('ambiente',amb,'principal (perpendicular)',kc,'total',amb+kc*K[1])
L=kc.mean()/dO[clar].sum();b2[clar]=b2[clar]/b2[clar].mean(0)*min(L,18)*key;print('radiancia del lucernario en los reflejos',b2[clar].mean(0))
def grupos(N,seed=3):  # k-medias en la esfera, con más grupos donde hay más luz
    m=(D[...,1]>-.02);P=D[m];w=(A[m]@[.2126,.7152,.0722]);w=(w/w.mean())**.62*dO[m];R=np.random.default_rng(seed);i=np.arange(N);y=1-(i+.5)/N;r=np.sqrt(1-y*y);f=i*2.399963;C=np.stack([r*np.cos(f),y,r*np.sin(f)],-1)
    for k in range(40):
        q=(P@C.T).argmax(1);n=np.zeros((N,3));np.add.at(n,q,P*w[:,None]);l=np.linalg.norm(n,axis=1);v=l<1e-9;n[v]=P[R.choice(len(P),v.sum(),p=w/w.sum())];l[v]=1;C=n/np.linalg.norm(n,axis=1)[:,None]
    q=(P@C.T).argmax(1);c=np.zeros((N,3));o=np.zeros(N);np.add.at(c,q,A[m]*dO[m][:,None]);np.add.at(o,q,dO[m]);C[:,1]=np.maximum(C[:,1],.004);C/=np.linalg.norm(C,axis=1)[:,None]
    e=(c*np.maximum(C[:,1],0)[:,None]).sum(0);c*=amb/e;oo=(o*np.maximum(C[:,1],0)).sum()/np.pi
    return [[*(round(float(v),4) for v in C[j]),*(round(float(v),4) for v in c[j]),round(float(o[j]/np.pi/oo),4),round(float(np.tan(np.sqrt(o[j]/np.pi))*1.05),4),0] for j in range(N) if o[j]>0]
KM,M=30.,float(b2.max());t=np.log1p(KM*b2)/np.log1p(KM*M);im=(np.clip(t,0,1)*255+.5).astype(np.uint8)[:,:,::-1];ok,buf=cv2.imencode('.webp',im,[cv2.IMWRITE_WEBP_QUALITY,88]);print(len(buf),'bytes de imagen')
g,m=grupos(132),grupos(84)
js="""/* ================= el laboratorio: reflejos, fondo y luz ================= */
// Sala modelada y calculada por trazado de caminos (emo-banco/luz: sala.py, luz.c, haz_env.py). img: radiancia en escala logarítmica, log(1+K·L)/log(1+K·M); g y m: direcciones de la luz del ambiente [x, y, z, r, g, b, ángulo sólido/pi, penumbra, 0] para ordenador y móvil; key: la luz principal (el lucernario), sobre una cara perpendicular a ella
const ENVD=%s;
"""%json.dumps({'K':KM,'M':M,'key':[round(float(v),4) for v in kc],'g':g,'m':m,'img':'data:image/webp;base64,'+base64.b64encode(buf).decode()},separators=(',',':'))
open('../../common/emo_env.js','w',encoding='utf8').write(js);print(len(js),'bytes',len(g),len(m))
G=np.array(g);
for nm,N in dict(arriba=(0,1,0),frente=(0,0,1),inclinada=(0,.68,.73),izquierda=(-1,0,0),derecha=(1,0,0),atras=(0,0,-1)).items():
    N=np.array(N,float);N/=np.linalg.norm(N);a=(np.maximum(G[:,:3]@N,0)[:,None]*G[:,3:6]).sum(0);k=kc*max(N@K,0);print('%-10s ambiente %.2f principal %.2f: al sol, %.2f veces la sombra'%(nm,a.mean(),k.mean(),(a.mean()+k.mean())/a.mean()))
