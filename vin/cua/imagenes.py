# imagenes.py: pasa a la web las imágenes de Blender y saca el grano del papel. Salen en lib/mano/
import sys,numpy as np,cv2
from PIL import Image
D=sys.argv[1]
def abre(f):return np.asarray(Image.open(f).convert('RGBA')).astype(np.float32)/255
def limpia(a,a0,x0=0,x1=0,y0=0,y1=0):
    # quita el velo que deja el suelo que recoge sombras y funde los bordes
    al=a[...,3];al=np.clip((al-a0)/(1-a0),0,1);h,w=al.shape;X=np.arange(w)[None];Y=np.arange(h)[:,None];f=np.ones_like(al)
    if x0:f=f*np.clip(X/x0,0,1)
    if x1:f=f*np.clip((w-1-X)/x1,0,1)
    if y0:f=f*np.clip(Y/y0,0,1)
    if y1:f=f*np.clip((h-1-Y)/y1,0,1)
    a=a.copy();a[...,3]=al*f;return a
def guarda(a,n,q,**k):Image.fromarray(np.uint8(np.clip(a,0,1)*255+.5)).save(D+'/'+n+'.webp',quality=q,method=6,**k)
if 'espiral' in sys.argv:
    a=abre('out/espiral.png');print('esp',a.shape,'velo',a[120:125,-3:,3].min(),a[:,:3,3].min(),a[60,:,3][::20])
    m=a[60:180,:,3].min(axis=0);m[96:]=np.minimum(m[96:],float(a[:,-1,3].min())+.02);a=a.copy();a[...,3]=np.clip((a[...,3]-m[None])/(1-m[None]),0,1);a=limpia(a,0,6,30);t=a[60:180];# un paso de 10 mm; se funde arriba y abajo con lo que toca para que repita sin salto
    u=a[60-12:60];v=a[180-12:180];w=(np.arange(12)/11.)[:,None,None];t=t.copy();t[-12:]=t[-12:]*(1-w)+u*w
    t=np.roll(t,-95,axis=0) # cada trozo lleva una anilla entera: así la primera y la última del cuaderno no salen cortadas
    guarda(t,'espiral',86,alpha_quality=90);
    # para el móvil: la misma, puesta arriba (girada y en espejo, y así la luz sigue viniendo de la izquierda)
    guarda(np.transpose(t,(1,0,2)),'espiral-m',86,alpha_quality=90)
if 'lapices' in sys.argv:
    a=abre('out/lapices.png');b=np.concatenate([a[0,:,3],a[-1,:,3],a[:,0,3],a[:,-1,3]]);print('lap',a.shape,'velo',b.min(),b.max());a=limpia(a,float(np.quantile(b,.9)),24,24,24,24);guarda(a,'lapices',84,alpha_quality=88)
if 'mesa' in sys.argv:
    a=abre('out/mesa.png')[...,:3];guarda(a,'mesa',62)
if 'grano' in sys.argv:
    # donde el papel hunde, el lápiz no llega: motas del color del papel que se ponen sobre lo dibujado. Repite sin costura
    N=384;r=np.random.default_rng(3)
    def ruido(esc,oc=1):
        o=np.zeros((N,N),np.float32);am=1.;t=0
        for _ in range(oc):
            n=max(4,int(round(N/esc)));g=r.random((n,n),dtype=np.float32);g=np.pad(g,3,mode='wrap');k=cv2.resize(g,None,fx=N/n,fy=N/n,interpolation=cv2.INTER_CUBIC);m=int(round(3*N/n));o+=am*k[m:m+N,m:m+N];t+=am;am*=.55;esc=max(1.2,esc/2)
        return o/t
    d=ruido(2.1)*.62+ruido(4.6)*.38;d=(d-d.mean())/d.std();d=1/(1+np.exp(-1.7*d));p=ruido(70,2);al=np.clip((d-.60-(p-.5)*.22)*1.15,0,.42)
    for n,c in(('grano',(253,252,248)),('grano-n',(25,33,43))):
        o=np.zeros((N,N,4),np.uint8);o[...,:3]=c;o[...,3]=np.uint8(al*255);Image.fromarray(o).save(D+'/'+n+'.webp',quality=40,alpha_quality=55,method=6)
