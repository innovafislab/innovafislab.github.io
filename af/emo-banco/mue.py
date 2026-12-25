"""mue.py <game-sound-effects> [carpeta] : prepara los sonidos de las prácticas de Electromagnetismo → common/emo_mue.js
Casi todos se calculan: mandos, teclas, clavijas y piezas que se dejan en la mesa. El profesor oyó primero unas grabaciones «huecas y distantes» (casi toda la energía entre 400 y 1200 Hz y con eco) y otras «súper metálicas, súper agudas» (centradas en 5-9 kHz). De ahí las reglas de estos:
 - nada por encima de 4 kHz y nada que cante: cada pieza vibra en varios tonos y todos se apagan en una a seis milésimas
 - sin eco de sala y bajos: acompañan, no llaman la atención
Solo el cursor del reóstato sale de grabaciones de dominio público (CC0; Kenney y OpenGameArt, en npm pack game-sound-effects, carpeta package/public/sounds). Con una carpeta detrás, deja allí todo en .wav; se miran con af/oido y con suena.js"""
import sys,subprocess,base64,json,os,numpy as np
from scipy.signal import butter,sosfilt,lfilter,find_peaks
from scipy.io import wavfile
SR=44100;K=sys.argv[1];AQ=os.path.dirname(os.path.abspath(__file__));SAL=os.path.join(AQ,'../common/emo_mue.js');rg=np.random.default_rng(11);U=rg.uniform
def pas(x,f,t,n=2):return sosfilt(butter(n,f,t,fs=SR,output='sos'),x)
# un golpe. M: lo que vibra [Hz, nivel, en cuánto se apaga (s)]; r: el roce del contacto [nivel, en cuánto se apaga (s), tope de agudos (Hz)]
def golpe(M,r,dur=.06):
    n=int(dur*SR);t=np.arange(n)/SR;o=np.zeros(n)
    for f,g,d in M:o+=g*U(.85,1.15)*np.sin(2*np.pi*f*U(.95,1.05)*t+U(0,.5))*np.exp(-t/(d*U(.9,1.1)))*(1-np.exp(-t/.00045))
    q=pas(pas(U(-1,1,n+400),r[2],'lp'),350,'hp',1)[400:];return o+r[0]*q/abs(q).max()*np.exp(-t/r[1])*(1-np.exp(-t/.00035))
# algo que roza durante T segundos, entre lo y hi (Hz); s: en qué parte suena más
def roce(T,n,lo,hi,s):
    m=int(T*SR);r=pas(pas(U(-1,1,m+600),hi,'lp'),lo,'hp')[600:];u=np.arange(m)/m;e=np.where(u<s,u/s,(1-u)/(1-s));k=np.arange(0,m+400,200);return n*r/abs(r).max()*np.interp(np.arange(m),k,U(.55,1.25,len(k)))*e*e*(3-2*e)
def junta(dur,*P):
    o=np.zeros(int(dur*SR))
    for x,t,g in P:i=int(t*SR);n=min(len(x),len(o)-i);o[i:i+n]+=g*x[:n]
    return o
ec=lambda t:t+.004
# pieza: sonoridad (dB, ponderación K, los 60 ms más fuertes), cuántas variantes y cómo se hace
S={
 'dial':(-30,5,lambda:junta(.11,(golpe([(165,.24,.0052),(330,.26,.0038),(800,.34,.0017),(1350,.46,.0015),(2100,.34,.0011),(3000,.14,.0008)],(.55,.0014,3400)),0,1))), # el selector de un polímetro
 'muesca':(-34,5,lambda:junta(.11,(golpe([(240,.22,.0040),(520,.26,.0023),(1100,.40,.0014),(1800,.40,.0011),(2700,.18,.0008)],(.52,.0011,3600)),0,1))),             # selector pequeño
 'boton':(-32,3,lambda:junta(.20,(golpe([(150,.24,.0058),(310,.28,.0040),(780,.36,.0019),(1250,.44,.0016),(1900,.28,.0012),(2700,.10,.0009)],(.50,.0015,3000)),0,1),(golpe([(230,.22,.0042),(480,.26,.0026),(1000,.40,.0016),(1650,.34,.0012),(2400,.14,.0009)],(.46,.0012,3200)),U(.105,.130),.32))), # tecla: baja y vuelve
 'bascula':(-29,3,lambda:junta(.11,(golpe([(125,.32,.0080),(250,.34,.0054),(620,.38,.0026),(1050,.42,.0018),(1600,.28,.0014),(2300,.10,.0010)],(.50,.0019,2700)),0,1),(golpe([(300,.26,.0034),(900,.42,.0017),(1500,.34,.0013)],(.42,.0012,2800)),.0095,.20))), # interruptor de red
 'palanca':(-29,3,lambda:junta(.11,(golpe([(140,.28,.0070),(290,.32,.0048),(690,.38,.0023),(1150,.42,.0018),(1750,.28,.0014),(2600,.10,.0010)],(.50,.0017,2900)),0,1),(golpe([(330,.24,.0032),(980,.42,.0016),(1650,.30,.0012)],(.42,.0012,3000)),.0130,.24))), # conmutador de una caja
 'salto':(-26,2,lambda:junta(.12,(golpe([(110,.36,.0095),(220,.38,.0066),(540,.40,.0032),(940,.40,.0021),(1500,.26,.0015)],(.52,.0022,2600)),0,1),(golpe([(280,.28,.0036),(860,.42,.0018),(1450,.30,.0013)],(.42,.0013,2800)),.0080,.30))), # disyuntor
 'enchufa':(-31,3,lambda:(lambda t:junta(.15,(roce(ec(t),.13,700,2800,.8),0,1),(golpe([(160,.28,.0066),(320,.30,.0044),(720,.38,.0021),(1200,.38,.0016),(1850,.20,.0012)],(.44,.0015,2600)),t,1)))(U(.052,.064))), # clavija que entra rozando y hace tope
 'saca':(-35,3,lambda:junta(.12,(golpe([(200,.24,.0044),(420,.28,.0030),(950,.40,.0017),(1500,.32,.0013),(2200,.12,.0009)],(.42,.0012,2800)),0,.8),(roce(U(.048,.060),.15,700,2800,.18),.004,1))), # y sale
 'apoya':(-27,3,lambda:(lambda M:junta(.16,(golpe(M,(.34,.0030,1500),.11),0,1),(golpe(M,(.30,.0026,1600),.09),U(.030,.040),.32)))([(92,.50,.0135),(182,.50,.0088),(370,.34,.0048),(720,.20,.0025),(1200,.08,.0016)])), # un aparato en la mesa
 'capsula':(-32,3,lambda:junta(.12,(golpe([(210,.30,.0056),(430,.34,.0034),(820,.36,.0020),(1400,.24,.0014),(2100,.08,.0010)],(.42,.0014,2600)),0,1),(golpe([(260,.30,.0040),(700,.36,.0020),(1300,.24,.0013)],(.36,.0012,2600)),U(.020,.028),.22))), # una pieza pequeña en la mesa
 'hierro':(-25,2,lambda:junta(.16,(golpe([(84,.58,.0175),(168,.50,.0110),(345,.36,.0062),(880,.15,.0038),(1650,.06,.0026)],(.34,.0032,1700),.14),0,1))), # el hierro de un núcleo en la mesa
 'yugo':(-26,2,lambda:junta(.16,(golpe([(236,.40,.0120),(610,.36,.0085),(1360,.26,.0066),(2250,.12,.0046)],(.40,.0024,3000),.12),0,1),(golpe([(250,.34,.0090),(650,.34,.0066),(1450,.24,.0050)],(.36,.0020,3000),.10),U(.017,.023),.42))), # hierro contra hierro
 'tope':(-36,3,lambda:junta(.11,(golpe([(460,.20,.0040),(980,.38,.0026),(1650,.36,.0020),(2500,.14,.0014)],(.40,.0011,3200)),0,1))), # una pieza fina que da en otra
}
def sonor(x):
    # ponderación K: +4 dB por encima de 1,7 kHz y sin lo que baja de 38 Hz
    G=10**(4/20);Q=.7072;w=np.tan(np.pi*1681/SR);B=G**.4996;a0=1+w/Q+w*w;y=lfilter([(G+B*w/Q+w*w)/a0,2*(w*w-G)/a0,(G-B*w/Q+w*w)/a0],[1,2*(w*w-1)/a0,(1-w/Q+w*w)/a0],pas(np.pad(x,(0,4000)),38,'hp'));n=int(.06*SR);return 10*np.log10(np.convolve(y**2,np.ones(n)/n,'same').max()+1e-12)
def mp3(x):return base64.b64encode(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','96k','-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stdout).decode()
# un MP3 tan corto a veces no se reconoce: se comprueba, y si no, se hace otro
def vale(b):return len(subprocess.run(['ffmpeg','-v','error','-i','-','-f','f32le','-'],input=base64.b64decode(b),capture_output=True).stdout)>4000
O={}
for k,(db,n,f) in S.items():
    O[k]=[]
    while len(O[k])<n:
        x=f();x[-88:]*=np.linspace(1,0,88);x=np.concatenate([np.zeros(64),x,np.zeros(600)]);x*=10**((db-sonor(x))/20);b=mp3(x)
        if vale(b):O[k].append(b)
# el cursor del reóstato, metal con metal. 'raspa': tres trozos seguidos de una hoja de acero que corre sobre otra; 'vueltas': doce golpecitos sueltos de un trinquete de acero, uno cada 32 ms. Al mover el cursor se toma, por cada vuelta del hilo, un pellizco de los primeros y uno de los segundos. Sin agudos: los quita emo_son.js al tocarlos
def lee(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',os.path.join(K,f),'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
O['raspa']=[]
for f,a,b in[('rpg-audio/drawKnife1.mp3',.028,.190),('rpg-audio/drawKnife2.mp3',.045,.215),('rpg-audio/drawKnife3.mp3',.100,.225)]:
    x=pas(lee(f),500,'hp')[int(a*SR):int(b*SR)].copy();w=int(.020*SR);e=np.sqrt(np.convolve(np.pad(x**2,w,'reflect'),np.hanning(w)/np.hanning(w).sum(),'same')[w:-w]);x=np.clip(x/e,-3.6,3.6);x*=.9/abs(x).max();O['raspa'].append(mp3(np.concatenate([np.zeros(64),x,np.zeros(600)])))
W=pas(lee('opengameart/wrench-2.mp3'),900,'hp');e=np.sqrt(np.convolve(W**2,np.ones(44)/44,'same'));P,_=find_peaks(np.maximum(0,e[66:]-e[:-66]),height=.02,distance=int(.006*SR));n=int(.032*SR);G=[]
for i in P:
    b=W[i-9:i-9+int(.030*SR)].copy()
    if len(b)==int(.030*SR) and e[i-69:i-9].max()<.35*e[i:i+400].max():b/=abs(b[:500]).max();b=np.clip(b,-1,1)*np.exp(-np.arange(len(b))/(len(b)*.45));b[:9]*=np.linspace(0,1,9);b[-200:]*=np.linspace(1,0,200);G.append(np.pad(b,(0,n-len(b))))
G=[G[round(i*(len(G)-1)/11)] for i in range(12)];O['vueltas']=[mp3(np.concatenate([np.zeros(64)]+G+[np.zeros(600)])*.85)]
open(SAL,'w',encoding='utf8').write('// Los sonidos de mandos, teclas, clavijas y piezas, preparados con af/emo-banco/mue.py; raspa y vueltas, de grabaciones de dominio público (Kenney y OpenGameArt, CC0)\nconst MUE='+json.dumps(O,separators=(',',':'))+';\n')
print('total',sum(len(s) for V in O.values() for s in V)//1024,'kB')
if len(sys.argv)>2:
    os.makedirs(sys.argv[2],exist_ok=True)
    for k,V in O.items():
        for i,s in enumerate(V):subprocess.run(['ffmpeg','-y','-v','error','-i','-',os.path.join(sys.argv[2],'m_%s_%d.wav'%(k,i))],input=base64.b64decode(s))
