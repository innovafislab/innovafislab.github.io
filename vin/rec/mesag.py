# mesag.py: la mesa del calibre vista de cerca. calibre-mesa-g.webp lleva solo la luz, muy lisa; calibre-grano-g.webp, el grano del laminado, un trozo que casa consigo mismo por los cuatro lados. La página los junta (soft-light)
import os
import numpy as np,cv2
from PIL import Image
D='/home/claude/w/webrepo/img/recursos/'
q=np.asarray(Image.open(D+'calibre-mesa.webp').convert('RGB')).astype(np.float32);m=cv2.resize(cv2.GaussianBlur(q,(0,0),18),(800,378),interpolation=cv2.INTER_AREA);g=np.random.default_rng(4)
Image.fromarray(np.uint8(np.round(np.clip(m+g.uniform(-.5,.5,m.shape),0,255)))).save(D+'calibre-mesa-g.webp',quality=90,method=6)
N=512;f=np.hypot(np.fft.fftfreq(N)[None],np.fft.fftfreq(N)[:,None])
def r(s):x=np.fft.ifft2(np.fft.fft2(g.standard_normal((N,N)))*np.exp(-2*(np.pi*f*s)**2)).real;return x/x.std()
t=.030*r(.8)+.030*r(1.8)+.022*r(5)+.018*r(16)-.10*np.clip(r(1.5)-2.35,0,1.4)+.07*np.clip(r(1.6)-2.5,0,1.4)
Image.fromarray(np.dstack([np.uint8(np.round(np.clip(127.5*(1+t),0,255)))]*3)).save(D+'calibre-grano-g.webp',quality=80,method=6)
