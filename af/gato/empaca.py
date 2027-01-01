# empaca.py: de los cinco retratos (sal/F0.png a F4.png) al archivo que lleva la página, common/emo_gat.js. Uso: python empaca.py [calidad] [destino]
from PIL import Image
import numpy as np,io,base64,sys,os
S='/home/claude/w/gato/sal/';Q=int(sys.argv[1]) if len(sys.argv)>1 else 78;OUT=sys.argv[2] if len(sys.argv)>2 else '/home/claude/taller/af/common/emo_gat.js';W,H=520,760
def baja(i): # reducción con el alfa bien pesado
    a=np.asarray(i.convert('RGBA')).astype(np.float32)/255;a[...,:3]*=a[...,3:];C=[Image.fromarray(a[...,k],'F').resize((W,H),Image.LANCZOS) for k in range(4)];a=np.stack([np.asarray(c) for c in C],-1);al=np.clip(a[...,3:],0,1);c=np.where(al>.004,a[...,:3]/np.maximum(al,.004),0);return Image.fromarray((np.clip(np.concatenate([c,al],-1),0,1)*255+.5).astype('uint8'),'RGBA')
# la sombra que deja en la mesa, debajo de las patas: una mancha suave, detrás de él
def sombra(i):
    a=np.asarray(i).astype(np.float32)/255;y,x=np.mgrid[0:H,0:W].astype(np.float32);r=np.hypot((x-260)/150,(y-715)/19);m=.50*np.clip(1-r,0,1)**1.3+.28*np.clip(1-np.hypot((x-260)/215,(y-712)/34),0,1)**1.5
    al=a[...,3];o=al+m*(1-al);c=np.where(o[...,None]>.004,(a[...,:3]*al[...,None]+np.array([.035,.05,.07])*(m*(1-al))[...,None])/np.maximum(o,.004)[...,None],0);return Image.fromarray((np.clip(np.dstack([c,o]),0,1)*255+.5).astype('uint8'),'RGBA')
NR=5 if all(os.path.exists(S+'F%d.png'%k) for k in range(5)) and '--uno' not in sys.argv else 1
A=Image.new('RGBA',(3*W,2*H),(0,0,0,0))
for k in range(NR):A.paste(sombra(baja(Image.open(S+'F%d.png'%k))),(W*(k%3),H*(k//3)))
A.save('/tmp/gatos.png');b=io.BytesIO();A.save(b,'WEBP',method=6,quality=Q,alpha_quality=70);v=b.getvalue();print('retratos',NR,'· peso',len(v))
open(OUT,'w',encoding='utf8').write('''/* ================= quien se asoma a la esfera pequeña ================= */
// Un detalle para quien acerque mucho la vista a la esfera de 1 cm, que es un espejo: el reflejado es un gato, y el pelo se le pone de punta según la tensión que tenga la esfera. Como en cualquier espejo, está donde está quien mira (figura propia, modelada y retratada aquí: af/gato). Va detrás de emo_esf.js
// Una sola imagen, con NR retratos de 520 × 760, de peinado a de punta. Solo se prepara la primera vez que la cámara se acerca
const GAT=(()=>{const NR='''+str(NR)+''',L='data:image/webp;base64,'''+base64.b64encode(v).decode()+'''';let ya=0;
 const pide=()=>{ya=1;const i=new Image();i.onload=()=>{const t=uGa.value;t.image=i;t.minFilter=THREE.LinearMipMapLinearFilter;t.anisotropy=4;t.premultiplyAlpha=true;t.needsUpdate=true;ya=2;invalidate()};i.src=L};
 // o, la esfera; V, su tensión (kV). El pelo tarda un poco en subir y en bajar
 return {pide,paso(dt,o,V){const u=uGs.value,c=o.cen(),q=(NR-1)*Math.pow(cl(V/8,0,1),.6),d=q-u.w;u.set(c.x,c.y,c.z,u.w);if(!ya&&CAM.position.distanceTo(c)<.45)pide();if(Math.abs(d)<.004||ya<2){u.w=q;return false}u.w+=d*(1-Math.exp(-dt/.22));return true}}})();
''')
