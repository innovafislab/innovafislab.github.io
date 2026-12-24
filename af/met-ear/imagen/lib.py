import cv2,numpy as np
T='/home/claude/w/webrepo/lib/meteo/tierra/';G=np.pi/180
rd=lambda f:cv2.imread(f,cv2.IMREAD_COLOR)[:,:,::-1].astype(np.float32)/255
Y=lambda c:c@np.array([.30,.59,.11],np.float32)
ss=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def malla(w,h,x0,x1,y0,y1):
    return np.meshgrid((x0+(np.arange(w)+.5)/w*(x1-x0)).astype(np.float32),(y1-(np.arange(h)+.5)/h*(y1-y0)).astype(np.float32))
def sol(h,LO,LA,dec=-13.4,eot=16.2):
    ha=(15*(h-12)+LO+eot/4)*G;return np.arcsin(np.clip(np.sin(LA*G)*np.sin(dec*G)+np.cos(LA*G)*np.cos(dec*G)*np.cos(ha),-1,1))/G
def toma(im,LO,LA,x0,x1,y0,y1,rep=False,I=cv2.INTER_LINEAR):
    H,W=im.shape[:2];x=((LO-x0)/(x1-x0)*W-.5).astype(np.float32);y=((y1-LA)/(y1-y0)*H-.5).astype(np.float32)
    return cv2.remap(im,x,y,I,borderMode=cv2.BORDER_WRAP if rep else cv2.BORDER_REPLICATE)
th=lambda LO,LA:np.arccos(np.clip(np.cos(LA*G)*np.cos(LO*G),-1,1))/G
BM=rd('src/octubre.webp')
# rejilla de percentiles locales: p-ésimo de v donde m, en ventanas de k puntos, suavizado
def local(v,m,p,k,mi=.02):
    h,w=v.shape;ny,nx=max(2,round(h/k)),max(2,round(w/k));o=np.full((ny,nx),np.nan,np.float32)
    for j in range(ny):
        for i in range(nx):
            y0,y1=int((j-.5)*h/ny),int((j+1.5)*h/ny);x0,x1=int((i-.5)*w/nx),int((i+1.5)*w/nx);y0=max(y0,0);x0=max(x0,0)
            q=v[y0:y1:2,x0:x1:2][m[y0:y1:2,x0:x1:2]]
            if q.size>max(60,mi*((y1-y0)*(x1-x0)/4)):o[j,i]=np.percentile(q,p)
    g=np.nanmedian(o);a=np.where(np.isnan(o),0,o);b=(~np.isnan(o)).astype(np.float32)
    for _ in range(12):
        n=cv2.GaussianBlur(a*b,(0,0),1.);d=cv2.GaussianBlur(b,(0,0),1.);f=np.where(d>1e-3,n/np.maximum(d,1e-3),g);a=np.where(np.isnan(o),f,o).astype(np.float32);b=np.where(np.isnan(o),np.minimum(1,d*2),1).astype(np.float32)
    a=cv2.GaussianBlur(a.astype(np.float32),(0,0),.7);return cv2.resize(a,(w,h),interpolation=cv2.INTER_CUBIC)
