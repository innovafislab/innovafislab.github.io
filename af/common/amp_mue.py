#!/usr/bin/env python3
"""amp_mue.py : las grabaciones que lleva cada práctica de Ampliación → af/amp-<k>/emo_mue.js, que build.py coge antes que common/emo_mue.js.
Cada página lleva solo las que usa. Las del laboratorio son las de Electromagnetismo (common/emo_mue.js, que prepara emo-banco/mue.py); las propias están en common/amp_mue.js.
 python3 amp_mue.py                      : escribe las de las siete prácticas (o las que se digan: con, cel…)
 python3 amp_mue.py haz <carpeta package>: rehace common/amp_mue.js con «npm pack game-sound-effects» (sonidos CC0: Kenney y OpenGameArt)"""
import sys,re,json,os,subprocess,base64
AQ=os.path.dirname(os.path.abspath(__file__));AF=os.path.dirname(AQ)
# qué grabaciones usa cada función de amp_son.js
USA={'boton':'boton','tecla':'boton','muesca':'muesca dial','dial':'dial','palanca':'bascula','bascula':'bascula','conmuta':'palanca','enchufa':'enchufa','saca':'saca','apoya':'apoya','madera':'capsula','capsula':'capsula','metal':'tope','pinza':'tope','golpea':'tope posa','jinete':'raspa','desliza':'plancha','cursor':'raspa vueltas','plancha':'plancha','posa':'posa','salto':'salto','cambia':'enchufa saca'}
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
    if sys.argv[1:2]==['haz']:haz(sys.argv[2])
    else:reparte(sys.argv[1:] or ['ohm','ind','res','con','cel','cmg','esp'])
