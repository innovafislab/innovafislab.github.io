# ruedag.py: cada posición de la rueda del multímetro, grande y suelta (la página pide solo la que se ve de cerca). El borde se funde con la foto del aparato, como en la hoja de siempre
import os,sys,glob
import numpy as np,cv2
from PIL import Image
O='/home/claude/w/bl/outg/';OUT=os.environ.get('DEST','/home/claude/w/g/');P=np.asarray(Image.open(O+'mm-poli.png').convert('RGB')).astype(np.float32);t=0
for f in sorted(glob.glob(O+'rue[0-9][0-9].png')):
    n=f[-6:-4];c=np.asarray(Image.open(f).convert('RGB')).astype(np.float32);h,w=c.shape[:2];K=w/184.;r=np.clip(np.minimum(np.arange(w),np.arange(w)[::-1])/(18*K/2),0,1);r=r*r*(3-2*r);m=np.minimum(r[None],r[:,None])
    g=np.random.default_rng(int(n));u=lambda s:(lambda x:x/x.std())(cv2.GaussianBlur(g.standard_normal((h,w)).astype(np.float32),(0,0),s));L=c.mean(2);q=np.clip((L-60)/80,0,1)*np.clip((250-L)/20,0,1);c=np.clip(c*(1+q*(.0085*u(.75)+.0045*u(1.5)))[...,None],0,255)
    o=OUT+'mm-rueda'+n+'-g.webp';Image.fromarray(np.uint8(np.round(np.dstack([c,m*255])))).save(o,quality=80,method=6,alpha_quality=85);k=os.path.getsize(o)//1024;t+=k;print(n,(w,h),k,'kB',end=' · ')
print('en total',t,'kB')
