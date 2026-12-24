"""mue.py <game-sound-effects> <space-station-14> : prepara las grabaciones de las prácticas de Electromagnetismo → common/emo_mue.js
Todas son de dominio público (CC0) y ninguna está entera en el repositorio:
 - k/ : npm pack game-sound-effects, carpeta package/public/sounds (Kenney, www.kenney.nl; OpenGameArt)
 - s/ : github.com/space-wizards/space-station-14, carpeta Resources/Audio, solo archivos que su attributions.yml marca CC0-1.0: buzz_loop (Duasun, freesound 712127), utilityknifeopen (FilmOrbit, 554299), id_insert (Dakamakat, 717370)
De cada una se recorta el trozo que hace falta, se le quitan los graves de la sala y se iguala el volumen; algunas piezas se montan con dos trozos seguidos. Se guarda en MP3"""
import sys,subprocess,base64,json,os,numpy as np
from scipy.signal import butter,sosfilt,lfilter,resample,find_peaks
SR=44100;D={'k':sys.argv[1],'s':sys.argv[2]};AQ=os.path.dirname(os.path.abspath(__file__));SAL=os.path.join(AQ,'../common/emo_mue.js')
U='k/ui-audio/switch%d.mp3';R='k/rpg-audio/';I='k/impact-sounds/';N='s/Weapons/utilityknifeopen.ogg';T='s/Machines/id_insert.ogg';DA='k/casino-audio/die-throw-2.mp3'
# pieza: sonoridad (dB, ponderación K, los 60 ms más fuertes), graves que se quitan (Hz) y variantes; cada variante, sus trozos [archivo, desde, hasta (s), en qué instante (s), volumen, tono]
L={
 'boton':[-22,160,[[U%33,.100,.330,0,1,1]],[[U%34,.000,.230,0,1,1]],[[U%38,.012,.250,0,1,1]]],                         # tecla: baja y vuelve
 'bascula':[-20.5,120,[[U%16,.000,.110,0,1,.86]],[[R+'metalClick.mp3',.084,.215,0,1,.92]],[[U%21,.000,.120,0,1,.84]]],     # interruptor de red
 'muesca':[-25,140,[[N,.0830,.1195,0,1,.92]],[[N,.1610,.1930,0,1,.92]],[[N,.2230,.2850,0,1,.92]],[[U%27,.004,.080,0,1,1]]], # selector pequeño con muescas
 'dial':[-23.5,130,[[U%22,.012,.100,0,1,.90]],[[U%23,.010,.095,0,1,.90]],[[U%25,.022,.110,0,1,.90]],[[U%32,.000,.090,0,1,.90]]], # el selector grande de un polímetro
 'palanca':[-19.5,110,[['k/opengameart/lever-1.mp3',0,.120,0,1,1],[R+'metalClick.mp3',.262,.36,.018,.5,.95]],[['k/opengameart/lever-2.mp3',0,.120,0,1,1],[R+'metalClick.mp3',.084,.19,.016,.45,.95]]], # conmutador de cuchillas
 'enchufa':[-23.5,220,[[T,.024,.250,0,1,1]],[[T,.024,.090,0,1,1.06],[T,.145,.250,.095,1,1.05]],[[T,.024,.090,0,1,.95],[T,.145,.250,.135,1,.95]]], # clavija que entra y hace tope
 'saca':[-26,260,[[R+'drawKnife2.mp3',.060,.110,0,.30,1],[T,.024,.100,.030,1,1.04]],[[R+'drawKnife1.mp3',.060,.115,0,.26,1],[T,.024,.100,.038,1,.96]]],
 'salto':[-17.5,90,[['k/opengameart/lever-1.mp3',0,.200,0,1,.90],[R+'metalLatch.mp3',.026,.16,.004,.6,1]],[['k/opengameart/lever-2.mp3',0,.180,0,1,.88],[R+'metalLatch.mp3',.026,.16,.006,.6,.95]]], # disyuntor
 'apoya':[-18.5,45,[[DA,0,.110,0,1,.62],[DA,.143,.255,.034,.35,.70]],[[DA,.143,.255,0,1,.63],[DA,.273,.390,.041,.32,.72]],[[DA,.273,.390,0,1,.62],[DA,0,.110,.027,.34,.70]]], # un aparato en la mesa
 'capsula':[-23,90,[[DA,0,.110,0,1,1]],[[DA,.143,.255,0,1,1]],[[DA,.273,.390,0,1,1]]],                   # una pieza pequeña en la mesa
 'hierro':[-17,50,[[I+'impactPlank_medium_004.mp3',0,.26,0,1,.90],['k/opengameart/hammer-2.mp3',0,.16,.001,.55,1]],[[I+'impactPlank_medium_003.mp3',0,.26,0,1,.90],['k/opengameart/hammer-2.mp3',0,.16,.001,.50,.94]]], # el hierro de un núcleo en la mesa
 'yugo':[-17,140,[[I+'impactPlate_light_000.mp3',0,.20,0,1,1],[I+'impactPlate_light_001.mp3',0,.20,.019,.6,1]],[[I+'impactPlate_light_001.mp3',0,.20,0,1,.96],[I+'impactPlate_light_000.mp3',0,.20,.023,.6,1.03]]], # hierro contra hierro
 'tope':[-25,300,[[R+'beltHandle1.mp3',.099,.210,0,1,.85]],[['k/opengameart/hammer-5.mp3',0,.200,0,1,1]],[['k/opengameart/dishes-2.mp3',.048,.170,0,1,.90]]], # una pieza fina de metal que da en otra
}
def sonor(x):
    # ponderación K: +4 dB por encima de 1,7 kHz y sin lo que baja de 38 Hz
    G=10**(4/20);Q=.7072;w=np.tan(np.pi*1681/SR);B=G**.4996;a0=1+w/Q+w*w;y=lfilter([(G+B*w/Q+w*w)/a0,2*(w*w-G)/a0,(G-B*w/Q+w*w)/a0],[1,2*(w*w-1)/a0,(1-w/Q+w*w)/a0],hp(np.pad(x,(0,4000)),38));n=int(.06*SR);return 10*np.log10(np.convolve(y**2,np.ones(n)/n,'same').max()+1e-12)
def lee(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',os.path.join(D[f[0]],f[2:]),'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True);return np.frombuffer(r.stdout,np.float32).astype(float)
def hp(x,f):return sosfilt(butter(2,f,'hp',fs=SR,output='sos'),x) if f else x
def mp3(x,k):
    p=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a',k,'-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stdout;return base64.b64encode(p).decode()
def trozo(f,a,b,lo,k):
    x=hp(lee(f),lo)[int(a*SR):int(b*SR)].copy();n=int(len(x)*.35);x[-n:]*=np.cos(np.linspace(0,np.pi/2,n))**1.5;j=int(.0006*SR);x[:j]*=np.linspace(0,1,j);x/=abs(x).max();return resample(x,int(len(x)/k)) if k!=1 else x
O={};tot=0
for n,(db,lo,*V) in L.items():
    O[n]=[]
    for v in V:
        P=[(trozo(f,a,b,lo,k),int(t*SR),g) for f,a,b,t,g,k in v];x=np.zeros(max(len(p)+t for p,t,_ in P)+64)
        for p,t,g in P:x[64+t:64+t+len(p)]+=g*p
        x*=10**((db-sonor(x))/20);m=abs(x).max();x*=min(1,.95/m);x=np.concatenate([x,np.zeros(600)]);O[n].append(mp3(x,'96k'));tot+=len(O[n][-1]);print('%-8s %4d ms %6d bytes  %.1f dB  pico %.2f'%(n,len(x)*1000//SR,len(O[n][-1]),sonor(x),abs(x).max()),file=sys.stderr)
# el cursor del reóstato, metal con metal. 'raspa': tres trozos seguidos de una hoja de acero que corre sobre otra; 'vueltas': doce golpecitos sueltos de un trinquete de acero, uno cada 32 ms. Al mover el cursor se toma, por cada vuelta del hilo, un pellizco de los primeros y uno de los segundos
O['raspa']=[]
for f,a,b in[(R+'drawKnife1.mp3',.028,.190),(R+'drawKnife2.mp3',.045,.215),(R+'drawKnife3.mp3',.100,.225)]:
    x=hp(lee(f),500)[int(a*SR):int(b*SR)].copy();w=int(.020*SR);e=np.sqrt(np.convolve(np.pad(x**2,w,'reflect'),np.hanning(w)/np.hanning(w).sum(),'same')[w:-w]);x=np.clip(x/e,-3.6,3.6);x*=.9/abs(x).max();O['raspa'].append(mp3(np.concatenate([np.zeros(64),x,np.zeros(600)]),'96k'));tot+=len(O['raspa'][-1]);print('raspa    %4d ms'%(len(x)*1000//SR),file=sys.stderr)
W=hp(lee('k/opengameart/wrench-2.mp3'),900);e=np.sqrt(np.convolve(W**2,np.ones(44)/44,'same'));P,_=find_peaks(np.maximum(0,e[66:]-e[:-66]),height=.02,distance=int(.006*SR));n=int(.032*SR);G=[]
for i in P:
    b=W[i-9:i-9+int(.030*SR)].copy()
    if len(b)==int(.030*SR) and e[i-69:i-9].max()<.35*e[i:i+400].max():b/=abs(b[:500]).max();b=np.clip(b,-1,1)*np.exp(-np.arange(len(b))/(len(b)*.45));b[:9]*=np.linspace(0,1,9);b[-200:]*=np.linspace(1,0,200);G.append(np.pad(b,(0,n-len(b))))
G=[G[round(i*(len(G)-1)/11)] for i in range(12)];O['vueltas']=[mp3(np.concatenate([np.zeros(64)]+G+[np.zeros(600)])*.85,'96k')];tot+=len(O['vueltas'][0]);print('vueltas  %d golpes'%len(G),file=sys.stderr)
# el zumbido de un núcleo a 50 Hz: un bucle con un número entero de periodos, el que mejor empalma; lleva un poco de más por los dos lados
x=lee('s/Machines/buzz_loop.ogg');x=sosfilt(butter(2,6000,'lp',fs=SR,output='sos'),hp(x,70));i=int(.12*SR);w=int(.06*SR);T_=min(range(int(2*SR)-500,int(2*SR)+500),key=lambda t:((x[i:i+w]-x[i+t:i+t+w])**2).sum());h=int(.05*SR);y=x[i:i+T_].copy();u=np.linspace(0,1,h);y[:h]=y[:h]*u+x[i+T_:i+T_+h]*(1-u);y*=.5/abs(y).max();m=int(.06*SR);O['nucleo']=[mp3(np.concatenate([y[-m:],y,y[:m]]),'64k')];tot+=len(O['nucleo'][0]);BU=[.03,round(.03+len(y)/SR,6)]
open(SAL,'w',encoding='utf8').write('// Grabaciones de dominio público (Kenney, OpenGameArt y freesound, CC0), preparadas con af/emo-banco/mue.py; MUEB: de qué segundo a qué segundo se repite el zumbido\nconst MUE='+json.dumps(O,separators=(',',':'))+',MUEB='+json.dumps(BU)+';\n')
print('total',tot//1024,'kB',file=sys.stderr)
if len(sys.argv)>3:
    from scipy.io import wavfile
    os.makedirs(sys.argv[3],exist_ok=True)
    for n,V in O.items():
        for i,s in enumerate(V):
            p=os.path.join(sys.argv[3],'m_%s_%d'%(n,i));open(p+'.mp3','wb').write(base64.b64decode(s));subprocess.run(['ffmpeg','-y','-v','error','-i',p+'.mp3',p+'.wav'])
