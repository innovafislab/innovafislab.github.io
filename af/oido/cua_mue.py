"""cua_mue.py <game-sound-effects> <space-station-14> [salida.js] : prepara las grabaciones sueltas de las prácticas de Cuántica → common/cua_mue.js
Todas son de dominio público (CC0) y ninguna está en el repositorio:
 - k/ : npm pack game-sound-effects, carpeta package/public/sounds (Kenney, www.kenney.nl; OpenGameArt; y clips CC0 de FSD50K en freesound/)
 - s/ : github.com/space-wizards/space-station-14, carpeta Resources/Audio, solo archivos que su attributions.yml marca CC0-1.0: buzz_loop (Duasun, freesound 712127), pen_click (dslrguide, 321484), utilityknifeopen (FilmOrbit, 554299), id_insert (Dakamakat, 717370), card_drag (Tao7891, para ese juego)
Recorta el trozo que se pide, filtra, iguala el volumen y lo guarda en MP3. Los bucles (roz, zip, red) llevan un poco de más por los dos lados: suenan de MUEB[n][0] a MUEB[n][1] segundos"""
import sys,subprocess,base64,json,os,numpy as np
from scipy.signal import butter,sosfilt,sosfiltfilt
SR=44100;D={'k':sys.argv[1],'s':sys.argv[2]};SAL=sys.argv[3] if len(sys.argv)>3 else os.path.join(os.path.dirname(os.path.abspath(__file__)),'../common/cua_mue.js')
# sueltas. nombre: [archivo, desde (s), hasta (s), graves (Hz), agudos (Hz)]
L={
 'inter':[['k/rpg-audio/metalClick.mp3',.086,.225,90,0],['k/rpg-audio/metalClick.mp3',.262,.40,90,0]],        # interruptor basculante: al encender y al apagar
 'boton':[['s/Items/pen_click.ogg',.040,.125,150,0],['s/Items/pen_click.ogg',.328,.42,150,0]],                 # pulsador: al apretar y al soltar
 'sel':[['s/Weapons/utilityknifeopen.ogg',.0830,.1195,140,0],['s/Weapons/utilityknifeopen.ogg',.1610,.1930,140,0],['s/Weapons/utilityknifeopen.ogg',.2230,.2850,140,0]], # un paso de un selector giratorio
 'tecla':[['k/ui-audio/click5.mp3',0,.045,200,0]],                                                           # tecla de goma o de membrana
 'rele':[['s/Weapons/utilityknifeopen.ogg',.3150,.4200,110,0]],                                                # relé
 'vidrio':[['k/freesound/porcelain-4.mp3',.345,.480,260,0],['k/freesound/porcelain-4.mp3',.498,.660,260,0]],   # vidrio que toca su soporte
 'metal':[['k/rpg-audio/beltHandle1.mp3',.100,.235,260,0],['k/opengameart/dishes-2.mp3',.052,.150,260,0]],     # metal contra metal
 'madera':[['k/casino-audio/die-throw-2.mp3',.146,.262,60,0],['k/casino-audio/die-throw-2.mp3',.276,.400,60,0],['k/freesound/porcelain-5.mp3',0,.120,60,0]], # algo que se deja en la mesa
 'mete':[['s/Machines/id_insert.ogg',.020,.290,150,0]],                                                       # una pieza que entra en su sitio y hace tope
 'mesa':[['k/impact-sounds/impactPlate_heavy_004.mp3',0,.42,40,0]],                                            # un golpe en el tablero
}
# bucles: trozos de roces de verdad (cartas que salen de su caja, un lápiz en el papel, un naipe por la mesa), allanados y empalmados. nombre: [[archivo, desde, hasta, allanar (s), ¿al revés?], …]
CA='k/casino-audio/cards-pack-take-out-2.mp3';CB='k/casino-audio/cards-pack-take-out-1.mp3';LA='k/opengameart/pencil-1.mp3';NA='s/Effects/card_drag.ogg'
B={
 'roz':[[CA,.085,.445,.045,0],[LA,.885,1.115,.05,0],[CB,.095,.335,.035,0],[NA,.42,1.17,.06,0],[LA,.885,1.115,.05,1],[CA,.085,.445,.045,1]],   # una pieza que se desliza
 'zip':[[CB,.095,.335,.035,0],[CB,.095,.335,.035,1]],     # algo que rasca sobre un hilo arrollado
}
RED=['s/Machines/buzz_loop.ogg',.12,2.12,70,6000]         # el transformador de una fuente, a 50 Hz: un número entero de periodos
def lee(f):
    r=subprocess.run(['ffmpeg','-v','error','-i',os.path.join(D[f[0]],f[2:]),'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True);return np.frombuffer(r.stdout,np.float32).astype(float)
def pasa(x,lo,hi):
    if lo:x=sosfilt(butter(2,lo,'hp',fs=SR,output='sos'),x)
    if hi:x=sosfilt(butter(2,hi,'lp',fs=SR,output='sos'),x)
    return x
def mp3(x,k):
    p=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a',k,'-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stdout;return base64.b64encode(p).decode()
O={};BU={};tot=0
for n,V in L.items():
    O[n]=[]
    for f,a,b,lo,hi in V:
        x=pasa(lee(f),lo,hi)[int(a*SR):int(b*SR)].copy();k=int(len(x)*.35);x[-k:]*=np.cos(np.linspace(0,np.pi/2,k))**1.5;j=int(.0006*SR);x[:j]*=np.linspace(0,1,j)
        # mismo volumen para todas: el de los 10 ms más fuertes, sin pasar del máximo
        e=np.sqrt(np.convolve(x**2,np.ones(441)/441,'same').max());x*=min(.16/e,.92/abs(x).max());x=np.concatenate([np.zeros(64),x,np.zeros(600)])
        O[n].append(mp3(x,'96k'));tot+=len(O[n][-1]);print('%-8s %-44s %4d ms %6d bytes  pico %.2f'%(n,f,len(x)*1000//SR,len(O[n][-1]),abs(x).max()),file=sys.stderr)
def guarda(n,y):
    global tot
    y=y*.16/np.sqrt((y**2).mean());m=int(.06*SR);z=np.concatenate([y[-m:],y,y[:m]]);O[n]=[mp3(z,'64k')];tot+=len(O[n][0]);BU[n]=[.03,round(.03+len(y)/SR,6)];print('%-8s %4d ms %6d bytes  pico %.2f'%(n,len(y)*1000//SR,len(O[n][0]),abs(y).max()),file=sys.stderr)
for n,V in B.items():
    P=[]
    for f,a,b,al,rev in V:
        y=pasa(lee(f),180,0)[int(a*SR):int(b*SR)];w=int(al*SR);h=np.hanning(w);e=np.sqrt(np.convolve(np.pad(y**2,w,'reflect'),h/h.sum(),'same')[w:-w]);y=np.clip(y/e,-3.4,3.4);y/=np.sqrt((y**2).mean());P.append(y[::-1] if rev else y)
    h=int(.06*SR);u=np.sqrt(np.linspace(0,1,h));y=P[0]
    for r in P[1:]:y=np.concatenate([y[:-h],y[-h:]*u[::-1]+r[:h]*u,r[h:]])
    z=y[h:].copy();z[-h:]=y[-h:]*u[::-1]+y[:h]*u;guarda(n,z)
f,a,b,lo,hi=RED;x=pasa(lee(f),lo,hi);i=int(a*SR);w=int(.06*SR);T=min(range(int((b-a)*SR)-500,int((b-a)*SR)+500),key=lambda T:((x[i:i+w]-x[i+T:i+T+w])**2).sum());h=int(.05*SR);y=x[i:i+T].copy();u=np.linspace(0,1,h);y[:h]=y[:h]*u+x[i+T:i+T+h]*(1-u);guarda('red',y)
open(SAL,'w',encoding='utf8').write('// Grabaciones de dominio público (Kenney, OpenGameArt y freesound, CC0), preparadas con af/oido/cua_mue.py; MUEB: de qué segundo a qué segundo se repite cada bucle\nconst MUE='+json.dumps(O,separators=(',',':'))+',MUEB='+json.dumps(BU,separators=(',',':'))+';\n')
print('total',tot//1024,'kB',file=sys.stderr)
