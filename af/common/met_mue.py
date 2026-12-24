#!/usr/bin/env python3
"""met_mue.py [práctica…]: las grabaciones que lleva cada práctica de Meteorología y Clima → af/met-<práctica>/mue.js. Se vuelve a pasar si cambia lo que suena en su s.js.
Como flu_mue.py: son de dominio público (CC0: Kenney, OpenGameArt y freesound) y salen de las que prepararon Electromagnetismo (emo_mue.js) y Cuántica (cua_mue.js). Cada página lleva solo las que usa.
MUE = {nombre: [ganancia, [mp3 en base64, …]]}; con esa ganancia, la fuerza v de SON.golpe significa lo mismo en todas"""
import sys,re,json,os,subprocess,base64,numpy as np
from scipy.signal import butter,sosfilt,lfilter
AQ=os.path.dirname(os.path.abspath(__file__));AF=os.path.dirname(AQ);SR=44100
# nombre: [archivo, pieza, sonoridad que debe tener (dB, ponderación K, los 60 ms más fuertes)]
# boton, una tecla; bascula, un interruptor de red; muesca, un mando pequeño con topes; dial, el selector de un polímetro; tope, una pieza fina de metal que da en otra; vidrio, vidrio que toca algo; capsula, una pieza pequeña que se deja en la mesa; apoya, un aparato que se apoya en ella; enchufa y saca, una clavija
P={'boton':['emo_mue.js','boton',-23],'bascula':['emo_mue.js','bascula',-22],'muesca':['emo_mue.js','muesca',-24],'dial':['emo_mue.js','dial',-24],'rele':['cua_mue.js','rele',-24],
 'tope':['emo_mue.js','tope',-18],'vidrio':['cua_mue.js','vidrio',-14],'capsula':['emo_mue.js','capsula',-23.5],'apoya':['emo_mue.js','apoya',-20],'enchufa':['emo_mue.js','enchufa',-23.5],'saca':['emo_mue.js','saca',-26]}
def lee(f):t=open(os.path.join(AQ,f),encoding='utf8').read();return json.JSONDecoder().raw_decode(t[t.index('MUE=')+4:])[0]
def dec(b):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','-','-ac','1','-ar',str(SR),'-f','f32le','-'],input=base64.b64decode(b),capture_output=True).stdout,np.float32).astype(float)
def sonor(x):
    G=10**(4/20);Q=.7072;w=np.tan(np.pi*1681/SR);B=G**.4996;a0=1+w/Q+w*w;y=lfilter([(G+B*w/Q+w*w)/a0,2*(w*w-G)/a0,(G-B*w/Q+w*w)/a0],[1,2*(w*w-1)/a0,(1-w/Q+w*w)/a0],sosfilt(butter(2,38,'hp',fs=SR,output='sos'),np.pad(x,(0,4000))));n=int(.06*SR);return 10*np.log10(np.convolve(y**2,np.ones(n)/n,'same').max()+1e-12)
A={}
for a in sys.argv[1:] or 'cal adi inv int sol con idf'.split():
    D=os.path.join(AF,'met-'+a);T=''.join(open(os.path.join(D,f),encoding='utf8').read() for f in('s.js','c.js'));mo=open(D+'/app.json',encoding='utf8').read()
    U=[k for k in P if re.search(r"SON\.golpe\('"+k+"'",T) or k=='boton' and ('SON.crono(' in T or 'met_pol.js' in mo)];O={}
    for k in U:
        f,q,s=P[k];A.setdefault(f,lee(f));L=A[f][q];O[k]=[round(10**((s-np.mean([sonor(dec(b)) for b in L]))/20),3),L]
    open(D+'/mue.js','w',encoding='utf8').write('// Las grabaciones que usa esta práctica, de dominio público (CC0). Lo escribe common/met_mue.py; no se toca a mano\nconst MUE='+json.dumps(O,separators=(',',':'))+';\n');print(a,{k:v[0] for k,v in O.items()},sum(len(x) for v in O.values() for x in v[1])//1024,'kB')
