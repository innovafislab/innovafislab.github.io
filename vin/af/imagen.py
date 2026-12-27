# Rehace solo la imagen de una viñeta, sin tocar la tarjeta en laboratorios.html (la etiqueta se queda donde está): python3 imagen.py ver|pon <af|emo> <clave>… , después de cap.js. ver: pone juntas la que hay y la nueva, en /tmp/viñetas.jpg
import sys,json
from PIL import Image
sys.path.insert(0,'/home/claude/w/vin/all');import compose_all as C
import numpy as np
OUT='/home/claude/w/webrepo/img/vinetas/';M,D,K=sys.argv[1],'/home/claude/w/vin/'+sys.argv[2]+'/',sys.argv[3:];CF=json.load(open(D+'cfg.json',encoding='utf8'));H=[]
def render(src,crop,bg=None):
    im=Image.open(src).convert('RGB');g=C.G3
    if bg is None:
        x0,y0,x1,y1=g;b=np.concatenate([np.asarray(im.crop(q)).reshape(-1,3) for q in((x0,y0,x1,y0+6),(x0,y1-6,x1,y1),(x0,y0,x0+6,y1),(x1-6,y0,x1,y1))]);v,c=np.unique(b,axis=0,return_counts=True);bg=tuple(int(q) for q in v[c.argmax()])
    o=Image.new('RGB',im.size,bg);o.paste(im.crop(g),g[:2]);x,y,w=crop;return o.crop((x,y,x+w,int(round(y+w/1.6)))).resize((960,600),Image.LANCZOS)
for k in K:
    c=CF[k];L=render(D+'l_'+k+'.png',c['crop'],(255,255,255));N=render(D+'k_'+k+'.png',c['crop'])
    if M=='pon':L.save(OUT+c['name']+'.webp','WEBP',quality=84,method=6);N.save(OUT+c['name']+'-dk.webp','WEBP',quality=84,method=6);print('puesta',c['name'])
    else:H.append((Image.open(OUT+c['name']+'.webp').convert('RGB'),L))
if H:
    W=Image.new('RGB',(2*490*2,((len(H)+1)//2)*304),(40,40,40))
    for i,(a,b) in enumerate(H):
        x,y=(i%2)*980,(i//2)*304;W.paste(a.resize((480,300)),(x,y));W.paste(b.resize((480,300)),(x+484,y))
    W.save('/tmp/viñetas.jpg',quality=88);print(W.size)
