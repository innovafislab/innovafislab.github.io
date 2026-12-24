# Junta las teselas de NASA GIBS en un mapa del mundo de 5760 × 2880 (16 puntos por grado), sin las franjas de reflejo del sol y con el casquete polar de noche relleno
import numpy as np,cv2,sys
D='/home/claude/tmp/ear/src/';T='/home/claude/w/webrepo/lib/meteo/tierra/'
rd=lambda f:cv2.imread(f,cv2.IMREAD_COLOR)[:,:,::-1].astype(np.float32)
W,H=5760,2880;A=np.zeros((H,W,3),np.float32);B=np.zeros_like(A)
g=rd(T+'viirs-noaa20.webp');A[:]=cv2.resize(g,(W,H),interpolation=cv2.INTER_CUBIC).clip(0,255)
for j,r in enumerate('nts'):
    for i in range(4):A[360+720*j:1080+720*j,1440*i:1440*i+1440]=rd(D+f'viirs_{r}{i}.jpg')
for i in range(4):
    B[1080:1800,1440*i:1440*i+1440]=rd(D+f'snpp_t{i}.jpg');B[1800:2400,1440*i:1440*i+1440]=rd(D+f'snpp_s{i}.jpg')
y0,y1=1080,2400;a=A[y0:y1];b=B[y0:y1];K=8
def ped(x):
    m=x.min(2);h,w=m.shape;q=m.reshape(h//K,K,w//K,K).min((1,3));q=np.hstack([q[:,-12:],q,q[:,:12]]);q=cv2.erode(q,np.ones((3,3)));q=cv2.GaussianBlur(q,(0,0),1.3)[:,12:-12];return cv2.resize(q,(w,h),interpolation=cv2.INTER_LINEAR)
neg=(b.max(2)<5).astype(np.uint8);neg=cv2.morphologyEx(neg,cv2.MORPH_OPEN,np.ones((1,9)));neg=cv2.dilate(neg,np.ones((25,25)))
Pa,Pb=ped(a),ped(np.where(neg[...,None]>0,255.,b).astype(np.float32));ss=lambda x,p,q:(lambda t:t*t*(3-2*t))(np.clip((x-p)/(q-p),0,1))
w=ss(Pa-Pb,5,24);lat=90-(np.arange(y0,y1)+.5)/16;w*=(ss(lat,-58,-50)*(1-ss(lat,19,22)))[:,None];w=cv2.GaussianBlur(w,(0,0),5)*(1-cv2.GaussianBlur(neg.astype(np.float32),(0,0),4)).clip(0,1);w[neg>0]=0
m=a+(b-a)*w[...,None];np.save('/home/claude/tmp/ear/w.npy',w.astype(np.float16));A[y0:y1]=m;cv2.imwrite('/home/claude/tmp/ear/m1.png',A[:,:,::-1].clip(0,255).astype(np.uint8))
o=A[1000:2200,:].clip(0,255).astype(np.uint8);cv2.imwrite('/home/claude/tmp/ear/m1v.jpg',cv2.resize(o,(1960,int(1200*1960/5760)),interpolation=cv2.INTER_AREA)[:,:,::-1])
# restos estrechos de reflejo: lo que el mínimo local sobresale de lo que hay a los lados, solo sobre el mar
bm=rd(T+'octubre.webp');BM=cv2.resize(bm,(W,H),interpolation=cv2.INTER_CUBIC).clip(0,255);mar=(BM.max(2)<26).astype(np.float32);mar=cv2.erode(mar,np.ones((5,5)));mar=cv2.GaussianBlur(mar,(0,0),3)
x=A[y0:y1];m=x.min(2);h,wd=m.shape;q=m.reshape(h//K,K,wd//K,K).min((1,3));q=np.hstack([q[:,-40:],q,q[:,:40]]);q=cv2.erode(q,np.ones((3,3)));q=cv2.GaussianBlur(q,(0,0),1.1)
from scipy.ndimage import percentile_filter
bs=percentile_filter(q,30,size=(1,27));bs=cv2.GaussianBlur(bs,(0,0),2);r=np.clip(q-bs,0,None)*(1-np.clip((bs-28)/30,0,1));r=cv2.resize(cv2.GaussianBlur(r,(0,0),.8)[:,40:-40],(wd,h),interpolation=cv2.INTER_LINEAR)*mar[y0:y1]
A[y0:y1]=np.clip(x-(r[...,None]*(1-x/300)),0,255)
# casquete norte, sin luz ese día: las nubes, con la imagen térmica de MODIS (frío, blanco), sobre el relieve de octubre
ir=rd(D+'ir_norte.jpg');L=ir@np.array([.35,.5,.15],np.float32);L=cv2.resize(L,(W,480),interpolation=cv2.INTER_CUBIC)   # 60…90° N
lo,hi=np.percentile(L,1),np.percentile(L,97);c=np.clip((hi-L)/(hi-lo),0,1);loc=cv2.GaussianBlur(c,(0,0),60);k=np.clip(.46+1.55*(c-loc)+.42*(c-.45),0,1);k=k*k*(3-2*k)
rel=BM.copy();hie=np.array([176,188,204],np.float32);rel[:480]=np.maximum(rel[:480],hie*np.clip((np.linspace(90,60,480)[:,None,None]-76)/8,0,1)*.55);rel[:480]=rel[:480]*(1-.92*k[...,None])+np.array([238,241,246],np.float32)*(.92*k[...,None])
q=slice(0,480);z=(A[q].max(2)>9).astype(np.uint8);z=cv2.morphologyEx(z,cv2.MORPH_CLOSE,np.ones((21,21)));n,lb,st,_=cv2.connectedComponentsWithStats(1-z);bad=np.isin(lb,[i for i in range(1,n) if st[i,4]>4000]).astype(np.uint8)
bad=cv2.dilate(bad,np.ones((13,13)));f=cv2.GaussianBlur(bad.astype(np.float32),(0,0),12);f=np.clip(f*2,0,1)[...,None];A[q]=A[q]*(1-f)+rel[q]*f
np.save('/home/claude/tmp/ear/A.npy',A.astype(np.float16));cv2.imwrite('/home/claude/tmp/ear/mapa.png',A[:,:,::-1].clip(0,255).astype(np.uint8))
cv2.imwrite('/home/claude/tmp/ear/m2v.jpg',cv2.resize(A.clip(0,255).astype(np.uint8),(1960,980),interpolation=cv2.INTER_AREA)[:,:,::-1])
