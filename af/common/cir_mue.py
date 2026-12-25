#!/usr/bin/env python3
"""cir_mue.py [práctica…]: las grabaciones que lleva cada práctica de Circuitos Eléctricos → af/cir-<práctica>/mue.js. Se vuelve a pasar si cambia lo que suena en ella.
Son los toques blandos de common/amp_mue.js (dominio público, Kenney, CC0; los prepara amp_mue.py) y, para el relé de la entrada del osciloscopio, el de Cuántica (cua_mue.js), sin agudos y tan bajo como ellos. Cada página lleva solo los que usa.
MUE = {nombre: [ganancia, [mp3 en base64, …]]}, como lo quiere motor/son.js; los nombres, en cir_son.js"""
import sys,json,os,subprocess,base64,numpy as np
from scipy.signal import butter,sosfilt
AQ=os.path.dirname(os.path.abspath(__file__));AF=os.path.dirname(AQ);SR=44100
OG='boton dial muesca relev'
USA={'osc':OG,'rc':OG,'imp':OG,'the':'boton bascula dial enchufa saca tope','pot':'boton bascula dial muesca enchufa saca'}
def lee(f):
    t=open(os.path.join(AQ,f),encoding='utf8').read();return json.JSONDecoder().raw_decode(t[t.index('=',t.index('const '))+1:])[0]
def dec(b):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','-','-ac','1','-ar',str(SR),'-f','f32le','-'],input=base64.b64decode(b),capture_output=True).stdout,np.float32).astype(float)
def mp3(x):return base64.b64encode(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','64k','-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=np.concatenate([np.zeros(64),x,np.zeros(500)]).astype(np.float32).tobytes(),capture_output=True).stdout).decode()
def rele():
    x=dec(lee('cua_mue.js')['rele'][0]);i=max(0,int(np.argmax(np.abs(x)>.04*np.abs(x).max()))-60);x=x[i:i+int(.10*SR)]
    x=sosfilt(butter(4,1500,'lp',fs=SR,output='sos'),sosfilt(butter(2,110,'hp',fs=SR,output='sos'),x));t=np.arange(len(x))/SR*1000;x*=np.minimum(1,t/2)*np.minimum(1,(t[-1]-t)/25);n=int(.06*SR)
    return [mp3(x*10**((-37-10*np.log10(np.convolve(np.pad(x,(0,4000))**2,np.ones(n)/n,'same').max()+1e-12))/20))]
if __name__=='__main__':
    A=lee('amp_mue.js');A['relev']=rele()
    for k in sys.argv[1:] or USA:
        O={n:[1,A[n]] for n in USA[k].split()}
        open(os.path.join(AF,'cir-'+k,'mue.js'),'w',encoding='utf8').write('// Las grabaciones que usa esta práctica, de dominio público (CC0). Lo escribe common/cir_mue.py; no se toca a mano\nconst MUE='+json.dumps(O,separators=(',',':'))+';\n');print(k,{n:len(v[1]) for n,v in O.items()},sum(len(x) for v in O.values() for x in v[1])//1024,'kB')
