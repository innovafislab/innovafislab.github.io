"""fis_tiron.py <carpeta con las grabaciones> : el tirón de los hilos de la rueda de Maxwell al llegar abajo → fis-max/mue.js
Con grabaciones de dominio público (Kenney, CC0): el golpe sordo es el de las pesas de Newton en el suelo («suelo», de fis-new/m.js) y, encima, más flojo, una correa de cuero que se tensa (rpg-audio/handleSmallLeather). Sin agudos por encima de 2 kHz, sin eco y sin tono: con un zumbido calculado, el profesor dijo que era horrible.
La correa se tensa durante 36 ms y ahí da el golpe: lo mismo que tardan los hilos en frenar la rueda, media vuelta del eje"""
import sys,os,re,json,base64,subprocess,glob,numpy as np
from scipy.signal import butter,sosfiltfilt,sosfilt,lfilter,resample
SR=44100;AF=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def fil(x,lo,hi,o):return sosfiltfilt(butter(o,[lo,hi],'band',fs=SR,output='sos'),np.pad(x,4000))[4000:-4000]
def kw(x):# volumen (dB, ponderado K) de los 60 ms más fuertes
    G=10**(4/20);Q=.7072;w=np.tan(np.pi*1681/SR);B=G**.4996;a0=1+w/Q+w*w;y=lfilter([(G+B*w/Q+w*w)/a0,2*(w*w-G)/a0,(G-B*w/Q+w*w)/a0],[1,2*(w*w-1)/a0,(1-w/Q+w*w)/a0],sosfilt(butter(2,38,'hp',fs=SR,output='sos'),np.pad(x,(0,4000))));m=int(.06*SR);return 10*np.log10(np.convolve(y**2,np.ones(m)/m,'same').max()+1e-20)
def sua(x,at,cola,fin):t=np.arange(len(x))/SR;return x*np.minimum(1,t/at)*np.where(t<fin,1,np.exp(-(t-fin)/cola))
def suelo():
    t=open(AF+'/fis-new/m.js',encoding='utf8').read();b=np.frombuffer(base64.b64decode(json.loads(re.search(r'const MUESTRAS=(\{.*?\});',t,re.S)[1])['suelo']),np.int8).astype(float);y=np.sign(b)*(256**(abs(b)/127)-1)/255*.9;x=np.zeros(2*len(y));x[::2]=y;x[1:-1:2]=(y[:-1]+y[1:])/2;return x
def tiron(cu,r):
    b=resample(suelo(),int(len(suelo())/r));b=sua(fil(np.pad(b,(0,2000)),62,430,2)[:int(.17*SR)],.006,.030,.045);s=sua(fil(cu,170,2200,1)[int(.062*SR):int(.180*SR)],.014,.016,.050);y=np.zeros(int(.24*SR))
    for x,t,k in((b,.026,0),(s,0,-4)):i=int(t*SR);y[i:i+len(x)]+=x*10**((k-kw(x))/20)
    return y*10**((-20-kw(y))/20) # con v=1, a −20 dB
mp3=lambda x:base64.b64encode(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','96k','-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=np.concatenate([np.zeros(64),x,np.zeros(500)]).astype(np.float32).tobytes(),capture_output=True).stdout).decode()
cu=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',glob.glob(sys.argv[1]+'/**/handleSmallLeather.*',recursive=True)[0],'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
L=[mp3(tiron(cu,r)) for r in(1,.92)]
open(AF+'/fis-max/mue.js','w',encoding='utf8').write('// Grabaciones de dominio público (Kenney, CC0), preparadas con af/oido/fis_tiron.py\nconst MUE='+json.dumps({'tiron':[1,L]},separators=(',',':'))+';\n');print([len(x) for x in L])
