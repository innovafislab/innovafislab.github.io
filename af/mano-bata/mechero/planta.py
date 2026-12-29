# planta.py : la mesa desde arriba (mm), hasta 150 de altura, con todo lo que hay en ella; S y T, partes 1 y 2
import numpy as np,json,sys
from PIL import Image,ImageDraw
from esc import carga
def planta(f,o,x0=-60,x1=430,z0=-140,z1=360,k=2.2,ymin=1.2,ymax=140):
    R,G=carga(f);W,H=int((x1-x0)*k),int((z1-z0)*k);im=Image.new('RGB',(W,H),'white');d=ImageDraw.Draw(im,'RGBA')
    col={}
    pal=[(200,80,60),(60,110,200),(70,160,90),(200,150,40),(150,80,180),(40,160,170),(120,120,120),(220,100,160)]
    for n,L in G.items():
        col[n]=pal[len(col)%len(pal)]
        for V,T,i,tr in L:
            t=V[T];y=t[...,1];ok=(y.max(1)>ymin)&(y.min(1)<ymax)&((np.ptp(t[...,0],axis=1))<400)
            for a in t[ok]:d.polygon([((p[0]-x0)*k,(p[2]-z0)*k) for p in a],fill=col[n]+(26,))
    for x in range(int(x0//50+1)*50,x1,50):d.line([((x-x0)*k,0),((x-x0)*k,H)],fill=(0,0,0,60));d.text(((x-x0)*k+2,2),str(x),fill=(0,0,0))
    for z in range(int(z0//50+1)*50,z1,50):d.line([(0,(z-z0)*k),(W,(z-z0)*k)],fill=(0,0,0,60));d.text((2,(z-z0)*k+1),str(z),fill=(0,0,0))
    y=14
    for n,c in col.items():d.text((W-120,y),n,fill=c);y+=12
    im.save(o);print(f,im.size,col.keys())
if __name__=='__main__':
    planta('S1.json','/tmp/m/pS1.png');planta('T1.json','/tmp/m/pT1.png')
