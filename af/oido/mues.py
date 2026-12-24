"""mues.py salida.js "nombre=archivo:ms[:graves[:agudos[:tono]]]" …: mete grabaciones sueltas (de dominio público) en una práctica. Quita el silencio del principio, recorta a ms, filtra (Hz), cambia el tono y las guarda en 22 050 Hz y 8 bits (ley μ). En s.js, muestras(MUESTRAS) las deja listas para SON.golpe(nombre).
Las que usan las prácticas de Física son de Kenney (www.kenney.nl), CC0: «Impact Sounds» e «Interface Sounds»; no están en el repositorio"""
import sys,subprocess,base64,json,numpy as np
from scipy.signal import butter,sosfilt,resample_poly
SR=44100;O={}
for a in sys.argv[2:]:
    n,r=a.split('=');q=r.split(':');f=q[0];ms=float(q[1]);lo=float(q[2] or 0) if len(q)>2 else 0;hi=float(q[3] or 0) if len(q)>3 else 0;tn=float(q[4] or 1) if len(q)>4 else 1
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
    i=int(np.argmax(abs(x)>.03*abs(x).max()));x=x[max(0,i-8):]
    if tn!=1:x=np.interp(np.arange(int(len(x)/tn))*tn,np.arange(len(x)),x)
    if lo:x=sosfilt(butter(2,lo,'hp',fs=SR,output='sos'),x)
    if hi:x=sosfilt(butter(3,hi,'lp',fs=SR,output='sos'),x)
    x=x[:int(ms*SR/1000)];k=int(len(x)*.55);x[-k:]*=np.cos(np.linspace(0,np.pi/2,k))**1.5;x=resample_poly(x,1,2);x/=abs(x).max()
    m=np.sign(x)*np.log1p(255*abs(x))/np.log(256);O[n]=base64.b64encode(np.round(m*127).astype(np.int8).tobytes()).decode();print(n,len(x),'muestras',len(O[n])//1024,'kB',file=sys.stderr)
open(sys.argv[1],'w').write('// Grabaciones de dominio público (Kenney, CC0), con af/oido/mues.py\nconst MUESTRAS='+json.dumps(O,separators=(',',':'))+';\n')
