# lee las parejas que imprime igual.js y dice cuánto se diferencian; deja la diferencia, ×8, en …_d.png
import sys,numpy as np
from PIL import Image
for l in sys.stdin:
    q=l.split()
    if len(q)<4 or not q[0].endswith('.png'):print(l.rstrip());continue
    a=np.asarray(Image.open(q[0]).convert('RGB')).astype(np.int16);b=np.asarray(Image.open(q[1]).convert('RGB')).astype(np.int16)
    if a.shape!=b.shape:print(q[0],'tamaños',a.shape,b.shape);continue
    d=np.abs(a-b);m=d.max(2);Image.fromarray(np.clip(d*8,0,255).astype(np.uint8)).save(q[0].replace('_a.png','_d.png'))
    s=(b-a).mean((0,1));print('%-22s media %.2f  sesgo %+.1f %+.1f %+.1f  >12: %.2f%%  >40: %.2f%%   ms %s→%s'%(q[0].split('/')[-1][:-6],d.mean(),*s,100*(m>12).mean(),100*(m>40).mean(),q[2],q[3]))
