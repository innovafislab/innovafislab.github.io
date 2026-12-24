#!/usr/bin/env python3
"""flu_mue.py [práctica…]: las grabaciones que lleva cada práctica de Acústica y Fluidos → af/<práctica>/mue.js. Se vuelve a pasar si cambia lo que suena en su s.js.
Son de dominio público (CC0: Kenney, OpenGameArt y freesound) y salen de las que ya prepararon Electromagnetismo (emo_mue.js, con emo-banco/mue.py) y Cuántica (cua_mue.js, con oido/cua_mue.py). Cada página lleva solo las que usa.
MUE = {nombre: [ganancia, [mp3 en base64, …]]}; la ganancia las deja con la sonoridad de la pieza calculada a la que sustituyen (motor/son.js), y así la fuerza v de SON.golpe significa lo mismo en todas"""
import sys,re,json,os,subprocess,base64,numpy as np
from scipy.signal import butter,sosfilt,lfilter
AQ=os.path.dirname(os.path.abspath(__file__));AF=os.path.dirname(AQ);SR=44100
# nombre: [archivo, pieza, sonoridad que debe tener (dB, ponderación K, los 60 ms más fuertes)]
P={'boton':['emo_mue.js','boton',-23],'bascula':['emo_mue.js','bascula',-22],'muesca':['emo_mue.js','muesca',-24],'dial':['emo_mue.js','dial',-24],'rele':['cua_mue.js','rele',-24],
 'tope':['emo_mue.js','tope',-18],'vidrio':['cua_mue.js','vidrio',-14],'madera':['cua_mue.js','madera',-23],'capsula':['emo_mue.js','capsula',-23.5]}
def lee(f):t=open(os.path.join(AQ,f),encoding='utf8').read();return json.JSONDecoder().raw_decode(t[t.index('MUE=')+4:])[0]
def dec(b):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','-','-ac','1','-ar',str(SR),'-f','f32le','-'],input=base64.b64decode(b),capture_output=True).stdout,np.float32).astype(float)
def sonor(x):
    G=10**(4/20);Q=.7072;w=np.tan(np.pi*1681/SR);B=G**.4996;a0=1+w/Q+w*w;y=lfilter([(G+B*w/Q+w*w)/a0,2*(w*w-G)/a0,(G-B*w/Q+w*w)/a0],[1,2*(w*w-1)/a0,(1-w/Q+w*w)/a0],sosfilt(butter(2,38,'hp',fs=SR,output='sos'),np.pad(x,(0,4000))));n=int(.06*SR);return 10*np.log10(np.convolve(y**2,np.ones(n)/n,'same').max()+1e-12)
A={}
for a in sys.argv[1:] or 'rot vac vis dar arq ten den mod vib ond'.split():
    D=os.path.join(AF,a);T=open(D+'/s.js',encoding='utf8').read();U=[k for k in P if re.search(r"SON\.golpe\('"+k+"'",T) or k=='boton' and 'SON.crono(' in T];O={}
    for k in U:
        f,q,s=P[k];A.setdefault(f,lee(f));L=A[f][q];O[k]=[round(10**((s-np.mean([sonor(dec(b)) for b in L]))/20),3),L]
    open(D+'/mue.js','w',encoding='utf8').write('// Las grabaciones que usa esta práctica, de dominio público (CC0). Lo escribe common/flu_mue.py; no se toca a mano\nconst MUE='+json.dumps(O,separators=(',',':'))+';\n');print(a,{k:v[0] for k,v in O.items()},sum(len(x) for v in O.values() for x in v[1])//1024,'kB')
