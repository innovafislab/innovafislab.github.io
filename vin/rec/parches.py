# parches.py: pega en el tablero ya hecho los trozos que se han vuelto a sacar (los bornes de las fuentes), con el borde fundido
import numpy as np
from PIL import Image
O='/home/claude/w/bl/out/';A=np.asarray(Image.open(O+'mm-placa.png').convert('RGBA')).astype(np.float32).copy()
for f,x,y in(('mm-pc1',116,92),('mm-pc2',116,350)):
    p=np.asarray(Image.open(O+f+'.png').convert('RGBA')).astype(np.float32);h,w=p.shape[:2];r=lambda n:np.clip(np.minimum(np.arange(n),np.arange(n)[::-1])/6.,0,1);m=(r(h)[:,None]*r(w)[None])[...,None];s=A[2*y:2*y+h,2*x:2*x+w];s[:]=s*(1-m)+p*m
# la raya fina que dejaba el relleno de la caja junto a su canto
for y0,y1,bs in((150,512,(248,456)),(690,1002,(736,904))):
    for y in range(y0,y1):
        if min(abs(y-b) for b in bs)>8:
            for k,x in((1,323),(2,324),(3,325)):A[y,x]=A[y,322]*(1-k/4)+A[y,326]*k/4
Image.fromarray(np.uint8(np.round(A))).save(O+'mm-placap.png');print('pegados')
