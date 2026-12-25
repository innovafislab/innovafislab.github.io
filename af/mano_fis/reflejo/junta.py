# junta.py: de los tres dibujos (saca.js) al archivo que lleva la página, common/fis_gal.js
from PIL import Image
import io,base64
def w(n,t,**k):
    i=Image.open('/tmp/ref_%s.png'%n).convert('RGBA');i=i.resize(t,Image.LANCZOS) if i.size!=t else i;b=io.BytesIO();i.save(b,'WEBP',method=6,**k);print(n,len(b.getvalue()));return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
H,ES,EN=w('hombre',(256,384),quality=88,alpha_quality=90),w('es',(512,330),quality=80,alpha_quality=80),w('en',(512,330),quality=80,alpha_quality=80)
open('/home/claude/w/taller/af/common/fis_gal.js','w').write('''/* ================= quien lanza el péndulo, reflejado en la esfera ================= */
// Un detalle para quien se acerque mucho: delante de la mesa, reflejado en la esfera, está Galileo, que midió la primera oscilación con su pulso, con la misma sudadera que la mano que suelta el péndulo; y si te acercas aún más, te pregunta qué miras (dibujos propios: af/mano_fis/reflejo). Va detrás de fis_pen.js
// uGa lleva las dos cosas: a la izquierda, un tercio, él; a la derecha, el bocadillo, en el idioma de la página
{const t=uGa.value,c=document.createElement('canvas'),x=c.getContext('2d');c.width=768;c.height=384;t.minFilter=THREE.LinearMipMapLinearFilter;t.anisotropy=4;t.premultiplyAlpha=true;
 const L=['%s','%s','%s'].map(s=>{const i=new Image();i.onload=()=>{i.ok=1;pinta()};i.src=s;return i}),pinta=()=>{x.clearRect(0,0,768,384);if(L[0].ok)x.drawImage(L[0],0,0);const b=L[LNG.en()?2:1];if(b.ok)x.drawImage(b,256,54);t.image=c;t.needsUpdate=true;if(typeof invalidate==='function')invalidate()};LNG.cambio.push(pinta)}
'''%(H,ES,EN))
