# junta.py: de las cinco imágenes a las piezas que lleva la página: el cuerpo entero (512 × 768) y las cuatro cabezas (288 × 288), dadas la vuelta porque son un reflejo
from PIL import Image,ImageOps
import numpy as np
S='/home/claude/w/far/sal/'
F=[Image.open(S+'F%d.png'%k).convert('RGBA') for k in range(5)];print([f.size for f in F])
def baja(i,t): # reducción con el alfa bien pesado
    a=np.asarray(i).astype(np.float32)/255;a[...,:3]*=a[...,3:];h,w=a.shape[:2];a=a.reshape(h//2,2,w//2,2,4).mean((1,3));al=np.maximum(a[...,3:],1e-4);a[...,:3]=np.clip(a[...,:3]/al,0,1);r=Image.fromarray((a*255+.5).astype('uint8'),'RGBA');assert r.size==t,(r.size,t);return ImageOps.mirror(r)
B=baja(F[0],(512,768));H=[baja(f,(288,288)) for f in F[1:]]
B.save(S+'G0.png');[h.save(S+'G%d.png'%(k+1)) for k,h in enumerate(H)]
o=Image.new('RGB',(5*516,768),'#b9b3a2')
for k in range(5):
    c=B.copy()
    if k:c.paste((0,0,0,0),(112,8,400,296));c.paste(H[k-1],(112,8))
    o.paste(c,(k*516,0),c)
o.save(S+'cinco.jpg',quality=92)
