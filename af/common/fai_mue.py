#!/usr/bin/env python3
"""fai_mue.py: los toques del péndulo de Pohl de FAI → af/fai-poh/mue.js. Son los «toques blandos» de Ampliación (common/amp_mue.js, dominio público, Kenney, CC0): una tecla del cronómetro, el interruptor de la fuente y la clavija del puente, que entra y sale. Los de antes, con agudos, sonaban a bolígrafo.
Van en el formato de mec_mues.js, el que lee SNM.toma: 22 050 puntos por segundo, 8 bits en escala logarítmica, todas con la misma sonoridad, 4 dB menos que «pestillo» (así no se recortan).
Los de RLC y la cuerda (af/fai-rlc/mue.js y af/fai-cue/mue.js) se hacen con flu_mue.py: python3 common/flu_mue.py fai-rlc fai-cue"""
import os,re,json,subprocess,base64,numpy as np
from scipy.signal import butter,sosfilt,lfilter,decimate
AQ=os.path.dirname(os.path.abspath(__file__));SR=44100
def lee(f):t=open(os.path.join(AQ,f),encoding='utf8').read();return json.JSONDecoder().raw_decode(t[re.search(r'const \w+=',t).end():])[0]
def dec(b):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','-','-ac','1','-ar',str(SR),'-f','f32le','-'],input=base64.b64decode(b),capture_output=True).stdout,np.float32).astype(float)
def sonor(x):
    G=10**(4/20);Q=.7072;w=np.tan(np.pi*1681/SR);B=G**.4996;a0=1+w/Q+w*w;y=lfilter([(G+B*w/Q+w*w)/a0,2*(w*w-G)/a0,(G-B*w/Q+w*w)/a0],[1,2*(w*w-1)/a0,(1-w/Q+w*w)/a0],sosfilt(butter(2,38,'hp',fs=SR,output='sos'),np.pad(x,(0,4000))));n=int(.06*SR);return 10*np.log10(np.convolve(y**2,np.ones(n)/n,'same').max()+1e-12)
def cod(y):q=np.round(127*np.log1p(255*np.minimum(1,np.abs(y)/.9))/np.log(256))*np.sign(y);return base64.b64encode(q.astype(np.int8).tobytes()).decode()
def deco(s):
    b=np.frombuffer(base64.b64decode(s),np.int8).astype(float);y=np.sign(b)*(256**(np.abs(b)/127)-1)/255*.9;x=np.zeros(2*len(y));x[::2]=y;x[1:-1:2]=(y[:-1]+y[1:])/2;return x
A=lee('amp_mue.js');t=open(os.path.join(AQ,'mec_mues.js'),encoding='utf8').read();REF=sonor(deco(re.search(r'pestillo"?:"([^"]+)"',t).group(1)))-4;O={}
for n,(k,i) in {'boton':('boton',0),'bascula':('bascula',0),'entra':('enchufa',0),'sale':('saca',0)}.items():
    x=dec(A[k][i]);j=max(0,int(np.argmax(np.abs(x)>.03*np.abs(x).max()))-90);x=x[j:];e=np.cumsum(x**2);x=x[:int(np.searchsorted(e,.9995*e[-1]))+300].copy();c=min(len(x)//3,1200);x[-c:]*=np.cos(np.linspace(0,np.pi/2,c))**2;x[:40]*=np.linspace(0,1,40)
    x*=10**((REF-sonor(x))/20);y=decimate(x,2);p=np.abs(y).max();O[n]=cod(y);f=np.abs(np.fft.rfft(x))**2;q=np.fft.rfftfreq(len(x),1/SR);print(n,round(len(x)/SR,3),'s, pico',round(p,2),', centro',round((f*q).sum()/f.sum()),'Hz')
f=os.path.join(os.path.dirname(AQ),'fai-poh','mue.js');open(f,'w',encoding='utf8').write('// Los toques de esta práctica, de dominio público (CC0). Lo escribe common/fai_mue.py; no se toca a mano\nObject.assign(MUEM,'+json.dumps(O,separators=(',',':'))+');\n');print(os.path.getsize(f)//1024,'kB; referencia',round(REF,1),'dB')
