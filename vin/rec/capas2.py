# capas2.py: de los originales de calibre2.py (bl/out/*2.png) a img/recursos/calibre-*.webp. A cada pieza se le pone debajo la sombra que echa: lo que le quita de luz a la mesa y a la regla
import sys,os
import numpy as np,cv2
O='/home/claude/w/bl/out/';D=os.environ.get('DEST','/home/claude/w/webrepo/img/recursos/')
CAL={'cuerpo':88,'corredera':90,'varilla':86,'pieza':86,'detR':86,'detN':88}
def sombra(n,w,h,fz=1.):
    a=cv2.imread(O+n+'2_con.png',-1)[...,:3].astype(np.float32).mean(2);b=cv2.imread(O+n+'2_sin.png',-1)[...,:3].astype(np.float32).mean(2);r=np.clip(1-a/np.maximum(b,1),0,1);r=cv2.GaussianBlur(r,(0,0),.7);r=cv2.resize(r,(w,h),interpolation=cv2.INTER_CUBIC);r=np.clip((r-.012)*fz,0,.80)
    # en los bordes de la imagen la sombra se acaba poco a poco
    m=30;f=lambda n:np.clip(np.minimum(np.arange(n),np.arange(n)[::-1])/m,0,1);s=lambda x:x*x*(3-2*x);return r*s(f(h))[:,None]*s(f(w))[None]
for n in([a for a in sys.argv[1:] if a in CAL] if len(sys.argv)>1 else CAL):
    im=cv2.imread(O+n+'2.png',-1).astype(np.float32);h,w=im.shape[:2];al=im[...,3]/255;c=im[...,:3]
    if n!='detR':
        sh=sombra(n,w,h,.78);A=al+(1-al)*sh;c=np.where(A[...,None]>1e-4,(c*al[...,None]+np.array([26,20,16],np.float32)*((1-al)*sh)[...,None])/np.maximum(A,1e-4)[...,None],0);al=A
    if n[:3]=='det':
        # de cerca, el cromado satinado tiene grano y una veta finísima a lo largo; en lo grabado, no
        g=np.random.default_rng(3 if n=='detR' else 5);a=cv2.GaussianBlur(g.standard_normal((h,w)).astype(np.float32),(0,0),.9);a/=a.std();b=cv2.GaussianBlur(g.standard_normal((h,w)).astype(np.float32),(0,0),sigmaX=34,sigmaY=.8);b/=b.std();d=cv2.GaussianBlur(g.standard_normal((h,w)).astype(np.float32),(0,0),sigmaX=8,sigmaY=.7);d/=d.std()
        L=c.mean(2);k=np.clip((L-70)/70,0,1);c=np.clip(c*(1+k*(.018*a+.016*b+.012*d))[...,None],0,255)
    if n=='detR':o=np.uint8(np.round(c))
    else:o=np.dstack([np.uint8(np.round(np.clip(c,0,255))),np.uint8(np.round(al*255))])
    from PIL import Image
    Image.fromarray(cv2.cvtColor(o,cv2.COLOR_BGR2RGB if o.shape[2]==3 else cv2.COLOR_BGRA2RGBA)).save(D+'calibre-'+n+'.webp',quality=CAL[n],method=6,alpha_quality=92);print(n,w,h,os.path.getsize(D+'calibre-'+n+'.webp')//1024,'kB')
if len(sys.argv)<2 or 'mesa' in sys.argv:
    # el tablero: la luz sale de Blender; el moteado del laminado, que la reducción de ruido se come, se pone aquí
    from PIL import Image
    W,H=1600,755;q=cv2.resize(cv2.imread(O+'mesa.png')[...,:3],(W,H),interpolation=cv2.INTER_AREA).astype(np.float32);q=cv2.GaussianBlur(q,(0,0),14);g=np.random.default_rng(1);r=lambda s:(lambda x:x/x.std())(cv2.GaussianBlur(g.standard_normal((H,W)).astype(np.float32),(0,0),s));t=.0065*r(.8)+.0060*r(1.9)+.0045*r(6)-.022*np.clip(r(1.1)-1.7,0,2);q=np.clip(q*(1+t)[...,None],0,255)
    Image.fromarray(cv2.cvtColor(np.uint8(np.round(q)),cv2.COLOR_BGR2RGB)).save(D+'calibre-mesa.webp',quality=62,method=6);print('mesa',W,H,os.path.getsize(D+'calibre-mesa.webp')//1024,'kB')
