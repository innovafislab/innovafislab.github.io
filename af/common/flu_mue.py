#!/usr/bin/env python3
"""flu_mue.py [práctica…]: las grabaciones que lleva cada práctica de Acústica y Fluidos → af/<práctica>/mue.js. Se vuelve a pasar si cambia lo que suena en su s.js.
Son de dominio público (CC0: Kenney, OpenGameArt y freesound) y salen de las que ya prepararon Electromagnetismo (emo_mue.js, con emo-banco/mue.py), Ampliación (amp_mue.js, con amp_mue.py) y Cuántica (cua_mue.js, con oido/cua_mue.py). Cada página lleva solo las que usa. Las propias (gotas sueltas y un tapón que sale) están en common/flu_gra.js, que se rehace con
 python3 flu_mue.py haz <carpeta>: la de github.com/zuujis-cc0/opengameart-sound-effect-11 (OpenGameArt, CC0), con skippy-fish-water-sound-collection y fantasy-sound-effects-tinysized-sfx
 python3 flu_mue.py bucle <nombre> <archivo.wav>: añade a flu_gra.js un sonido continuo, que se repite sin costura (el abejorro de Modos normales, que sale de oido/abejorro.py)
 python3 flu_mue.py largo <carpeta>: añade a flu_gra.js el vaso que se llena, de Darcy-Weisbach (vaso1.wav, vaso2.wav y sus tonos, vaso.json, que salen de oido/vaso.py)
MUE = {nombre: [ganancia, [mp3 en base64, …], y en los sonidos continuos, un dato: cuánto dura la vuelta (s) o el tono cada medio segundo (Hz)]}; la ganancia las deja con la sonoridad de la pieza calculada a la que sustituyen (motor/son.js), y así la fuerza v de SON.golpe significa lo mismo en todas"""
import sys,re,json,os,subprocess,base64,numpy as np
from scipy.signal import butter,sosfilt,lfilter
AQ=os.path.dirname(os.path.abspath(__file__));AF=os.path.dirname(AQ);SR=44100
# nombre: [archivo, pieza, sonoridad que debe tener (dB, ponderación K, los 60 ms más fuertes)]
# Las teclas, los selectores, los interruptores, el relé y los topes son los «toques blandos» de Ampliación (amp_mue.py blando: sin agudos por encima de 1 o 2 kHz). Con los de Electromagnetismo, de 4 a 9 kHz, el profesor dijo que sonaban metálicos, «como de bolígrafo»
P={'boton':['amp_mue.js','boton',-25.5],'bascula':['amp_mue.js','bascula',-26.5],'muesca':['amp_mue.js','muesca',-28],'dial':['amp_mue.js','dial',-26.5],'rele':['amp_mue.js','palanca',-26],
 'gota':['flu_gra.js','gota',-22],'corcho':['flu_gra.js','corcho',-17],'tope':['amp_mue.js','tope',-22],'vidrio':['cua_mue.js','vidrio',-14],'madera':['cua_mue.js','madera',-23],'capsula':['emo_mue.js','capsula',-23.5]}
# los sonidos continuos: [archivo, pieza, quién los usa en s.js]
Q={'abejorro':['flu_gra.js','abejorro',r'SON\.vuelo\('],'vaso1':['flu_gra.js','vaso1',r'SON\.vaso\('],'vaso2':['flu_gra.js','vaso2',r'SON\.vaso\(']}
def lee(f):t=open(os.path.join(AQ,f),encoding='utf8').read();return json.JSONDecoder().raw_decode(t[re.search(r'const MU[AE]=',t).end():])[0]
def dec(b):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','-','-ac','1','-ar',str(SR),'-f','f32le','-'],input=base64.b64decode(b),capture_output=True).stdout,np.float32).astype(float)
def sonor(x):
    G=10**(4/20);Q=.7072;w=np.tan(np.pi*1681/SR);B=G**.4996;a0=1+w/Q+w*w;y=lfilter([(G+B*w/Q+w*w)/a0,2*(w*w-G)/a0,(G-B*w/Q+w*w)/a0],[1,2*(w*w-1)/a0,(1-w/Q+w*w)/a0],sosfilt(butter(2,38,'hp',fs=SR,output='sos'),np.pad(x,(0,4000))));n=int(.06*SR);return 10*np.log10(np.convolve(y**2,np.ones(n)/n,'same').max()+1e-12)
def haz(K):
    import glob
    busca=lambda n:glob.glob(K+'/**/'+n,recursive=True)[0]
    abre=lambda f:np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
    def mp3(x):return base64.b64encode(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','80k','-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=np.concatenate([np.zeros(64),x,np.zeros(500)]).astype(np.float32).tobytes(),capture_output=True).stdout).decode()
    def corta(x,a,b,lo,cae,s):
        y=sosfilt(butter(2,lo,'hp',fs=SR,output='sos'),x)[int(a*SR):int(b*SR)].copy();n=len(y);k=int(.0008*SR);y[:k]*=np.linspace(0,1,k);c=int(cae*SR);y[-c:]*=np.cos(np.linspace(0,np.pi/2,c))**1.5;return y*10**((s-sonor(y))/20)
    # gotas sueltas de una grabación de chapoteos: el golpecito y la burbuja que atrapa cada una
    w=abre(busca('swim.*'));O={'gota':[mp3(corta(w,a,b,220,.75*(b-a),-22)) for a,b in[(1.262,1.345),(1.628,1.700),(1.565,1.630),(.474,.550),(1.716,1.790),(.4185,.470)]]}
    w=abre(busca('vial-glass-uncork-01.*'));O['corcho']=[mp3(corta(w,.020,.260,90,.20,-17))]
    open(os.path.join(AQ,'flu_gra.js'),'w',encoding='utf8').write('// Grabaciones propias de Acústica y Fluidos, de dominio público (OpenGameArt, CC0), preparadas con common/flu_mue.py haz\nconst MUE='+json.dumps(O,separators=(',',':'))+';\n');print({k:[len(x) for x in v] for k,v in O.items()})
if sys.argv[1:2]==['haz']:haz(sys.argv[2]);sys.exit()
def anade(n,y,sr,hz,kb,dato):
    b=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-ar',str(hz),'-c:a','libmp3lame','-b:a',kb,'-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=y.astype(np.float32).tobytes(),capture_output=True).stdout
    O=lee('flu_gra.js');O[n]=[base64.b64encode(b).decode(),dato];t=open(os.path.join(AQ,'flu_gra.js'),encoding='utf8').read();i=t.index('const MUE=');open(os.path.join(AQ,'flu_gra.js'),'w',encoding='utf8').write(t[:i]+'const MUE='+json.dumps(O,separators=(',',':'))+';\n');print(n,len(O[n][0])//1024,'kB',dato)
def bucle(n,f):
    # la vuelta, con un poco más de lo mismo delante y detrás, para que dé igual dónde empiece de verdad el MP3; a 22 kHz, que no lleva nada por encima de 5
    from scipy.io import wavfile
    sr,x=wavfile.read(f);x=x/32768;anade(n,np.concatenate([x[-int(.12*sr):],x,x[:int(.20*sr)]]),sr,22050,'40k',round(len(x)/sr,6))
def largo(K):
    from scipy.io import wavfile
    T=json.load(open(K+'/vaso.json'))
    for n in T:sr,x=wavfile.read(K+'/'+n+'.wav');anade(n,x/32768,sr,24000,'40k',T[n])
if sys.argv[1:2]==['largo']:largo(sys.argv[2]);sys.exit()
if sys.argv[1:2]==['bucle']:bucle(*sys.argv[2:4]);sys.exit()
A={}
for a in sys.argv[1:] or 'rot vac vis dar arq ten den mod vib ond'.split():
    D=os.path.join(AF,a);T=open(D+'/s.js',encoding='utf8').read();U=[k for k in P if re.search(r"SON\.golpe\('"+k+"'",T) or k=='boton' and 'SON.crono(' in T or k=='gota' and 'SON.gota(' in T];O={}
    for k in U:
        f,q,s=P[k];A.setdefault(f,lee(f));L=A[f][q];O[k]=[round(10**((s-np.mean([sonor(dec(b)) for b in L]))/20),3),L]
    for k,(f,q,r) in Q.items():
        if re.search(r,T):A.setdefault(f,lee(f));L=A[f][q];O[k]=[1,L[:1],L[1]]
    open(D+'/mue.js','w',encoding='utf8').write('// Las grabaciones que usa esta práctica, de dominio público (CC0). Lo escribe common/flu_mue.py; no se toca a mano\nconst MUE='+json.dumps(O,separators=(',',':'))+';\n');print(a,{k:v[0] for k,v in O.items()},sum(len(x) for v in O.values() for x in v[1])//1024,'kB')
