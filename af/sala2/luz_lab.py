#!/usr/bin/env python3
"""luz_lab.py salida.js P T I D az [E [verde]]: la luz y los reflejos de una práctica (ENVD, como motor/env.js), sacados del laboratorio modelado de esta carpeta

El laboratorio de esta carpeta es el que se veía detrás hasta el 27 dic 2026, y ahora solo ilumina; el que se ve (lab3d) tiene las mismas ventanas, lámparas y mesas, a los mismos lados: en el metal y en el esmalte brillan sus ventanas, con su marco negro, y sus lámparas, y la luz viene de donde se ven. capas.npz lleva cuatro vistas esféricas desde el sitio del montaje, cada una con unas luces encendidas (capas.py): P, las pantallas del techo; T, la luz difusa del techo; I y D, las ventanas de la izquierda y de la derecha. Aquí se suman con el peso que se quiera, se giran lo mismo que el fondo (az, en grados: el de salaH) y se sacan las direcciones de luz, con las cuentas de sala/mkenv.py. E: luz sobre la mesa despejada (5,35, la del motor). verde: cuánto se quita del verde de los árboles a la luz de las ventanas (0,8); con todo, el acero y lo negro salían verdosos.
Rueda de Maxwell: luz_lab.py ../common/fis_env3.js 1 .3 8 8 90"""
import sys,json,base64,io,os
import numpy as np,cv2
from PIL import Image
SAL=sys.argv[1];P,T,I,D_,AZ=[float(v) for v in sys.argv[2:7]];E0=float(sys.argv[7]) if len(sys.argv)>7 else 5.35;VER=float(sys.argv[8]) if len(sys.argv)>8 else .8
NA,NK,TAU=dict(g=104,m=84),dict(g=46,m=32),3.;lw=np.array([.2126,.7152,.0722]);PV=np.array([2.20,2.10,1.93]) # PV y .70: lo que el motor hace pesar a la ventana y a lo demás
NOR=dict(arriba=(0,1,0),derecha=(1,0,0),izquierda=(-1,0,0),alumno=(0,0,1),fondo=(0,0,-1))
Z=np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)),'capas.npz'));c={k:Z[k].astype(np.float64) for k in 'PTID'}
for k in 'ID':c[k]=c[k]*(1-VER)+(c[k]@lw)[...,None]*np.array([.985,1.,1.03])*VER
b=P*c['P']+T*c['T']+I*c['I']+D_*c['D'];h,w=b.shape[:2];b=np.roll(b,-int(round(AZ/360*w)),1) # centro: el fondo de la mesa; hacia la derecha, +x
la=np.pi*(.5-(np.arange(h)+.5)/h);b*=E0/((b@lw)*(np.cos(la)*np.maximum(np.sin(la),0))[:,None]*(np.pi/h)*(2*np.pi/w)).sum()
# a la imagen del motor: 512x256, u = atan2(x,z)/2π+1/2
H,W=256,512;th=np.pi*(np.arange(H)+.5)/H;t=2*np.pi*((np.arange(W)+.5)/W-.5)
Dg=np.stack(np.broadcast_arrays(np.sin(th)[:,None]*np.sin(t)[None],np.cos(th)[:,None],np.sin(th)[:,None]*np.cos(t)[None]),-1);lon=np.arctan2(Dg[...,0],-Dg[...,2]);lat=np.arcsin(np.clip(Dg[...,1],-1,1))
q=cv2.GaussianBlur(np.concatenate([b[:,-4:],b,b[:,:4]],1).astype(np.float32),(0,0),w/W*.42);a=cv2.remap(q,((lon+np.pi)/(2*np.pi)*w-.5+4).astype(np.float32),((np.pi/2-lat)/np.pi*h-.5).astype(np.float32),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE).astype(np.float64);a=np.maximum(a,.004)
D=Dg.reshape(-1,3);dO=(np.sin(th)[:,None]*(np.pi/H)*(2*np.pi/W)*np.ones((1,W))).reshape(-1);A=a.reshape(-1,3);LY=A@lw
def setd(NA,NK,seed=3):
    hi=np.where((LY>TAU)[:,None],A*(1-TAU/np.maximum(LY,1e-6))[:,None],0.);lo=A-hi;out=[];i=np.arange(NA);yy=1-2*(i+.5)/NA;rr=np.sqrt(1-yy*yy);f=i*2.399963;C0=np.stack([rr*np.cos(f),yy,rr*np.sin(f)],-1);n=np.argmax(D@C0.T,1)
    for k in range(NA):
        if C0[k,1]<0:continue
        m=n==k;out.append((C0[k],(lo[m]*dO[m][:,None]).sum(0)/.70,dO[m].sum()/np.pi,1.05*np.sqrt(4/NA),0))
    v=(hi@lw)*dO*(D[:,1]>-.02);q=np.where(v>0)[0];rng=np.random.default_rng(seed);C=D[rng.choice(q,NK,replace=False,p=v[q]/v[q].sum())]
    for _ in range(40):
        z=np.argmax(D[q]@C.T,1);C=np.array([(D[q][z==k]*v[q][z==k][:,None]).sum(0) if (z==k).any() else D[rng.choice(q,p=v[q]/v[q].sum())] for k in range(NK)]);C/=np.linalg.norm(C,axis=1)[:,None]
    z=np.argmax(D[q]@C.T,1)
    for k in range(NK):
        m=q[z==k]
        if len(m):out.append((C[k],(hi[m]*dO[m][:,None]).sum(0)/PV,0.,1.5*np.sqrt(max(1e-5,((1-D[m]@C[k])*2*v[m]).sum()/v[m].sum()))+.03,1))
    return out
d={};luz=lambda L,n:sum(np.array(q[3:6])*max(0,np.dot(q[:3],n))*(PV if q[8] else .70) for q in L)
for k in('g','m'):
    d[k]=[[round(float(x),4) for x in(*e,*u,om,tn)]+[mk] for e,u,om,tn,mk in setd(NA[k],NK[k])];print(k,len(d[k]),{n:luz(d[k],v).round(2).tolist() for n,v in NOR.items()})
K=40.;M=float(a.max());q=(np.clip(np.log1p(a*K)/np.log1p(M*K),0,1)*255+.5).astype(np.uint8);bf=io.BytesIO();Image.fromarray(q).save(bf,'WEBP',quality=90,method=6)
o={'K':K,'M':M,'g':d['g'],'m':d['m'],'img':'data:image/webp;base64,'+base64.b64encode(bf.getvalue()).decode()}
open(SAL,'w',encoding='utf8').write('/* ================= el laboratorio que se ve detrás, como luz y como reflejo ================= */\n// Vista esférica de un laboratorio como el que se ve detrás (lab3d.js) desde el sitio del montaje, girada %g°, con las ventanas más vivas: el metal y el esmalte reflejan las mismas ventanas, lámparas y mesas que se ven detrás. La escribe af/sala2/luz_lab.py. Mismo formato que motor/env.js\nconst ENVD='%AZ+json.dumps(o,separators=(',',':'))+';\n');print('imagen',len(o['img']),'M',round(M,2))
