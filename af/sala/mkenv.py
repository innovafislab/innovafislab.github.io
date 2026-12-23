# Entorno propio (sala.c): limpia el ruido y saca env.js: la imagen en escala logarítmica (reflejos y fondo) y las direcciones de luz (luz calculada)
import numpy as np, json, base64, io, sys
from PIL import Image
from scipy import ndimage as ni
H,W=256,512;a=np.fromfile('sala_ok.bin',np.float32).reshape(H,W,3);lw=np.array([.2126,.7152,.0722],np.float32);Y=a@lw
# ruido: mediana y filtro bilateral, sin tocar las ventanas
win=Y>5;p=np.pad(a,((3,3),(3,3),(0,0)),mode='wrap');med=np.stack([ni.median_filter(p[...,c],3) for c in range(3)],-1);q=med.copy()
for it in range(3):
    L=np.log1p(q@lw);num=np.zeros_like(q);den=np.zeros(L.shape,np.float32)
    for dy in range(-3,4):
        for dx in range(-3,4):
            r=np.roll(q,(dy,dx),(0,1));l=np.roll(L,(dy,dx),(0,1));w=np.exp(-(dx*dx+dy*dy)/6.-((l-L)/.07)**2);num+=r*w[...,None];den+=w
    q=num/den[...,None]
b=q[3:-3,3:-3];a=np.where(ni.binary_dilation(win,iterations=1)[...,None],a,b);a=np.maximum(a,.004);Y=a@lw
np.save('env.npy',a)
K=40.;M=float(a.max());v=np.log1p(a*K)/np.log1p(M*K);im=Image.fromarray((np.clip(v,0,1)*255+.5).astype(np.uint8));bf=io.BytesIO();im.save(bf,'WEBP',quality=88,method=6);print('webp',len(bf.getvalue()),'max',M)
v_=(np.arange(H)+.5)/H;u_=(np.arange(W)+.5)/W;th=np.pi*v_;t=2*np.pi*(u_-.5);D=np.stack(np.broadcast_arrays(np.sin(th)[:,None]*np.sin(t)[None],np.cos(th)[:,None],np.sin(th)[:,None]*np.cos(t)[None]),-1).reshape(-1,3);dO=(np.sin(th)[:,None]*(np.pi/H)*(2*np.pi/W)*np.ones((1,W))).reshape(-1);A=a.reshape(-1,3);LY=A@lw
def setd(NA,NK,seed=3):
    tau=3.;hi=np.where((LY>tau)[:,None],A*(1-tau/np.maximum(LY,1e-6))[:,None],0.);lo=A-hi;up=D[:,1]>-.02;out=[]
    i=np.arange(NA);yy=1-2*(i+.5)/NA;rr=np.sqrt(1-yy*yy);f=i*2.399963;P=np.stack([rr*np.cos(f),yy,rr*np.sin(f)],-1);n=np.argmax(D@P.T,1)
    for k in range(NA):
        m=(n==k);om=dO[m].sum()
        if P[k,1]<0: continue
        out.append((P[k],(lo[m]*dO[m][:,None]).sum(0),om/np.pi,1.05*np.sqrt(4/NA),0))
    w=(hi@lw)*dO*up;q=np.where(w>0)[0];rng=np.random.default_rng(seed);C=D[rng.choice(q,NK,replace=False,p=w[q]/w[q].sum())]
    for it in range(40):
        z=np.argmax(D[q]@C.T,1);C2=np.array([(D[q][z==k]*w[q][z==k][:,None]).sum(0) if (z==k).any() else D[rng.choice(q,p=w[q]/w[q].sum())] for k in range(NK)]);C=C2/np.linalg.norm(C2,axis=1)[:,None]
    z=np.argmax(D[q]@C.T,1)
    for k in range(NK):
        m=q[z==k]
        if len(m)==0: continue
        c=(hi[m]*dO[m][:,None]).sum(0);sp=np.sqrt(max(1e-5,((1-D[m]@C[k])*2*w[m]).sum()/w[m].sum()));out.append((C[k],c,0.,1.5*sp+.03,1))
    return out
R={}
for nm,(na,nk) in {'g':(104,46),'m':(84,32)}.items():
    o=setd(na,nk);E0=sum(c*d[1] for d,c,_,_,_ in o if d[1]>0);Ek=sum(c*d[1] for d,c,_,_,k in o if d[1]>0 and k);Ew=sum(c*d[2] for d,c,_,_,k in o if d[1]>0 and d[2]>0);print(nm,len(o),'mesa',E0.round(2),'llave/total',(Ek/E0)[1].round(3),'pared',Ew.round(2));kd=sum(c[1]*d for d,c,_,_,k in o if k);print('  dirección media de la llave',(kd/np.linalg.norm(kd)).round(2));R[nm]=[[round(float(x),4) for x in (*d,*c,om,tn)]+[k] for d,c,om,tn,k in o]
js='const ENVD='+json.dumps({'K':K,'M':M,'g':R['g'],'m':R['m'],'img':'data:image/webp;base64,'+base64.b64encode(bf.getvalue()).decode()},separators=(',',':'))+';'
open('/home/claude/w/af/common/env.js','w').write('/* ================= el laboratorio: reflejos, fondo y luz ================= */\n// Vista esférica de un laboratorio de prácticas con mesas azules, pared de azulejo y ventanas a la izquierda, calculada con un trazador de caminos propio (no es de nadie más). img: radiancia en escala logarítmica, log(1+K·L)/log(1+K·M); g y m: direcciones de luz [x, y, z, r, g, b, ángulo sólido/pi, penumbra, principal] para ordenador y móvil\n'+js+'\n');print('js',len(js))
