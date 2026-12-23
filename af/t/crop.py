import sys
from PIL import Image
# crop.py entrada salida x0 y0 x1 y1 (fracciones) ancho
f,o,a,b,c,d,w=sys.argv[1:8];im=Image.open(f).convert('RGB');W,H=im.size;im=im.crop((int(float(a)*W),int(float(b)*H),int(float(c)*W),int(float(d)*H)));w=int(w);im.resize((w,int(im.height*w/im.width)),Image.LANCZOS).save(o)
