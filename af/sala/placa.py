# De la foto del laboratorio con el montaje delante, el laboratorio sin él: se rellena lo que tapan la regla, el bloque azul y su tornillo
# uso: python3 placa.py foto (01_Fisica/Caida_libre/IMG-20191007-WA0000.jpg, sin personas) y después python3 lab.py, en la misma carpeta de trabajo
import numpy as np, cv2, sys
S=sys.argv[1]
a=cv2.imread(S).astype(np.float32)[:,:,::-1]/255.
H,W=a.shape[:2]
lin=lambda c:np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
srg=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.maximum(c,1e-9)**(1/2.4)-.055)
b=lin(a)
def feather(h,w,l=0,r=0,t=0,d=0):
    m=np.ones((h,w),np.float32)
    x=np.arange(w);y=np.arange(h)
    if l:m*=np.clip((x+.5)/l,0,1)[None]
    if r:m*=np.clip((w-x-.5)/r,0,1)[None]
    if t:m*=np.clip((y+.5)/t,0,1)[:,None]
    if d:m*=np.clip((h-y-.5)/d,0,1)[:,None]
    return (m*m*(3-2*m))[...,None]
def pega(p,x,y,l=14,r=14,t=14,d=14,k=1.):
    h,w=p.shape[:2];x0=max(0,-x);y0=max(0,-y);x1=min(w,W-x);y1=min(h,H-y);m=feather(h,w,l,r,t,d)
    q=b[y+y0:y+y1,x+x0:x+x1];mm=m[y0:y1,x0:x1];q[...]=q*(1-mm)+p[y0:y1,x0:x1]*k*mm
def puente(xl,xr,y0,y1,el,er,n=10,ruido=.0):
    # rellena entre las columnas xl y xr, entre las filas y0 e y1, siguiendo una línea que va de la altura el (izquierda) a la er (derecha)
    L=b[:,xl-n:xl].mean(1);R=b[:,xr:xr+n].mean(1);ys=np.arange(y0,y1)
    for x in range(xl,xr):
        t=(x-xl)/(xr-xl);e=el+t*(er-el)
        yl=np.clip(ys-e+el,0,H-1);yr=np.clip(ys-e+er,0,H-1)
        f=lambda C,yy:np.stack([np.interp(yy,np.arange(H),C[:,c]) for c in range(3)],-1)
        s=t*t*(3-2*t);b[y0:y1,x]=f(L,yl)*(1-s)+f(R,yr)*s
o=b.copy()
# 1. techo, detrás de la regla y del conector
puente(596,944,0,262,262,268,n=12)
lam=o[52:112,598:668].copy();pega(lam,598,52,2,2,6,6);pega(lam[:,::-1],664,54,2,16,6,6)
# 2. la pared del fondo y su encuentro con el techo, con el tono que tienen a los dos lados de lo que los tapaba
L=o[:,386:398].mean(1).copy();R=o[:,1186:1230].mean(1).copy()
for y in range(296,480): L[y]=L[292:298].mean(0)*(1-min(1,(y-296)/60.))+R[y]*min(1,(y-296)/60.)
R[425:480]=R[410:425].mean(0);L[425:480]=L[410:425].mean(0)
ys=np.arange(205,470)
for x in range(398,1186):
    t=(x-398)/(1186-398);e=268+t*(286-268);s=t*t*(3-2*t);g=lambda C,d:np.stack([np.interp(np.clip(ys-e+d,0,H-1),np.arange(H),C[:,c]) for c in range(3)],-1)
    v=g(L,268)*(1-s)+g(R,286)*s;m=np.clip((ys-205)/12.,0,1)[:,None];b[205:470,x]=b[205:470,x]*(1-m)+v*m
halo=np.exp(-(((np.arange(W)-1050)/70.)**2)[None]-(((np.arange(H)-303)/16.)**2)[:,None])[...,None];b[:]=b+halo*.55*np.array([1,1,1.02])*(((np.arange(W)>398)&(np.arange(W)<1190))[None,:,None])
# ventanas: la de la derecha, que se ve, entera; y otra igual en el hueco
v=o[316:450,1034:1180].copy();m=v[:,::-1].copy()
izq=o[318:372,936:1036].copy()
pega(m,1034-146+6,316,10,3,10,10);pega(v,1034,316,3,10,10,10)
v2=cv2.GaussianBlur(o[316:450,1034:1180],(0,0),1.5)
v3=v2*np.array([1.05,1.08,1.10],np.float32)
pega(v3,556,313,10,3,10,10);pega(v3[:,::-1]*.9,556+140,313,3,10,10,10)
w1=o[300:425,150:282].copy();b[300:425,282:300]=o[300:425,282:300];pega(w1[:,::-1],276,300,6,10,10,6)
# 3. la franja de las mesas del fondo
c=o[428:640,1232:1452].copy()
f=o[432:512,1232:1452].copy()
b[418:508,300:620]=np.repeat(b[440:441,440:760],90,0)
pega(f[:,::-1],470,430,24,24,12,10);pega(f,270,430,40,24,12,10);b[432:512,232:300]=o[432:512,232:300]*np.linspace(1,0,68)[None,:,None]+b[432:512,232:300]*np.linspace(0,1,68)[None,:,None]
pega(o[428:640,1452-236:1452][:,::-1],674,428,10,10,14,14)
pega(c[:,::-1],884,428,30,30,16,16)
col=o[452:622,1096:1240].copy();pega(col,596,440,16,16,12,14)
pega(o[505:560,300:600],300,505,2,2,6,2)
# 4. el tablero de la mesa grande y su canto
puente(664,934,592,690,652,667)
pega(o[540:640,1236:1440][:,::-1]*.96,700,530,40,40,30,16)
puente(664,934,628,690,652,667)
# 5. cajones y hueco del taburete
caj=o[676:899,934:1118].copy();puente(664,934,684,899,700,700)
pega(caj,752,674,10,20,8,0)
pega(np.repeat(b[412:413,296:626],26,0),296,410,6,6,2,10)
np.save('placa.npy',b)
cv2.imwrite('placa.png',(np.clip(srg(b),0,1)*255+.5).astype(np.uint8)[:,:,::-1])
