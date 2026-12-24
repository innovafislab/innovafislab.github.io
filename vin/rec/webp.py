# webp.py original:nombre:calidad:bordes:puntos:fuerza de la sombra … : de los originales de Blender (bl/out) a img/recursos
# Las sombras se quedan en nada al llegar a los bordes que se digan (i, d, a, b: izquierda, derecha, arriba, abajo), para que no se note dónde acaba la imagen
import sys,os
import numpy as np
from PIL import Image
O='/home/claude/w/bl/out/';D='/home/claude/w/webrepo/img/recursos/';os.makedirs(D,exist_ok=True)
for a in sys.argv[1:]:
    p=a.split(':');f=p[0];n=p[1];q=int(p[2]) if len(p)>2 and p[2] else 86;bo=p[3] if len(p)>3 else '';m=int(p[4]) if len(p)>4 else 40;im=np.asarray(Image.open(O+f+'.png').convert('RGBA')).astype(np.float32);h,w=im.shape[:2];al=im[...,3]
    al=np.clip((al-5)/250*255,0,255);so=float(p[5]) if len(p)>5 else 1;t=np.clip((al/255-.78)/.2,0,1);t=t*t*(3-2*t);r=lambda n,L:np.clip(np.minimum(np.arange(n),1e9)/L,0,1);s=lambda x:x*x*(3-2*x);X=np.ones(w);Y=np.ones(h)
    if 'i' in bo:X*=s(r(w,m))
    if 'd' in bo:X*=s(r(w,m))[::-1]
    if 'a' in bo:Y*=s(r(h,m))
    if 'b' in bo:Y*=s(r(h,m))[::-1]
    F=Y[:,None]*X[None];im[...,3]=al*(t+(1-t)*so*F) if len(p)>5 else al*F;o=Image.fromarray(np.uint8(np.round(im)));o.save(D+n+'.webp',quality=q,method=6,alpha_quality=90);print(n,o.size,os.path.getsize(D+n+'.webp')//1024,'kB')
