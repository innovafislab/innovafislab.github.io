# fondo.py grande.png fondo.png salida.png y0 y1 : para una foto macro grande (macro.js). Lo lejano, muy desenfocado, sale limpio con muchas imágenes pequeñas (fondo.png: la misma toma, a un tercio); aquí se amplía y se pone por encima de y0, y se funde con la foto grande hasta y1 (fracciones de la altura, sin nada enfocado entre las dos)
import sys,numpy as np
from PIL import Image
g,f,o=sys.argv[1:4];y0,y1=map(float,sys.argv[4:6]);G=Image.open(g).convert('RGB');W,H=G.size
F=np.stack([np.asarray(c.convert('F').resize((W,H),Image.BICUBIC)) for c in Image.open(f).convert('RGB').split()],-1)
t=np.clip((np.arange(H)/H-y0)/(y1-y0),0,1);t=(t*t*(3-2*t))[:,None,None].astype(np.float32);v=F*(1-t)+np.asarray(G,np.float32)*t
Image.fromarray(np.clip(np.rint(v+np.random.default_rng(1).uniform(-.5,.5,(H,W,1))*(1-t)),0,255).astype(np.uint8)).save(o);print(o,W,H)
