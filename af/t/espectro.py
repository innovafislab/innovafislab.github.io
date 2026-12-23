#!/usr/bin/env python3
# espectro.py <wav> <png>: nivel (dB) y espectrograma de lo grabado con oye.js
import sys,numpy as np
from PIL import Image,ImageDraw
import wave
w=wave.open(sys.argv[1]);sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2).astype(float).mean(1)/32768
N=2048;H=512;W=np.hanning(N);F=np.array([np.abs(np.fft.rfft(x[i:i+N]*W)) for i in range(0,len(x)-N,H)]).T;f=np.fft.rfftfreq(N,1/sr)
h=300;fy=np.geomspace(60,min(16000,sr/2),h);D=np.array([np.interp(fy,f,c) for c in F.T]).T;D=20*np.log10(D/N*4+1e-7);im=np.clip((D+110)/80,0,1)[::-1];W2=1200;im=Image.fromarray((im*255).astype('uint8')).resize((W2,h))
o=Image.new('RGB',(W2,h+140),'white');o.paste(im.convert('RGB'),(0,0));d=ImageDraw.Draw(o);r=[20*np.log10(np.sqrt((x[i:i+H*2]**2).mean())+1e-7) for i in range(0,len(x)-H*2,H)];n=len(r)
for k in range(0,int(len(x)/sr)+1):
    X=k*sr/len(x)*W2;d.line((X,0,X,h+140),fill=(90,140,220));d.text((X+2,h+126),f'{k}s',fill=(0,0,0))
for y in range(-90,0,20):Y=h+130-(y+90)*1.4;d.line((0,Y,W2,Y),fill=(210,210,210));d.text((2,Y-10),str(y),fill=(120,120,120))
d.line([(i/n*W2,h+130-(max(-90,v)+90)*1.4) for i,v in enumerate(r)],fill=(200,30,30));
for q in (100,300,1000,3000,10000):Y=h-np.searchsorted(fy,q);d.text((W2-40,Y-6),str(q),fill=(255,255,0))
o.save(sys.argv[2]);print('pico',np.abs(x).max().round(3),'media',round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1),'dB')
