# junta_nit.py k salida.js [calidad] : como une.py y junta.py, para el laboratorio casi nítido (trozos_nit.sh y mesas.py): 18 puntos por grado (6480x1224). Los tableros se oscurecen aquí, con su máscara exacta (en los demás fondos lo hace fis_mate.js al abrir la página, con una de 1080 puntos que en una imagen nítida dejaría un halo)
import sys;ARG=sys.argv[1:];sys.argv=['','','']
import ver,numpy as np,cv2,base64,os
D=os.environ.get('D') or '/home/claude/w/fo3';PX=18;W=360*PX;r=2*PX
def une(q):
    S={a:ver.lee(D+'/%s%d.exr'%(q,a)) for a in(-180,-120,-60,0,60,120)};H=next(iter(S.values())).shape[0];A=np.zeros((H,W,3));B=np.zeros((1,W,1))
    for a,i in S.items():
        n=i.shape[1];w=np.minimum(1,np.minimum((np.arange(n)+.5)/r,(n-np.arange(n)-.5)/r))[None,:,None];x=(np.arange(n)+(a-1+180)*PX)%W;np.add.at(A,(slice(None),x),i*w);np.add.at(B,(slice(None),x),w)
    return A/B
P=une('t');M=np.clip(une('m')[...,:1],0,1);np.save(D+'/pano.npy',P.astype(np.float32));k,sal=float(ARG[0]),ARG[1];q=int(ARG[2]) if len(ARG)>2 else 74
P=np.maximum(P,0)*k;print('imagen',P.shape,'media',P.mean((0,1)),'tableros %.3f'%M.mean());s=np.clip(P/1.6,0,1);s=np.where(s<=.0031308,s*12.92,1.055*np.power(np.maximum(s,1e-9),1/2.4)-.055)
s=s*(1+(np.array([208,225,240])/255-1)*M) # el mismo color que TF, en fis_mate.js
n=np.random.default_rng(1).uniform(-.5,.5,s.shape[:2])[...,None]*.6;u=np.clip(np.round(s*255+n),0,255).astype(np.uint8)[...,::-1];cv2.imwrite('/tmp/fondo3.png',u);b=cv2.imencode('.webp',u,[cv2.IMWRITE_WEBP_QUALITY,q])[1].tobytes()
open(sal,'w').write("/* ================= el laboratorio que se ve detrás, en 360°, casi nítido ================= */\n// El mismo laboratorio de fis_fondo2.js, con el objetivo mucho más cerrado. Lo pidió el profesor para la rueda de Maxwell (27 dic 2026): «que el fondo esté menos difuminado, que se vea tal cual». Para volver al de antes, en fis-max/app.json, fis_fondo2.js en vez de este. FONDOT: el tamaño de la imagen; los tableros ya van oscurecidos (mate({fon:0})). Lo hacen af/sala2/trozos_nit.sh, mesas.py y junta_nit.py\nconst FONDOT=[%d,%d],FONDO='data:image/webp;base64,"%(W,s.shape[0])+base64.b64encode(b).decode()+"';\n");print('bytes',len(b))
