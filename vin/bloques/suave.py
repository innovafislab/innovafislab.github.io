# suave.py foto.png salida.png s x0 y0 x1 y1 [x0 y0 x1 y1 …] : quita las rayas finas que quedan en lo desenfocado de una foto macro (macro.js) hecha con pocos cientos de imágenes. Suaviza s píxeles dentro de esos rectángulos, que se funden con lo demás en 10 píxeles; dentro no puede haber nada enfocado
import sys,cv2,numpy as np
g,o,s=sys.argv[1:4];R=np.array(sys.argv[4:],float).reshape(-1,4);G=cv2.imread(g).astype(np.float32);h,w=G.shape[:2]
y,x=np.mgrid[0:h,0:w].astype(np.float32);M=np.zeros((h,w),np.float32)
for a,b,c,d in R:M=np.maximum(M,np.clip(np.minimum.reduce([x-a if a>0 else x+99,c-x,y-b if b>0 else y+99,d-y if d<h else y*0+99])/10,0,1))
M=(M*M*(3-2*M))[...,None];v=(G/255)**2.2;v=v+(cv2.GaussianBlur(v,(0,0),float(s))-v)*M
cv2.imwrite(o,np.clip(np.rint(v**(1/2.2)*255+np.random.default_rng(1).uniform(-.5,.5,(h,w,1))*M),0,255).astype(np.uint8));print(o,w,h)
