# capas.py [piezas] [g]: de los originales de calibre.py (bl/out/*.png) a img/recursos/cal-*.webp. A cada pieza se le pone debajo la sombra que echa, suave: lo que le quita de luz a la mesa y a la regla, medido con ella y sin ella
# con «g», las imágenes grandes, las que se piden al acercarse (cal-*-g.webp)
import sys,os
import numpy as np,cv2
from PIL import Image
g_='g' in sys.argv[1:];O='/home/claude/w/bl/out'+('g/' if g_ else '/');D=os.environ.get('DEST','/home/claude/w/webrepo/img/recursos/');SUF='-g' if g_ else '';FE=2.8 if g_ else 1.
CAL={'cuerpo':80 if g_ else 86,'corredera':80 if g_ else 88,'varilla':80 if g_ else 86,'pieza':80 if g_ else 86,'detR':84,'detN':84}
FZ=float(os.environ.get('FZ','.52')) # fuerza de la sombra
def sombra(n,w,h):
    a=cv2.imread('/home/claude/w/bl/out/'+n+'_con.png',-1)[...,:3].astype(np.float32).mean(2);b=cv2.imread('/home/claude/w/bl/out/'+n+'_sin.png',-1)[...,:3].astype(np.float32).mean(2);r=np.clip(1-a/np.maximum(b,1),0,1);r=cv2.GaussianBlur(r,(0,0),.8);r=cv2.resize(r,(w,h),interpolation=cv2.INTER_CUBIC);r=np.clip((r-.015)*FZ,0,.62)
    # en los bordes de la imagen la sombra se acaba poco a poco
    m=30*FE;f=lambda n:np.clip(np.minimum(np.arange(n),np.arange(n)[::-1])/m,0,1);s=lambda x:x*x*(3-2*x);return r*s(f(h))[:,None]*s(f(w))[None]
def grano(c,h,w,sem,F_,k):
    # el cromado mate tiene grano y una veta finísima a lo largo, que la reducción de ruido se come
    g=np.random.default_rng(sem)
    def R_(sx,sy):q=cv2.GaussianBlur(g.standard_normal((h,w)).astype(np.float32),(0,0),sigmaX=sx,sigmaY=sy);return q/q.std()
    t=.014*R_(.8*F_,.8*F_)+.013*R_(30*F_,.75*F_)+.010*R_(8*F_,.7*F_);return np.clip(c*(1+k*t)[...,None],0,255)
P_=[a for a in sys.argv[1:] if a in CAL] or ([k for k in CAL if not g_ or k[:3]!='det'] if not [a for a in sys.argv[1:] if a!='g'] else [])
for n in P_:
    im=cv2.imread(O+n+'.png',-1).astype(np.float32);h,w=im.shape[:2];al=im[...,3]/255;c=im[...,:3]
    if n!='pieza':c=np.clip(grano(c,h,w,3+len(n),{'d':1.6}.get(n[0],.8*FE),.62 if n[0]=='d' else .22)*1.02,0,255)
    sh=sombra(n,w,h);A=al+(1-al)*sh;c=np.where(A[...,None]>1e-4,(c*al[...,None]+np.array([46,32,20],np.float32)*((1-al)*sh)[...,None])/np.maximum(A,1e-4)[...,None],0)
    o=np.dstack([np.uint8(np.round(np.clip(c,0,255))),np.uint8(np.round(A*255))]);Image.fromarray(cv2.cvtColor(o,cv2.COLOR_BGRA2RGBA)).save(D+'cal-'+n+SUF+'.webp',quality=CAL[n],method=6,alpha_quality=92);print(n+SUF,w,h,os.path.getsize(D+'cal-'+n+SUF+'.webp')//1024,'kB')
if not g_ and ('mesa' in sys.argv or len(sys.argv)<2):
    # el tablero azul: la luz sale de Blender, muy lisa; el moteado del laminado va aparte, en un trozo que casa consigo mismo por los cuatro lados (64 mm)
    q=cv2.imread(O+'mesa.png')[...,:3].astype(np.float32);q=cv2.GaussianBlur(q,(0,0),16);W,H=960,540;hh=int(q.shape[1]*H/W);y=(q.shape[0]-hh)//2;q=cv2.resize(q[y:y+hh],(W,H),interpolation=cv2.INTER_AREA);g=np.random.default_rng(1)
    Image.fromarray(cv2.cvtColor(np.uint8(np.round(np.clip(cv2.GaussianBlur(q,(0,0),14),0,255))),cv2.COLOR_BGR2RGB)).save(D+'mesa.webp',lossless=True,method=6,quality=100) # sin pérdidas: con ellas, el degradado sale a escalones;print('mesa',q[H//2,W//2][::-1],os.path.getsize(D+'mesa.webp')//1024,'kB')
    N=320;f=np.hypot(np.fft.fftfreq(N)[None],np.fft.fftfreq(N)[:,None])
    def r(s):x=np.fft.ifft2(np.fft.fft2(g.standard_normal((N,N)))*np.exp(-2*(np.pi*f*s)**2)).real;return x/x.std()
    t=.9*r(.7)+.7*r(1.5)+.25*r(4)+.12*r(14)-3.2*np.clip(r(1.3)-2.2,0,1.6)+2.6*np.clip(r(1.3)-2.35,0,1.4);a=np.round(np.clip(np.abs(t)*5.2-3,0,56)/7)*7;o=np.dstack([np.where(t>0,255,26)]*3+[a]).astype(np.uint8);o[...,1]=np.where(t>0,255,46);o[...,2]=np.where(t>0,255,66)
    Image.fromarray(o,'RGBA').save(D+'mesa-grano.webp',quality=50,method=6,alpha_quality=30);print('grano',os.path.getsize(D+'mesa-grano.webp')//1024,'kB')
