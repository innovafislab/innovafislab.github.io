# cua_gira.py salida "claves" fotos… : lo llama cua_gira.js; hoja con las cuatro posiciones de cada mando, y la medida
import sys,numpy as np
from PIL import Image,ImageDraw
o,L=sys.argv[1],sys.argv[2].split(' ');F=sys.argv[3:]
S=Image.new('RGB',(4*244+190,len(L)*244),(200,200,200));D=ImageDraw.Draw(S)
for j,k in enumerate(L):
    I=[Image.open(f).convert('RGB') for f in F[4*j:4*j+4]];A=[np.asarray(i).astype(float)@[.2126,.7152,.0722] for i in I]
    for n,i in enumerate(I):S.paste(i,(n*244,j*244))
    yy,xx=np.mgrid[0:240,0:240];r=np.hypot(xx-120,yy-120);a=(np.degrees(np.arctan2(xx-120,120-yy))+360)%360 # desde arriba, en sentido horario
    P=[];m=(r>70)&(r<92)
    for x in A:P.append(np.array([np.median(x[m&(((a-15+360)%360)//30==s)]) for s in range(12)]))
    q=g=0
    for n in(1,2,3):q+=np.abs(P[n]-P[0]).mean();g+=np.abs(P[n]-np.roll(P[0],3*n)).mean()
    t='%s\nvar %.0f\nquieta %.1f\ngira %.1f'%(k,np.ptp(P[0]),q/3,g/3);D.text((4*244+6,j*244+20),t,fill=(0,0,0));print(t.replace('\n','  '))
S.save(o)
