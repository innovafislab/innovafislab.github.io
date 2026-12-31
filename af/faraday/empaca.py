# empaca.py: de las piezas (junta.py) al archivo que lleva la página, common/emo_far.js
from PIL import Image
import io,base64,sys
S='/home/claude/w/far/sal/'
def w(n,q,aq):
    i=Image.open(S+n);b=io.BytesIO();i.save(b,'WEBP',method=6,quality=q,alpha_quality=aq);v=b.getvalue();open(S+n.replace('.png','.webp'),'wb').write(v);print(n,len(v));return "'data:image/webp;base64,"+base64.b64encode(v).decode()+"'"
Q=int(sys.argv[1]) if len(sys.argv)>1 else 80
L=[w('G0.png',Q,85)]+[w('G%d.png'%k,Q-6,80) for k in(1,2,3,4)]
open('/home/claude/taller/af/common/emo_far.js','w',encoding='utf8').write('''/* ================= quien hace la práctica, reflejado en la esfera pequeña ================= */
// Un detalle para quien se acerque mucho a la esfera de 1 cm: sentado delante de la mesa, reflejado en ella, está Faraday, que da nombre al faradio, y el pelo se le pone de punta según la tensión que tenga la esfera (figura propia, calculada a partir de una malla de dominio público: af/faraday). Va detrás de emo_esf.js
// En el lienzo, el cuerpo entero, peinado (512 × 768), y cuatro cabezas (288 × 288), con el pelo cada vez más de punta. Las imágenes solo se preparan la primera vez que la cámara se acerca
const FAR=(()=>{const P=[[0,0],[512,0],[512,288],[800,0],[800,288]],L=['''+',\n '.join(L)+'''];let ya=0;
 const pide=()=>{ya=1;const c=document.createElement('canvas'),x=c.getContext('2d');c.width=1088;c.height=768;let n=0;L.forEach((s,k)=>{const i=new Image();i.onload=()=>{x.drawImage(i,...P[k]);if(++n<L.length)return;const t=uFa.value;t.image=c;t.minFilter=THREE.LinearMipMapLinearFilter;t.anisotropy=4;t.premultiplyAlpha=true;t.needsUpdate=true;ya=2;invalidate()};i.src=s})};
 // o, la esfera; V, su tensión (kV). El pelo tarda un poco en subir y en bajar
 return {pide,paso(dt,o,V){const u=uFq.value,q=4*Math.pow(cl(V/8,0,1),.6),d=q-u.y;u.x=o.g.position.x;if(!ya&&CAM.position.distanceTo(o.cen())<.45)pide();if(Math.abs(d)<.004||ya<2){u.y=q;return false}u.y+=d*(1-Math.exp(-dt/.22));return true}}})();
''')
