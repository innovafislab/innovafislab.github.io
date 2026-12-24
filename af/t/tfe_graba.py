"""tfe_graba.py <práctica>: monta las grabaciones de una práctica de Termodinámica y las deja en af/<práctica>/grab.js (MP3 en base64).
Todas salen de colecciones de dominio público (CC0) y no están en el repositorio. Se bajan con git clone --filter=blob:none --no-checkout y git checkout de cada carpeta, en /home/claude/w/oido/k:
 L: github.com/Robj1925/free-sfx-library, sounds/lavender-cc0-sounds (Abstraction «bb - …», rubberduck «100-CC0-wood-metal-SFX», Kenney)
 W: github.com/zuujis-cc0/opengameart-sound-effect-11, 68-workshop-sounds (OpenGameArt)
af/oido/oido.py dice qué cree que suena (hace falta su modelo)."""
import sys,subprocess,base64,json,numpy as np
from scipy.signal import butter,sosfiltfilt
SR=44100;H='/home/claude/w/';L=H+'oido/k/free-sfx-library/sounds/lavender-cc0-sounds/';W=H+'oido/k/opengameart-sound-effect-11/68-workshop-sounds/workshop/workshop/workshop - ';T=L+'bb - Toolbox Rummaging (Sept 2021)/';M=L+'bb - Smol Mechanisms (May 2021)/';R=L+'100-CC0-wood-metal-SFX/';K=L+'kenney_impactsounds/Audio/';B=L+'bb - Keyboard Sounds (Mar 2021)/';C=L+'BB_Retail Therapy Sample Pack/'
def lee(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
def bp(x,lo=0,hi=0,n=2):
    if lo:x=sosfiltfilt(butter(n,lo,'hp',fs=SR,output='sos'),x)
    if hi:x=sosfiltfilt(butter(n,hi,'lp',fs=SR,output='sos'),x)
    return x
rms=lambda x:np.sqrt((x**2).mean())
def nivela(x,w=.05): # quita las subidas y bajadas de la grabación, para poner las de la vuelta
    k=int(w*SR);e=np.sqrt(np.convolve(x*x,np.ones(k)/k,'same'))+1e-4;return x*np.clip(np.median(e)/e,.35,2.6)
def trozo(x,a,s):m=int(s*SR);y=x[int(a*SR):int(a*SR)+m];return np.pad(y,(0,m-len(y)))
def une(xs,m,f=.03): # empalma trozos con fundido
    k=int(f*SR);o=np.zeros(m);p=0
    for x in xs:
        w=np.ones(len(x));w[:k]=np.sin(np.linspace(0,np.pi/2,k));w[-k:]=np.cos(np.linspace(0,np.pi/2,k));e=min(m-p,len(x));o[p:p+e]+=(x*w)[:e];p+=len(x)-k
        if p>=m:break
    return o
# un golpe: desde a (s) dura s; k: tono; el final se apaga solo
def suelto(f,a,s,lo=60,hi=12000,k=1.,g=1.,cola=.5):
    x=trozo(bp(lee(f),lo,hi),a,s*k)
    if k!=1:x=np.interp(np.arange(int(len(x)/k))*k,np.arange(len(x)),x)
    n=len(x);c=int(n*cola);x[-c:]*=np.cos(np.linspace(0,np.pi/2,c))**1.6;x[:44]*=np.linspace(0,1,44);return g*x/abs(x).max()
def suma(*q): # (sonido, retraso)
    n=max(int(t*SR)+len(x) for x,t in q);o=np.zeros(n)
    for x,t in q:i=int(t*SR);o[i:i+len(x)]+=x
    return o/abs(o).max()
# tres vueltas de una manivela de hierro: acero que roza (cepillo metálico), el retumbar de la base y el juego del mango en su eje, dos toques por vuelta
def manivela(Tv=.6,seed=5,gb=1.,gr=1.05,gc=.85):
    N=int(Tv*SR);n=3*N;t=np.arange(n)/SR;th=2*np.pi*t/Tv;B3=bp(lee(T+'Big Metal Brush 3.wav'),260,9500);B1=bp(lee(T+'Big Metal Brush 1.wav'),260,9500);P=bp(lee(M+'Pipe Wrench 6.wav'),300,10500);Q=bp(lee(W+'quiet scrape.wav'),70,1100);rg=np.random.default_rng(seed)
    b=nivela(une([trozo(B3,.30,.66),trozo(B1,1.42,.66),trozo(B1,2.45,.6),trozo(B3,1.45,.5)],n));b/=rms(b);r=nivela(trozo(Q,.6,n/SR),.1);r/=rms(r)
    y=gb*.10*b*(.62+.38*np.sin(th+.3)+.10*np.sin(2*th+1.1))+gr*.10*r*(.7+.3*np.cos(th+.4));C=[(.066,.13,.55),(.135,.10,1.),(.40,.14,.8),(.475,.12,1.),(.665,.14,.7),(.805,.11,1.),(1.03,.12,.8),(1.145,.12,.8)];o=rg.permutation(len(C));j=0
    for v in range(3):
        for fr,g in((.08,1.),(.57,.55)):
            c0,d,k=C[o[j%len(C)]];j+=1;z=trozo(P,c0,d);z=z*np.cos(np.linspace(0,np.pi/2,len(z)))**.7;z/=abs(z).max();i=int((v+fr+rg.normal(0,.012))*N)%n;e=min(len(z),n-i);y[i:i+e]+=gc*g*(.8+.4*rg.random())*.34*z[:e]
    f=int(.006*SR);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f);return y/abs(y).max()
# las que comparten varias prácticas: una tecla blanda, la muesca de una rueda y un golpe de nudillos en la mesa
TECLA={'tecla':(lambda:suelto(B+'Keyboard - Key 1.wav',0,.085,150,9000),56),'muesca':(lambda:suelto(B+'Model D - Switch 7.wav',.094,.10,120,10000),56)}
MESA={'mesa':(lambda:suma((suelto(T+'Big Thump.wav',.462,.50,45,2600,k=1.18),0),(suelto(T+'Good Thunk.wav',0,.26,60,3500,k=.95,g=.4),.003)),56)}
CIRC={'pulsa':(lambda:suelto(B+'Button - Push 1.wav',.010,.110,90,10000),64),'suelta':(lambda:suelto(B+'Button - Push 1.wav',.118,.13,90,10000),56)}
RECETAS={'tfe-metales':{**TECLA,**MESA,**CIRC,
 # una clavija que entra en su hembrilla: un roce corto y el tope
 'clavija':(lambda:suma((suelto(C+'Plastic Fidgeting 2.wav',0,.20,300,9000,g=.35),0),(suelto(B+'Button - Push 1.wav',.010,.10,120,9000,k=.8,g=.9),.10)),56)},
 'tfe-gases':{**TECLA,**MESA,
 # el pulsador del circuito, al apretarlo y al soltarlo
 'pulsa':(lambda:suelto(B+'Button - Push 1.wav',.010,.110,90,10000),64),'suelta':(lambda:suelto(B+'Button - Push 1.wav',.118,.13,90,10000),56),
 # el macho esmerilado de la llave, que gira en su vaso, y el vidrio de la botella, grande y con aire dentro
 'esmeril':(lambda:suelto(C+'Ceramic Bowl 6.wav',1.22,.50,260,10500,cola=.35),64),'vidrio':(lambda:suelto(L+'100-CC0-SFX/glass_04.ogg',.097,.50,150,9000,k=.62),64)},
 'tfe-mec':{
 'giro':(manivela,72),
 # el cilindro se desenrosca y se deja en la mesa; el de aluminio suena más claro
 'rosca':(lambda:suma((suelto(M+'Pipe Wrench 4.wav',.40,.22,300,9000,g=.7),0),(suelto(M+'Pipe Wrench 4.wav',.74,.24,300,9000,g=.8),.24)),64),
 'laton':(lambda:suma((suelto(W+'metal tapping.wav',1.453,.42,90,12000,k=.72,g=.9),0),(suelto(T+'Good Thunk.wav',0,.30,60,3000,g=.6),0)),64),
 'alum':(lambda:suma((suelto(W+'metal tapping.wav',1.453,.42,90,12000,k=1.25,g=.9),0),(suelto(T+'Good Thunk.wav',0,.30,60,3000,k=1.3,g=.35),0)),64),
 # pesas de fundición: la de 5 kg da un golpe sordo en la madera; el gancho, un tintineo
 'pesa5':(lambda:suma((suelto(T+'Big Thump.wav',.462,.62,40,2600,g=1.),0),(suelto(T+'Good Thunk.wav',0,.3,60,3500,k=.8,g=.5),.004)),64),
 'pesa1':(lambda:suelto(T+'Good Thunk.wav',0,.34,60,5000,k=1.05),56),
 'gancho':(lambda:suelto(T+'Metal Hinge 2.wav',.02,.52,300,11000),64),
 'muelle':(lambda:suelto(R+'metal_spring_02.ogg',0,.42,200,9000),64)}}
RECETAS['tfe-joule']={**TECLA,**MESA,
 # el volante de una botella, que gira en su rosca, y el tope al cerrarlo
 'valv':(lambda:suma((suelto(M+'Pipe Wrench 4.wav',.40,.23,200,6800,k=.76,g=.75),0),(suelto(M+'Pipe Wrench 4.wav',.70,.25,200,6800,k=.76,g=.95),.25),(suelto(M+'Pipe Wrench 4.wav',1.10,.16,200,6800,k=.76,g=.45),.50)),64),
 'tope':(lambda:suelto(W+'metal tapping.wav',1.453,.26,160,9000,k=.82),56),
 # la goma que entra en su boquilla
 'goma':(lambda:suelto(C+'Cork Lid 2.wav',.560,.20,80,5200,k=.88),56)}
RECETAS['tfe-metales'].update({k:RECETAS['tfe-mec'][k] for k in('laton','alum')})
def mp3(x,kb):
    p=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a',f'{kb}k','-map_metadata','-1','-id3v2_version','0','-f','mp3','-'],input=(x*.89).astype(np.float32).tobytes(),capture_output=True);return p.stdout
if __name__=='__main__':
    a=sys.argv[1];O={};S=0
    for k,(f,kb) in RECETAS[a].items():
        x=f();b=mp3(x,kb);O[k]=base64.b64encode(b).decode();S+=len(O[k]);print('%-9s %.2f s %5.1f kB'%(k,len(x)/SR,len(O[k])/1024))
        if '-w' in sys.argv:
            from scipy.io import wavfile;wavfile.write('/tmp/son/%s_%s.wav'%(a,k),SR,(x*.89*32767).astype(np.int16))
    open(H+'taller/af/'+a+'/grab.js','w').write('// Grabaciones de dominio público (CC0), montadas con af/t/tfe_graba.py, que dice de dónde sale cada una\nSON.graba('+json.dumps(O,separators=(',',':'))+');\n');print('total %.0f kB'%(S/1024))
