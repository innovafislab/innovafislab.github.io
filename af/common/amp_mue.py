#!/usr/bin/env python3
"""amp_mue.py : las grabaciones que lleva cada práctica de Ampliación → af/amp-<k>/emo_mue.js, que build.py coge antes que common/emo_mue.js.
Cada página lleva solo las que usa. Las del laboratorio son las de Electromagnetismo (common/emo_mue.js, que prepara emo-banco/mue.py); las propias están en common/amp_mue.js.
 python3 amp_mue.py                      : escribe las de las siete prácticas (o las que se digan: con, cel…)
 python3 amp_mue.py blando               : rehace los toques blandos de common/amp_mue.js
 python3 amp_mue.py filo <carpeta package>: lo que roza (metal en su funda) y lo que cruje (una hoja), de «npm pack game-sound-effects» (sonidos CC0: Kenney y OpenGameArt), en common/amp_mue.js; después, blando
 python3 amp_mue.py haz <carpeta package>: rehace common/amp_mue.js con ese mismo paquete; después, filo y blando"""
import sys,re,json,os,subprocess,base64
AQ=os.path.dirname(os.path.abspath(__file__));AF=os.path.dirname(AQ)
# qué grabaciones usa cada función de amp_son.js
USA={'boton':'boton','tecla':'boton','muesca':'muesca dial','dial':'dial','palanca':'bascula','bascula':'bascula','conmuta':'palanca','enchufa':'enchufa','encaja':'encaja','saca':'saca','papel':'papel','apoya':'apoya','madera':'capsula','capsula':'capsula','metal':'tope','pinza':'tope','golpea':'tope posa','jinete':'raspa','desliza':'plancha','cursor':'raspa vueltas','plancha':'plancha','posa':'posa','salto':'salto','cambia':'enchufa saca'}
def lee(f):
    s=open(f,encoding='utf8').read();i=s.index('=',s.index('const '))+1;d,e=json.JSONDecoder().raw_decode(s[i:]);return d,s[i+e:]
def haz(P):
    import numpy as np
    from scipy.signal import butter,sosfilt,resample
    SR=44100;B=os.path.join(P,'public/sounds/')
    def abre(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',B+f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
    def fil(x,f,t):return sosfilt(butter(2,f,t,fs=SR,output='sos'),x)
    def db(x):n=int(.06*SR);y=fil(np.pad(x,(0,4000)),60,'hp');return 10*np.log10(np.convolve(y**2,np.ones(n)/n,'same').max()+1e-12)
    def mp3(x,k='80k'):
        p=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a',k,'-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stdout;return base64.b64encode(p).decode()
    def trozo(f,a,b,lo,k):
        x=fil(abre(f),lo,'hp')[int(a*SR):int(b*SR)].copy();return resample(x,int(len(x)/k))
    O={'plancha':[],'posa':[]}
    # plancha: una lámina que corre sobre otra. El roce de un naipe sobre el mazo, más grave, con entrada y salida suaves
    for f,a,b in[('casino-audio/card-shove-1.mp3',.150,.455),('casino-audio/card-shove-2.mp3',.10,.42),('casino-audio/card-shove-3.mp3',.10,.42)]:
        x=trozo(f,a,b,250,.62);n=len(x);e=np.sqrt(np.convolve(x**2,np.ones(2400)/2400,'same'));x=x/(e+.25*e.max());u=np.linspace(0,1,n);x*=np.minimum(1,u/.22)**1.2*np.minimum(1,(1-u)/.42)**1.4;x=fil(x,5200,'lp');x*=10**((-31-db(x))/20);O['plancha'].append(mp3(np.concatenate([np.zeros(64),x,np.zeros(600)])));print('plancha',n*1000//SR,'ms',round(db(x),1))
    # posa: la lámina que cae plana sobre la pila: un golpe sordo, con el aire que sale
    for f,g in[('casino-audio/card-place-1.mp3','casino-audio/die-throw-2.mp3'),('casino-audio/card-place-2.mp3','casino-audio/die-throw-1.mp3'),('casino-audio/card-place-3.mp3','casino-audio/die-throw-3.mp3')]:
        x=abre(f);i=int(np.argmax(np.abs(x)));x=resample(fil(x,70,'hp')[max(0,i-1400):i+6200],int(7600/.58))
        y=abre(g);j=int(np.argmax(np.abs(y)));y=resample(fil(y,60,'hp')[max(0,j-300):j+4200],int(4500/.50));y=fil(y,900,'lp');z=x/np.abs(x).max();k=int(1100/.58);y=y/np.abs(y).max()*.55;z[k:k+len(y)]+=y[:len(z)-k];z=fil(z,3800,'lp');u=np.linspace(0,1,len(z));z*=np.minimum(1,(1-u)/.4);z*=10**((-24-db(z))/20);O['posa'].append(mp3(np.concatenate([np.zeros(64),z,np.zeros(600)])));print('posa',len(z)*1000//SR,'ms',round(db(z),1))
    open(os.path.join(AQ,'amp_mue.js'),'w',encoding='utf8').write('// Grabaciones propias de Ampliación, de dominio público (Kenney, CC0), preparadas con common/amp_mue.py: una lámina que roza y que se posa en su pila\nconst MUA='+json.dumps(O,separators=(',',':'))+';\n')
def filo(P):
    """materia prima: «filo», una hoja de metal que sale de su funda, solo el roce; y «papel», una hoja que se levanta y se deja"""
    import numpy as np
    from scipy.signal import butter,sosfilt
    SR=44100;F=os.path.join(AQ,'amp_mue.js');Q,_=lee(F)
    def abre(f):
        for r,_,n in os.walk(P):
            if f in n:return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',os.path.join(r,f),'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(float)
    def fil(x,f,t,o=2):return sosfilt(butter(o,f,t,fs=SR,output='sos'),x)
    def db(x):n=int(.06*SR);return 10*np.log10(np.convolve(np.pad(x,(0,4000))**2,np.ones(n)/n,'same').max()+1e-12)
    def mp3(x,k):return base64.b64encode(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a',k,'-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stdout).decode()
    def liso(x,ms):n=int(ms*44.1);e=np.sqrt(np.convolve(x**2,np.ones(n)/n,'same'));return x/(e+.15*e.max())
    O=[]
    for f,a,b in[('drawKnife2.mp3',.040,.215),('drawKnife3.mp3',.105,.250),('drawKnife1.mp3',.030,.170)]:
        x=liso(fil(abre(f),500,'hp')[int(a*SR):int(b*SR)],9);x*=10**((-20-db(x))/20);O.append(mp3(np.concatenate([np.zeros(64),x,np.zeros(200)]),'128k'))
    Q['filo']=O;O=[]
    for f,a,b,lp in[('bookFlip2.mp3',.022,.182,2700),('bookFlip1.mp3',.02,.20,3600)]:
        x=abre(f);x=fil(fil(x,350,'hp'),lp,'lp',2)[int(a*SR):int(b*SR)];n=len(x);u=np.linspace(0,1,n);x=liso(x,26)*np.minimum(1,u/.30)**1.5*np.minimum(1,(1-u)/.55)**1.3;x*=10**((-43-db(x))/20);O.append(mp3(np.concatenate([np.zeros(64),x,np.zeros(600)]),'64k'));print('papel',n*1000//SR,'ms',round(db(x),1),'pico/rms',round(np.abs(x).max()/10**(db(x)/20),1))
    Q['papel']=O;t=open(F,encoding='utf8').read();open(F,'w',encoding='utf8').write(t[:t.index('const MUA=')]+'const MUA='+json.dumps(Q,separators=(',',':'))+';\n')
def blando():
    """toques blandos, como de goma, para teclas, selectores, interruptores y clavijas. A Rubén los de common/emo_mue.js (un clic agudo, de 4 a 9 kHz) le resultan metálicos y molestos: estos salen de las mismas grabaciones CC0 (una pieza de plástico que se deja en la mesa), sin nada por encima de 1 o 2 kHz, con el arranque suave y unos 12 dB más bajos"""
    import numpy as np
    from scipy.signal import butter,sosfilt,resample
    SR=44100;E,_=lee(os.path.join(AQ,'emo_mue.js'));P,_=lee(os.path.join(AQ,'amp_mue.js'));C,A=E['capsula'],E['apoya'];O={}
    def dec(b):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','-','-ac','1','-ar',str(SR),'-f','f32le','-'],input=base64.b64decode(b),capture_output=True).stdout,np.float32).astype(float)
    def fil(x,f,t,o=2):return sosfilt(butter(o,f,t,fs=SR,output='sos'),x)
    def db(x):n=int(.06*SR);return 10*np.log10(np.convolve(np.pad(x,(0,4000))**2,np.ones(n)/n,'same').max()+1e-12)
    def niv(x,d):return x*10**((d-db(x))/20)
    def mp3(x):return base64.b64encode(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','64k','-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stdout).decode()
    def suma(a,b,ms):i=int(ms*44.1);o=np.zeros(max(len(a),i+len(b)));o[:len(a)]+=a;o[i:i+len(b)]+=b;return o
    # el golpe de una grabación, desde su principio: a otro tono (k), sin agudos por encima de lp, con un arranque de at ms y una caída de de ms
    def golpe(b,k,lp,at,de,dur=120):
        x=dec(b);on=max(0,int(np.argmax(np.abs(x)>.05*np.abs(x).max()))-60);x=resample(x[on:],int(len(x[on:])/k));x=fil(fil(x,110,'hp'),lp,'lp',4);n=int(dur*44.1);x=np.pad(x,(0,max(0,n-len(x))))[:n];t=np.arange(n)/44.1;return x*(.5-.5*np.cos(np.pi*np.minimum(1,t/at)))*np.exp(-np.maximum(0,t-at)/de)*np.minimum(1,(dur-t)/12)
    # el roce de una clavija que entra o sale
    def roce(b,lp,d):
        x=dec(b);on=max(0,int(np.argmax(np.abs(x)>.04*np.abs(x).max()))-100);x=fil(fil(x[on:],140,'hp'),lp,'lp',3);n=len(x);t=np.arange(n)/44.1;x=x*np.minimum(1,t/8)*np.minimum(1,(n/44.1-t)/40);e=np.sqrt(np.convolve(x**2,np.ones(500)/500,'same'));return niv(x/(e+.35*e.max()),d)
    O['boton']=[suma(niv(golpe(C[i],k,1150,4,24),-36),niv(golpe(C[j],k*1.22,1300,4,14,70),-46),92) for i,j,k in((0,1,.86),(1,0,.92),(0,1,.80))] # tecla de goma: baja y hace tope; al soltarla, casi nada
    O['bascula']=[suma(niv(golpe(A[i],1.25,900,4,30),-34),niv(golpe(C[j],.80,1100,4,20),-39),14) for i,j in((0,0),(1,1))] # interruptor de red
    O['palanca']=[niv(golpe(C[i],k,1300,3,20,90),-38) for i,k in((0,1.02),(1,1.08))]
    O['dial']=[niv(golpe(C[i],k,1500,3,15,70),-38) for i,k in((0,1.18),(1,1.26),(0,1.32))] # el selector de un polímetro: cada posición, un toque muy corto
    O['muesca']=[niv(golpe(C[i],k,1900,2.5,9,50),-42) for i,k in((0,1.55),(1,1.66),(0,1.78))] # un mando pequeño a saltos
    # una clavija de láminas en su tubo: se oye el metal que desliza, fino y corto, y el final apenas se nota. Sin golpe: el de antes parecía el de dos piezas de juguete que encajan
    def roza(i,k,ms,hp,lp,sube,baja,d):
        x=dec(P['filo'][i])[90:];x=resample(x,int(len(x)/k));n=min(len(x),int(ms*44.1));x=fil(fil(x[:n],hp,'hp'),lp*(.72 if i==2 else 1),'lp',2);u=np.linspace(0,1,n);return niv(x*np.minimum(1,u/sube)**1.6*np.minimum(1,(1-u)/baja)**1.4,d)
    fin=lambda i,k,d:niv(golpe(C[i],k,900,4,9,45),d)
    O['enchufa']=[suma(roza(i,k,m,900,3600,.45,.30,-45),fin(j,1.35,-61),m*.86) for i,k,m,j in((0,1.10,115,0),(1,1.06,105,1),(2,1.12,110,0))]
    O['encaja']=[suma(suma(roza(i,k,m,700,3000,.40,.30,-46),roza(j,k*1.07,m*.9,800,3300,.45,.30,-48),13),fin(j%2,1.05,-57),m*.90) for i,j,k,m in((1,0,.94,130),(0,2,.98,140),(2,1,.95,125))] # una caja de resistencia: dos patas que entran a la vez y el plástico que se posa
    O['saca']=[roza(i,k,m,900,3200,.18,.70,-47) for i,k,m in((0,1.16,95),(2,1.10,90))]
    O['tope']=[niv(golpe(E['tope'][i],k,2400,3,26,140),-40) for i,k in((1,.80),(2,.85),(2,.95))] # una pinza o una pieza de metal
    P={**{k:v for k,v in P.items() if k not in O},**{k:[mp3(np.concatenate([np.zeros(64),x,np.zeros(500)])) for x in v] for k,v in O.items()}}
    open(os.path.join(AQ,'amp_mue.js'),'w',encoding='utf8').write('// Grabaciones propias de Ampliación, de dominio público (Kenney, CC0), preparadas con common/amp_mue.py: una lámina que roza y que se posa en su pila, y los toques blandos de teclas, selectores, interruptores y clavijas, que van en lugar de los de emo_mue.js. filo es materia prima: no va en ninguna página\nconst MUA='+json.dumps(P,separators=(',',':'))+';\n')
def reparte(L):
    E,co=lee(os.path.join(AQ,'emo_mue.js'));P,_=lee(os.path.join(AQ,'amp_mue.js'))
    for k in L:
        D=os.path.join(AF,'amp-'+k);J=json.load(open(os.path.join(D,'app.json'),encoding='utf8'))['mods'];T=''
        for m in J:
            if isinstance(m,str) and m not in('amp_son.js','emo_son.js'):
                f=next((q for q in(os.path.join(AF,'motor',m),os.path.join(AQ,m)) if os.path.exists(q)),None);T+=open(f,encoding='utf8').read() if f else ''
        for m in('a.js','c.js'):T+=open(os.path.join(D,m),encoding='utf8').read()
        U=set(' '.join(USA.get(n,'') for n in re.findall(r'SON\.(\w+)\(',T)).split())
        if "b:'nucleo'" in T:U.add('nucleo')
        O={n:v for n,v in {**E,**P}.items() if n in U}
        open(os.path.join(D,'emo_mue.js'),'w',encoding='utf8').write('// Las grabaciones que usa esta práctica, de dominio público (CC0). Lo escribe common/amp_mue.py; no se toca a mano\nconst MUE='+json.dumps(O,separators=(',',':'))+co.rstrip()+'\n');print(k,sorted(O),sum(len(x) for v in O.values() for x in v)//1024,'kB')
if __name__=='__main__':
    if sys.argv[1:2]==['haz']:haz(sys.argv[2]) # y después, blando
    elif sys.argv[1:2]==['filo']:filo(sys.argv[2]);blando()
    elif sys.argv[1:2]==['blando']:blando()
    else:reparte(sys.argv[1:] or ['ohm','ind','res','con','cel','cmg','esp'])
