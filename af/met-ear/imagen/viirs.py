# El mosaico VIIRS del día, sin el reflejo del sol en el mar: donde lo tiene NOAA-20 se pone Suomi NPP, que pasa 50 minutos después por otro camino y lo tiene en otro sitio
from lib import *
A=cv2.imread('mapa_a.png');B=cv2.imread('mapa_b.png');H,W=A.shape[:2];vac=lambda a:(a.max(2)<4)
e=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(13,13));f=lambda a:cv2.GaussianBlur(cv2.dilate(cv2.erode(a.astype(np.float32).mean(2)/255,e),e),(0,0),7)
S=cv2.resize(cv2.imread(SU+'mundo.png'),(W,H),interpolation=cv2.INTER_AREA)[:,:,::-1].astype(np.float32)/255;y=Y(S);mar=cv2.erode(((y<.10)&(S[...,2]>=S[...,0]*.9)).astype(np.uint8),np.ones((5,5)))
la=90-(np.arange(H)+.5)/H*180;d=f(A)-f(B);k=ss(d,.025,.06)*mar*(abs(la)<52)[:,None];k=cv2.GaussianBlur(k.astype(np.float32),(0,0),3)*mar;k[vac(B)]=0;k[vac(A)]=1;m=(A*(1-k[...,None])+B*k[...,None]).astype(np.uint8);cv2.imwrite('mapa.png',m)
cv2.imwrite('mapa_v.jpg',cv2.resize(m,(1920,960),interpolation=cv2.INTER_AREA),[1,88]);print(DIA,'cambiado',round(float((k>.5).mean()),3))
