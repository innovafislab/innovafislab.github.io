# mmg.py [nombres]: las imágenes grandes del multímetro y del tablero, de bl/outg (poli.py con KG=2.5) a img/recursos/mm-*-g.webp
# Las sombras acaban igual que en las de siempre: los puntos de fundido y la fuerza se sacan comparando con ellas
import sys,os
import numpy as np,cv2
from PIL import Image
O='/home/claude/w/bl/outg/';D='/home/claude/w/webrepo/img/recursos/';OUT=os.environ.get('DEST','/home/claude/w/g/');K=2.5
QP=int(os.environ.get('QP','82'));Q={'placa':QP,'poli':QP,'s1a':80,'s2a':80,'dcoff':80,'acoff':80,'cr':82,'cn':82,'pr':82,'pn':82}
RA=[.78,.2]
def forma(al,m,so,bo='idab'):
    h,w=al.shape;al=np.clip((al-5)/250*255,0,255);t=np.clip((al/255-RA[0])/RA[1],0,1);t=t*t*(3-2*t);r=lambda n:np.clip(np.arange(n)/m,0,1);s=lambda x:x*x*(3-2*x);X=np.ones(w);Y=np.ones(h)
    if 'i' in bo:X*=s(r(w))
    if 'd' in bo:X*=s(r(w))[::-1]
    if 'a' in bo:Y*=s(r(h))
    if 'b' in bo:Y*=s(r(h))[::-1]
    F=Y[:,None]*X[None];return al*F if so is None else al*(t+(1-t)*so*F)
def ajusta(raw,ref):
    a=cv2.resize(raw,(ref.shape[1],ref.shape[0]),interpolation=cv2.INTER_AREA);best=(1e9,)
    for so in(None,.3,.35,.4,.45,.5,.55,.6,.65,.7,.75,.8,.85,.9,.95,1.):
        for m in(1,2,3,4,6,8,10,12,14,16,18,20,24,28,30,34,40,46,50,60):
            e=np.abs(forma(a,m,so)-ref).mean()
            if e<best[0]:best=(e,m,so)
    return best
for n in sys.argv[1:] or Q:
    im=np.asarray(Image.open(O+'mm-'+n+'.png').convert('RGBA')).astype(np.float32).copy();h,w=im.shape[:2];ref=np.asarray(Image.open(D+'mm-'+n+'.webp').convert('RGBA')).astype(np.float32)
    e,m,so=ajusta(im[...,3],ref[...,3]);k=w/ref.shape[1];RA[:]=[.66,.33];al=forma(im[...,3],m*k,so);RA[:]=[.78,.2]; # el borde de las piezas, más suave que en las pequeñas: aquí se ve
    c=im[...,:3]
    if n=='placa':
        # la raya negra que deja el relleno de la caja junto a su canto: se tapa con lo que tiene a los lados; donde toca un borne, se rehace el borde del borne
        for y0,y1,bs in((118,258,(124,228)),(361,492,(368,452))):
            for y in range(round(y0*5),round(y1*5)):
                Y=(y+.5)/5;dy=min((Y-b for b in bs),key=abs);xe=152+np.sqrt(10.4**2-dy*dy) if abs(dy)<10.4 else 0;f=814;u=808
                if xe<161.4:
                    t=np.linspace(0,1,f-u+1)[:,None];c[y,u:f+1]=c[y,u]*(1-t)+c[y,f]*t
                else:
                    k=np.arange(int((xe-.5)*5),f);q=np.clip(xe*5-k,0,1)[:,None];c[y,k]=c[y,int((xe-.9)*5)]*q+c[y,f]*(1-q)
    # el color, como en las de siempre: diferencia media entre las dos donde no hay transparencia
    p=cv2.resize(c,(ref.shape[1],ref.shape[0]),interpolation=cv2.INTER_AREA);M=(ref[...,3]>250);d=(p-ref[...,:3])[M];print(n,(w,h),'ajuste',round(float(e),2),'fundido',m,'sombra',so,'| color: diferencia media',d.mean(0).round(2),'típica',np.abs(d).mean().round(2),end=' ')
    # grano finísimo de la pintura y del plástico, que la reducción de ruido se come; en los brillos y en lo negro, no
    g=np.random.default_rng(len(n));r=lambda s:(lambda x:x/x.std())(cv2.GaussianBlur(g.standard_normal((h,w)).astype(np.float32),(0,0),s));L=c.mean(2);q=np.clip((L-60)/80,0,1)*np.clip((250-L)/20,0,1)
    G=float(os.environ.get('GR','1'))
    if n=='poli':q[round(54*5):round(170*5),round((880-818)*5):round((1182-818)*5)]*=.25 # la pantalla, casi lisa
    if n in('placa','poli'):c=np.clip(c*(1+G*q*(.0085*r(.75)+.0045*r(1.5)))[...,None],0,255)
    o=Image.fromarray(np.uint8(np.round(np.dstack([c,al]))));f=OUT+'mm-'+n+'-g.webp';o.save(f,quality=Q[n],method=6,alpha_quality=88);print(os.path.getsize(f)//1024,'kB')
