# De los mapas juntados a los archivos de la página
import numpy as np,cv2
from PIL import Image
D='/home/claude/tmp/ear/src/';O='/home/claude/w/webrepo/lib/meteo/tierra/'
A=np.load('/home/claude/tmp/ear/A.npy').astype(np.float32);rd=lambda f:cv2.imread(f,cv2.IMREAD_COLOR)[:,:,::-1].astype(np.float32)
A[2520:,2878:2884]=A[2520:,2872:2878]
def sv(x,n,q):Image.fromarray(x.clip(0,255).round().astype(np.uint8)).save(O+n,'WEBP',quality=q,method=6)
sv(cv2.resize(A,(2560,1280),interpolation=cv2.INTER_AREA),'dia.webp',73)
for j in range(2):
    for i in range(4):sv(A[1440*j:1440*j+1440,1440*i:1440*i+1440],f'dia-{i}{j}.webp',74)
# Europa y el norte de África, al doble de detalle; el borde negro de arriba, con el mapa general
E=np.vstack([rd(D+'eu_n.jpg'),rd(D+'eu_s.jpg')]);g=cv2.resize(A[360:1080,2520:3240],(1440,1440),interpolation=cv2.INTER_CUBIC);z=(E.max(2)>9).astype(np.uint8);z=cv2.morphologyEx(z,cv2.MORPH_CLOSE,np.ones((15,15)));z[120:]=1;f=cv2.GaussianBlur(cv2.dilate(1-z,np.ones((13,13))).astype(np.float32),(0,0),7);f=np.clip(2*f,0,1)[...,None];sv(E*(1-f)+g*f,'dia-eu.webp',78)
# luces de las ciudades: lo cálido y brillante del mapa nocturno, sin el fondo azulado
N=np.vstack([np.hstack([rd(D+'bm_nw.jpg'),rd(D+'bm_ne.jpg')]),np.hstack([rd(D+'bm_sw.jpg'),rd(D+'bm_se.jpg')])]);l=np.clip((N[...,1]*.6+N[...,0]*.4-.62*N[...,2]-14)*1.35,0,255);l=np.where(l<8,0,l);Image.fromarray(l.astype(np.uint8)).convert('RGB').save(O+'luces.webp','WEBP',quality=72,method=6)
