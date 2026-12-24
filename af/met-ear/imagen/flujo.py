# Movimiento de las nubes entre imágenes seguidas (flujo óptico), para pasar de una a otra sin saltos
from lib import *
def warp(a,F,k,rep):   # a(x − k·F)
    H,W=a.shape[:2];x,y=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32));return cv2.remap(a,x-k*F[...,0],y-k*F[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP if rep else cv2.BORDER_REPLICATE)
def flujo(A,B,rep,ini=None,sg=6.,fin=1):
    """A, B: opacidades 0…1 a la resolución de trabajo; devuelve el desplazamiento de A a B en puntos, suave"""
    P=64 if rep else 0;f=lambda a:np.hstack([a[:,-P:],a,a[:,:P]]) if P else a
    q=lambda a:(cv2.GaussianBlur(f(a),(0,0),.8)*255).clip(0,255).astype(np.uint8);a,b=q(A),q(B);d=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);d.setFinestScale(fin);d.setPatchSize(12);d.setPatchStride(4);d.setGradientDescentIterations(40);d.setVariationalRefinementIterations(8);d.setVariationalRefinementAlpha(30.);d.setVariationalRefinementGamma(8.);d.setVariationalRefinementDelta(4.)
    i=None if ini is None else f(ini).astype(np.float32).copy();F=d.calc(a,b,i);G_=d.calc(b,a,None if i is None else -i)
    # vale más donde la ida y la vuelta coinciden y hay dibujo
    H,W=a.shape;x,y=np.meshgrid(np.arange(W,dtype=np.float32),np.arange(H,dtype=np.float32));r=cv2.remap(G_,x+F[...,0],y+F[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)+F;er=np.hypot(r[...,0],r[...,1]);g=a.astype(np.float32)/255;tx=np.sqrt(np.maximum(cv2.GaussianBlur(g*g,(0,0),4)-cv2.GaussianBlur(g,(0,0),4)**2,0));w=(np.exp(-(er/1.5)**2)+.02)*(ss(tx,.02,.09)+.03)
    s=lambda v,z:cv2.GaussianBlur(v*w[...,None],(0,0),z)/np.maximum(cv2.GaussianBlur(w,(0,0),z),1e-6)[...,None]
    o=s(F,sg);c=np.clip(cv2.GaussianBlur(w,(0,0),sg)*5,0,1)[...,None];o=o*c+s(F,sg*4)*(1-c);return (o[:,P:-P] if P else o),er[:,P:-P] if P else er
inter=lambda A,B,F,t,rep:(1-t)*warp(A,F,t,rep)+t*warp(B,F,-(1-t),rep)
if __name__=='__main__':
    e=np.load('M/es.npz');E={h:cv2.resize(e[f'{h:02d}'],(736,480),interpolation=cv2.INTER_AREA).astype(np.float32)/255 for h in range(24)}
    for a,b in((10,12),(11,13),(2,4),(19,21)):
        m=(a+b)//2;F,er=flujo(E[a],E[b],False,sg=14.);x=inter(E[a],E[b],F,.5,False);y=.5*(E[a]+E[b]);R=E[m];print('España',a,b,'error con flujo',round(float(np.sqrt(((x-R)**2).mean())),4),'fundido',round(float(np.sqrt(((y-R)**2).mean())),4),'mayor desplazamiento',round(float(np.hypot(*np.moveaxis(F,-1,0)).max()/32),2),'°')
    m={h:cv2.resize(np.load(f'M/m{h:02d}.npy').astype(np.float32),(1440,720),interpolation=cv2.INTER_AREA) for h in(6,9,12,15)}
    for a,b,c in((6,9,12),(9,12,15)):
        F,er=flujo(m[a],m[c],True,sg=7.);z=slice(120,600);x=inter(m[a],m[c],F,.5,True);y=.5*(m[a]+m[c]);print('mundo',a,c,'flujo',round(float(np.sqrt(((x-m[b])[z]**2).mean())),4),'fundido',round(float(np.sqrt(((y-m[b])[z]**2).mean())),4),'mayor',round(float(np.hypot(*np.moveaxis(F[z],-1,0)).max()/4),2),'°')
