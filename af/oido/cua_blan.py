"""cua_blan.py : los toques blandos de las prácticas de Cuántica → common/cua_mue.js (se pasa una vez, después de cua_mue.py)
Al profesor, los clics de teclas, selectores, interruptores y topes le suenan metálicos, «como de bolígrafo» (25 dic 2026): los de cua_mue.py tenían casi toda la energía por encima de 4 kHz. Se cambian por los que hizo Ampliación (common/amp_mue.js: golpes sordos, sin nada por encima de 1 o 2 kHz; Kenney, dominio público) y se quitan los roces (roz, zip): lo que se desliza suena con el soplo liso y muy tenue de cua_son.js. Lo que sigue siendo de aquí (vidrio, una pieza que entra en su sitio), sin agudos y más flojo.
Cada nombre queda con la sonoridad que se dice (dB, ponderación K, los 60 ms más fuertes)"""
import re,os,json,subprocess,base64,numpy as np
from scipy.signal import butter,sosfilt,lfilter
AQ=os.path.dirname(os.path.abspath(__file__));CO=os.path.join(AQ,'../common/');SR=44100
def lee(f):t=open(CO+f,encoding='utf8').read();return json.JSONDecoder().raw_decode(t[re.search(r'const \w+=',t).end():])[0]
def dec(b):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','-','-ac','1','-ar',str(SR),'-f','f32le','-'],input=base64.b64decode(b),capture_output=True).stdout,np.float32).astype(float)
def mp3(x):return base64.b64encode(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','64k','-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stdout).decode()
def sonor(x):
    G=10**(4/20);Q=.7072;w=np.tan(np.pi*1681/SR);B=G**.4996;a0=1+w/Q+w*w;y=lfilter([(G+B*w/Q+w*w)/a0,2*(w*w-G)/a0,(G-B*w/Q+w*w)/a0],[1,2*(w*w-1)/a0,(1-w/Q+w*w)/a0],sosfilt(butter(2,38,'hp',fs=SR,output='sos'),np.pad(x,(0,4000))));n=int(.06*SR);return 10*np.log10(np.convolve(y**2,np.ones(n)/n,'same').max()+1e-12)
A,C=lee('amp_mue.js'),lee('cua_mue.js')
# nombre: [de quién, cuál, sonoridad, agudos (Hz; 0, sin tocar)]
P={'inter':[A,'bascula',-26,0],'boton':[A,'boton',-26,0],'sel':[A,'dial',-28,0],'rele':[A,'palanca',-31,1200],'metal':[A,'tope',-26,0],'vidrio':[C,'vidrio',-24,3200],'mete':[C,'mete',-25,2200],'madera':[C,'madera',-24,1800],'mesa':[C,'mesa',-21,1500]}
O={}
for n,(D,k,s,lp) in P.items():
    O[n]=[]
    for b in D[k]:
        x=dec(b);i=max(0,int(np.argmax(np.abs(x)>.03*np.abs(x).max()))-60);x=x[i:]
        if lp:x=sosfilt(butter(3,lp,'lp',fs=SR,output='sos'),np.pad(x,(0,400)))
        e=np.cumsum(x**2);x=x[:int(np.searchsorted(e,.9996*e[-1]))+500].copy();c=min(len(x)//3,1200);x[-c:]*=np.cos(np.linspace(0,np.pi/2,c))**2;x[:40]*=np.linspace(0,1,40);x*=10**((s-sonor(x))/20);m=np.abs(x).max()
        if m>.95:x*=.95/m
        O[n].append(mp3(np.concatenate([np.zeros(64),x,np.zeros(500)])));f=np.abs(np.fft.rfft(x))**2;q=np.fft.rfftfreq(len(x),1/SR);print('%-7s %4d ms  sonoridad %.1f  pico %.2f  centro %4d Hz  por encima de 4 kHz %d %%'%(n,len(x)*1000//SR,sonor(x),np.abs(x).max(),(f*q).sum()/f.sum(),100*f[q>4000].sum()/f.sum()))
open(CO+'cua_mue.js','w',encoding='utf8').write('// Grabaciones de dominio público (Kenney, OpenGameArt y freesound, CC0), preparadas con af/oido/cua_mue.py y af/oido/cua_blan.py: toques sordos y cortos, sin agudos\nconst MUE='+json.dumps(O,separators=(',',':'))+',MUEB={};\n');print(os.path.getsize(CO+'cua_mue.js')//1024,'kB')
