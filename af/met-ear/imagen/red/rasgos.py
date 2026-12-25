# Lo que ve la red de cada punto, calculado igual que en la tarjeta gráfica (vivo.js): texturas de 8 bits, sus reducciones a la mitad y lectura trilineal
import numpy as np,cv2,json,math,os
G=np.pi/180;TR=os.environ.get('TRABAJO','/home/claude/tmp/dias')+'/';HO=os.environ.get('RED','/home/claude/tmp/red')+'/';WEB='/home/claude/w/webrepo/lib/meteo/tierra/';DIAS=('20241029','20250817','20251028','20260128','20260812')
Yp=np.array([.30,.59,.11],np.float32);Y=lambda c:c@Yp
ss=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)).astype(np.float32)
rd=lambda f:cv2.imread(f,cv2.IMREAD_COLOR)[:,:,::-1]
q8=lambda a:np.floor(a+.5).clip(0,255).astype(np.uint8)
def malla(w,h,x0,x1,y0,y1):return np.meshgrid((x0+(np.arange(w)+.5)/w*(x1-x0)).astype(np.float32),(y1-(np.arange(h)+.5)/h*(y1-y0)).astype(np.float32))
def mips(a):   # como generateMipmap: medias de 2 × 2, redondeadas a 8 bits
    L=[a]
    while min(L[-1].shape[:2])>1:
        p=L[-1];h,w=p.shape[0]//2,p.shape[1]//2;f=p[:2*h,:2*w].astype(np.uint16);L.append(((f[0::2,0::2]+f[1::2,0::2]+f[0::2,1::2]+f[1::2,1::2]+2)>>2).astype(np.uint8))
    return L
def lee(L,u,v,lod,rep=False):   # trilineal
    def bi(p):
        h,w=p.shape[:2];x=(u*w-.5).astype(np.float32);y=(v*h-.5).astype(np.float32);s=x.shape;n=x.size;k=max(1,math.ceil(n/30000));m=k*30000;X=np.resize(x.ravel(),m).reshape(k,-1);Yy=np.resize(y.ravel(),m).reshape(k,-1);X=np.mod(X+.5,w)-.5 if rep else X
        q=np.concatenate([p[:,-1:],p,p[:,:1]],1) if rep else p;o=cv2.remap(q,X+(1 if rep else 0),Yy,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);o=o.reshape(m,-1)[:n].reshape(*s,-1);return o.astype(np.float32)/255
    a=min(int(math.floor(lod)),len(L)-1);b=min(a+1,len(L)-1);f=lod-math.floor(lod);r=bi(L[a]);return r if f<1e-6 or a==b else r*(1-f)+bi(L[b])*f
def sol(d,h):   # hacia el Sol, y a esa hora (UTC)
    import datetime
    n=(datetime.date(int(d[:4]),int(d[4:6]),int(d[6:]))-datetime.date(2000,1,1)).days+(h-12)/24;g=(357.529+.98560028*n)*G;q=280.459+.98564736*n;L=(q+1.915*math.sin(g)+.020*math.sin(2*g))*G;e=(23.439-.00000036*n)*G;de=math.asin(math.sin(e)*math.sin(L));eot=4*((q-math.atan2(math.cos(e)*math.sin(L),math.cos(L))/G+180)%360-180);lo=(-15*(h-12)-eot/4)*G;return np.array([math.cos(de)*math.cos(lo),math.cos(de)*math.sin(lo),math.sin(de)],np.float32)
nn=lambda LO,LA:np.stack([np.cos(LA*G)*np.cos(LO*G),np.cos(LA*G)*np.sin(LO*G),np.sin(LA*G)],-1).astype(np.float32)
SI=lambda g:math.sin(g*G)
def luzs(s):return [s,ss(s,SI(-6),SI(2)),ss(s,SI(1),SI(10)),ss(s,SI(8),SI(32))]
mar_=lambda b:((Y(b)<.10)&(b[...,2]>=b[...,0]*.9)).astype(np.float32)
# --- GeoColour (Meteosat): recuadro z = (x0, x1, y0, y1)
NA=21
def prepA(im):y=np.sqrt(Y(im.astype(np.float32)/255));return mips(np.dstack([im,q8(y*255)]))
def rasA(LT,LB,LL,u,v,lo,la,S,ppg,ub,vb,ppb,lon0=0.):   # LT: imagen; LB: suelo del recuadro (u, v; ppb puntos por grado); LL: luces del mundo
    c=lee(LT,u,v,0);n=nn(lo,la);s=n@S;sat=np.array([math.cos(lon0*G),math.sin(lon0*G),0],np.float32);ct=n@sat;b=lee(LB,ub,vb,max(0,math.log2(ppb/ppg)));m=mar_(b);b4=Y(lee(LB,ub,vb,math.log2(4*ppb)))
    w=sat*6.6107-n;w/=np.linalg.norm(w,axis=-1,keepdims=True);r=2*s[...,None]*n-S;gl=np.exp((np.sum(r*w,-1)-1)*12)*m
    l0=math.log2(ppg);a=lee(LT,u,v,l0);d=lee(LT,u,v,l0+2);f=lambda q:(Y(q[...,:3]),np.sqrt(np.maximum(Y(q[...,:3])-q[...,3]**2,0)),q[...,2]-q[...,0]);y1,d1,b1=f(a);y4,d4,bl4=f(d);L=lee(LL,(lo+180)/360,(90-la)/180,0,True)[...,0]
    return np.stack([c[...,0],c[...,1],c[...,2],c[...,3],b[...,0],b[...,1],b[...,2],m,*luzs(s),(1-ct)/.8,gl,L,y1,d1*2,b1*2,y4,d4*2,b4],-1).astype(np.float32)
# --- mapa del mundo: térmica y color natural, de 75° S a 75° N, 8 puntos por grado
NB=21
def prepB(g,n):yn=np.sqrt(Y(n.astype(np.float32)/255));return mips(np.dstack([n,g])),mips(np.dstack([q8(np.sqrt(g/255.)*255),q8(yn*255)]))
def rasB(T1,T2,LB,u,v,lo,la,S,ub,vb,ppb,hay):
    c=lee(T1,u,v,0,True);n=nn(lo,la);s=n@S;b=lee(LB,ub,vb,max(0,math.log2(ppb/8)),True);m=mar_(b);b4=Y(lee(LB,ub,vb,math.log2(4*ppb),True));a=[lee(T1,u,v,k,True) for k in(3,5,7)];d=[lee(T2,u,v,k,True) for k in(3,5)];sd=lambda k:np.sqrt(np.maximum(a[k][...,3]-d[k][...,0]**2,0))
    hay=hay*(1-(1-ss(s,SI(15),SI(30)))*np.max([np.exp(-((lo-q)/6)**2) for q in(-106,-37.5,23,97)],0))*ss(s,SI(5),SI(18))*(1-ss(np.maximum(a[0][...,:3].min(-1),a[1][...,:3].min(-1)),.60,.74)*(1-ss(s,SI(18),SI(30))));return np.stack([c[...,3],c[...,0]*hay,c[...,1]*hay,c[...,2]*hay,b[...,0],b[...,1],b[...,2],m,*luzs(s),hay,a[0][...,3],sd(0)*3,a[1][...,3],sd(1)*3,a[2][...,3],Y(a[0][...,:3])*hay,Y(a[1][...,:3])*hay,b4],-1).astype(np.float32)
