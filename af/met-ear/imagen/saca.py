# Escribe los archivos del día en lib/meteo/tierra/AAAAMMDD/: opacidad de las nubes por hora, su movimiento de una hora a la siguiente, la nieve y, si hay recuadro especial, sus luces. Con «suelo», también el suelo sin nubes y las luces, comunes a todos los días
from lib import *
from flujo import flujo
import struct,sys
os.makedirs(T,exist_ok=True);W_=lambda f,a,q:cv2.imwrite(f,a,[cv2.IMWRITE_WEBP_QUALITY,q]);u8=lambda a:(a*255+.5).clip(0,255).astype(np.uint8)
def rice(o,w):
    n=len(o);o=o.astype(np.int64);e=np.zeros(n,np.int64);f=np.zeros(n,np.int64);g=np.zeros(n,np.int64);x=np.arange(n)%w;e[1:]=o[:-1];e[x==0]=0;f[w:]=o[:-w];g[w+1:]=o[:-w-1];g[x==0]=0;g[:w]=0;lo=np.minimum(e,f);hi=np.maximum(e,f);p=np.where(g>=hi,lo,np.where(g<=lo,hi,e+f-g));d=o-p;v=np.where(d>=0,2*d,-2*d-1);B=bytearray();acc=0;nb=0
    def pon(val,l):
        nonlocal acc,nb
        acc|=val<<nb;nb+=l
        while nb>=8:B.append(acc&255);acc>>=8;nb-=8
    for i in range(0,n,32):
        s=[int(q) for q in v[i:i+32]]
        if not any(s):pon(15,4);continue
        k=min(range(13),key=lambda k:sum((q>>k)+1+k for q in s));pon(k,4)
        for q in s:
            z=q>>k;pon(1<<z,z+1)
            if k:pon(q&((1<<k)-1),k)
    if nb:B.append(acc&255)
    B+=b'\x01\x01';return bytes(B)
if __name__=='__main__':
    if 'suelo' in sys.argv:
        for a,b in(('mundo',''),('europa','-e'),('espana','-s')):W_(WEB+f'suelo{b}.webp',cv2.imread(SU+a+'.png'),80 if not b else 82)
        for a,b in(('eu','e'),('es','s')):W_(WEB+f'luces-{b}.webp',u8(cv2.imread(SU+f'luz-{a}.png',0).astype(np.float32)/255*.85),72)
    F=bytearray(b'NUB1');F+=struct.pack('<I',int(DIA));L,A_=malla(1440,720,-180,180,-90,90);W_(T+'nieve.webp',u8(cv2.GaussianBlur(cv2.morphologyEx(np.nan_to_num(blanco(L,A_)).astype(np.float32),cv2.MORPH_CLOSE,np.ones((7,7))),(0,0),1.)),60)   # entre la nieve de la costa y el hielo del mar, el modelo deja un hueco
    niv=[('w',{h:np.load(f'M/m{h:02d}.npy').astype(np.float32) for h in HS},360/2880,(1440,720),(180,90),True,7.,40)];cerca=[('e','eu',60/1440,(720,408),(60,34),9.,56),('s','es',23/1472,(736,480),(46,30),16.,46)]
    if 't' in CFG:cerca.insert(1,('t','tif',40/1200,(600,450),(80,60),9.,46));y=Y(rd('bmar-t.png'));W_(T+'luces-t.webp',u8(np.clip((y-.10)/.90,0,1)*.82),70)   # Black Marble de GIBS
    for k,f,px,tr,gr,sg,q in cerca:z=np.load(f'M/{f}.npz');niv.append((k,{int(h):z[h].astype(np.float32)/255 for h in z.files},px,tr,gr,False,sg,q))
    for k,I,px,tr,gr,rep,sg,q in niv:
        hs=sorted(I);b0=len(F);tot=0
        for h in hs:f=T+f'nub-{k}{h:02d}.webp';W_(f,u8(I[h]),q);tot+=os.path.getsize(f)
        p={h:cv2.resize(I[h],tr,interpolation=cv2.INTER_AREA) for h in hs};esc=px*I[hs[0]].shape[1]/tr[0]
        for a,b in zip(hs,hs[1:]):
            f,_=flujo(p[a],p[b],rep,sg=sg);f=f*esc
            if rep:la=90-(np.arange(tr[1])+.5)/tr[1]*180;f=f*np.clip((74-abs(la))/5,0,1)[:,None,None].astype(np.float32)
            f=np.dstack([cv2.resize(f[...,i],gr,interpolation=cv2.INTER_AREA) for i in(0,1)])
            for i in(0,1):r=rice(np.round(f[...,i]/.02).astype(int).ravel(),gr[0]);F+=struct.pack('<I',len(r))+r
        print(k,len(hs),'imágenes',round(tot/1024),'KB; movimiento',round((len(F)-b0)/1024),'KB',flush=True)
    open(T+'flujo.bin','wb').write(F);print('flujo.bin',len(F))
