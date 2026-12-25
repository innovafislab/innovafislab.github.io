# Lo común. El día va en la variable de entorno DIA (AAAAMMDD); se trabaja en la carpeta de ese día, dentro de TRABAJO
import cv2,numpy as np,os,json,datetime,math
AQ=os.path.dirname(os.path.abspath(__file__));TRABAJO=os.environ.get('TRABAJO','/home/claude/tmp/dias');DIA=os.environ.get('DIA','20241029');CFG={d['d']:d for d in json.load(open(AQ+'/dias.json',encoding='utf8'))}[DIA];os.chdir(f'{TRABAJO}/{DIA}')
WEB='/home/claude/w/webrepo/lib/meteo/tierra/';T=WEB+DIA+'/';SU=TRABAJO+'/S/';G=np.pi/180
def astro(d):   # declinación del Sol (grados) y ecuación del tiempo (minutos) a las 12 UTC
    n=(datetime.date(int(d[:4]),int(d[4:6]),int(d[6:]))-datetime.date(2000,1,1)).days;g=(357.529+.98560028*n)*G;q=280.459+.98564736*n;L=(q+1.915*math.sin(g)+.020*math.sin(2*g))*G;e=(23.439-.00000036*n)*G
    return math.asin(math.sin(e)*math.sin(L))/G,4*((q-math.atan2(math.cos(e)*math.sin(L),math.cos(L))/G+180)%360-180)
DEC,EOT=astro(DIA)
def rd(f):
    a=cv2.imread(f,cv2.IMREAD_COLOR)
    if a is None:raise FileNotFoundError(f)
    return a[:,:,::-1].astype(np.float32)/255
nom=lambda h:f'{h:02d}' if h==int(h) else f'{int(h):02d}{round((h%1)*60):02d}'   # 9 → 09; 7,8333 → 0750
Y=lambda c:c@np.array([.30,.59,.11],np.float32)
ss=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def malla(w,h,x0,x1,y0,y1):
    return np.meshgrid((x0+(np.arange(w)+.5)/w*(x1-x0)).astype(np.float32),(y1-(np.arange(h)+.5)/h*(y1-y0)).astype(np.float32))
def sol(h,LO,LA):   # altura del Sol, en grados
    ha=(15*(h-12)+LO+EOT/4)*G;return np.arcsin(np.clip(np.sin(LA*G)*np.sin(DEC*G)+np.cos(LA*G)*np.cos(DEC*G)*np.cos(ha),-1,1))/G
def toma(im,LO,LA,x0,x1,y0,y1,rep=False,I=cv2.INTER_LINEAR):
    H,W=im.shape[:2];x=((LO-x0)/(x1-x0)*W-.5).astype(np.float32);y=((y1-LA)/(y1-y0)*H-.5).astype(np.float32)
    return cv2.remap(im,x,y,I,borderMode=cv2.BORDER_WRAP if rep else cv2.BORDER_REPLICATE)
def gfs(k,h=12,paso=4):   # un campo del GFS: 0…359 E, 90…−90
    return np.nan_to_num(np.load(f'{TRABAJO}/gfs/{DIA}/{h:02d}.npz')[k])[::paso,::paso]
def de_gfs(a,LO,LA):   # y su valor en una malla
    n=a.shape[1]/360;a=np.hstack([a,a[:,:1]]).astype(np.float32);return cv2.remap(a,(np.mod(LO,360)*n).astype(np.float32),((90-LA)*n).astype(np.float32),cv2.INTER_LINEAR)
# nieve en tierra y hielo en el mar, de 0 a 1, del análisis de ese día
def blanco(LO,LA):return np.maximum(de_gfs(np.clip(gfs('snod',12,1)/.12,0,1)**.7,LO,LA),de_gfs(np.clip(gfs('icec',12,1),0,1),LO,LA))
th=lambda LO,LA:np.arccos(np.clip(np.cos(LA*G)*np.cos(LO*G),-1,1))/G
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
# días con peculiaridades. HUECO: horas sin imagen, y entre qué dos imágenes se interpolan (minutos incluidos). ECLIPSE: la sombra de la Luna oscurece la imagen de esas horas, y las nubes se sacan de la térmica y de las dos imágenes limpias de antes y después
m_=lambda h,m:h+m/60
HUECO={'20260812':{'disco':{9:(m_(7,50),m_(10,10))},'eum':{9:(m_(7,50),m_(10,10))},'esp':{h:(m_(7,50),m_(10,10)) for h in(8,9,10)}},'20251028':{'esp':{16:(15,m_(16,10))}}}.get(DIA,{})
ECLIPSE={'20260812':{'disco':(17,20,(18,)),'eum':(17,20,(18,)),'esp':(17,20,(18,19))}}.get(DIA,{})
HS=list(range(0,25,3))
def horas(k):   # las imágenes que hay que leer de un nivel
    L=set(range(25) if k=='esp' else HS)-set(HUECO.get(k,{}));[L.update(v) for v in HUECO.get(k,{}).values()];e=ECLIPSE.get(k)
    if e:L.update(e[:2]);L.update(e[2])
    return sorted(L)
def luna(h):   # Sol y Luna en radios terrestres, en ejes fijos a la Tierra
    import ephem
    D=ephem.Date(f'{DIA[:4]}/{DIA[4:6]}/{DIA[6:]}')+h/24;s=ephem.Sun();m=ephem.Moon();s.compute(D,epoch=D);m.compute(D,epoch=D);o=ephem.Observer();o.lon='0';o.lat='0';o.date=D;g=float(o.sidereal_time());R=6378.137;f=lambda b:(lambda d,a,e:np.array([d*math.cos(e)*math.cos(a),d*math.cos(e)*math.sin(a),d*math.sin(e)]))(b.earth_distance*149597870.7/R,float(b.g_ra)-g,float(b.g_dec));return f(s),f(m)
def tapado(h,LO,LA):   # parte del disco del Sol que tapa la Luna, de 0 a 1
    S,M=luna(h);n=np.stack([np.cos(LA*G)*np.cos(LO*G),np.cos(LA*G)*np.sin(LO*G),np.sin(LA*G)],-1);e=n*np.array([1,1,.993306]);p=e/np.sqrt((n*e).sum(-1,keepdims=True));a=S-p;b=M-p;da=np.linalg.norm(a,axis=-1);db=np.linalg.norm(b,axis=-1);k=np.linalg.norm(a/da[...,None]-b/db[...,None],axis=-1);r=109.076/da;q=.272507/db;k=np.maximum(k,1e-7)
    x=np.clip((k*k+r*r-q*q)/(2*k),-r,r);y=np.clip(k-x,-q,q);A=r*r*np.arccos(np.clip(x/r,-1,1))-x*np.sqrt(np.maximum(r*r-x*x,0))+q*q*np.arccos(np.clip(y/q,-1,1))-y*np.sqrt(np.maximum(q*q-y*y,0));o=np.where(k>=r+q,0,np.where(k<=np.abs(q-r),np.minimum(1,(q/r)**2),A/(np.pi*r*r)));return o.astype(np.float32)
