# rueda.py: las 22 posiciones de la rueda del multímetro, en una hoja de 6 × 4. El borde de cada trozo se funde con la foto del aparato, para que no se note el recuadro
import os
import numpy as np
from PIL import Image
O='/home/claude/w/bl/out/';I=[np.asarray(Image.open(O+'rue%02d.png'%i).convert('RGB')) for i in range(22)];h,w=I[0].shape[:2];r=np.clip(np.minimum(np.arange(w),np.arange(w)[::-1])/18.,0,1);r=r*r*(3-2*r);m=np.uint8(255*np.minimum(r[None],r[:,None]));c=np.zeros((4*h,6*w,4),np.uint8);c[...,:3]=I[0][2,2]
for i,im in enumerate(I):y,x=(i//6)*h,(i%6)*w;c[y:y+h,x:x+w,:3]=im;c[y:y+h,x:x+w,3]=m
f='/home/claude/w/webrepo/img/recursos/mm-rueda.webp';Image.fromarray(c).save(f,quality=90,method=6,alpha_quality=90);print(c.shape,os.path.getsize(f)//1024,'kB')
