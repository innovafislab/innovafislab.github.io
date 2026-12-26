# junta.py base salida [ancho alto]: promedia base_0.png, base_1.png… en luz lineal
import sys,glob,numpy as np
from PIL import Image
b,o=sys.argv[1:3];F=sorted(glob.glob(b+'_[0-9]*.png'));L=((np.arange(256)/255.)**2.2).astype(np.float32);S=None
for f in F:
    a=L[np.asarray(Image.open(f).convert('RGB'))];S=a if S is None else S+a
S/=len(F);h,w=S.shape[:2]
if len(sys.argv)>4:
    W,H=int(sys.argv[3]),int(sys.argv[4]);C=[Image.fromarray(S[...,k]).resize((W,H),Image.LANCZOS) for k in range(3)];S=np.stack([np.asarray(c) for c in C],-1)
rng=np.random.default_rng(1);v=np.clip(S,0,1)**(1/2.2)*255+rng.uniform(-.5,.5,S.shape[:2]+(1,));Image.fromarray(np.clip(np.rint(v),0,255).astype(np.uint8)).save(o);print(len(F),'tandas →',o,S.shape)
