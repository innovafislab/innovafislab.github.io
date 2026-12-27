# junta.py k salida.js [calidad] : la vuelta entera (tr/pano.npy, que hace une.py), de luz a imagen (webp) y al archivo que lleva la página
import sys;ARG=sys.argv[1:]
import ver,cv2,numpy as np,base64,os
k,sal=float(ARG[0]),ARG[1];P=np.load(os.path.join(os.environ.get('D') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'tr'),'pano.npy')).astype(np.float64)
P=np.maximum(P,0)*k;print('imagen',P.shape,'media',P.mean((0,1)));s=np.clip(P/1.6,0,1);s=np.where(s<=.0031308,s*12.92,1.055*np.power(np.maximum(s,1e-9),1/2.4)-.055)
q=int(ARG[2]) if len(ARG)>2 else 62;n=np.random.default_rng(1).uniform(-.5,.5,s.shape[:2])[...,None]*.6;u=np.clip(np.round(s*255+n),0,255).astype(np.uint8)[...,::-1];cv2.imwrite('/tmp/fondo2.png',u);b=cv2.imencode('.webp',u,[cv2.IMWRITE_WEBP_QUALITY,q])[1].tobytes()
open(sal,'w').write("/* ================= el laboratorio que se ve detrás, en 360° ================= */\n// Un modelo de un laboratorio como el nuestro (mesas azules, muebles crema, torretas de enchufes, taburetes, pizarra, ventanas negras), fotografiado con una cámara enfocada en el montaje: cada cosa sale tan borrosa como le toca por su distancia. Da la vuelta entera, y de -34° a 34° de altura. Lo hace af/sala2/lab.py\nconst FONDO='data:image/webp;base64,"+base64.b64encode(b).decode()+"';\n");print('bytes',len(b))
