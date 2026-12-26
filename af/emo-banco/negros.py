# python3 negros.py prefijo : en cada imagen de la cinta, qué parte de los puntos es negro puro; avisa si alguna tiene bastantes más que la primera y la última
import sys,glob,json
import numpy as np
from PIL import Image
o=sys.argv[1];F=sorted(glob.glob(o+'_[0-9][0-9][0-9].jpg'));J=json.load(open(o+'.json'))
v=[]
for f in F:
    a=np.asarray(Image.open(f).convert('L'));v.append(100*float((a<7).mean()))
b=max(v[0],v[-1]);m=max(v);i=v.index(m);print(o.split('/')[-1],len(F),'imágenes; negro al empezar %.2f %%, al acabar %.2f %%, máximo %.2f %% (imagen %d, %d ms)'%(v[0],v[-1],m,i,J[i]['t']),'· MAL' if m>b*1.35+.25 else '· bien')
