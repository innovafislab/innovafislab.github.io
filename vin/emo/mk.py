# Viñeta de una práctica de fluidos: python3 mk.py ver|go <clave> [x y ancho [esquina]] (lee cfg.json). Recorte 16:10 de la captura de su app (claro y oscuro) con la ecuación de la ilustración antigua encima; cambia la tarjeta en laboratorios.html
import json,re,sys,os
import numpy as np
from PIL import Image,ImageDraw
sys.path.insert(0,'/home/claude/w/vin/all');import compose_all as C
REPO='/home/claude/w/webrepo';OUT=REPO+'/img/vinetas/';HERE='/home/claude/w/vin/emo/'
KEY=sys.argv[2];CF=json.load(open(HERE+'cfg.json',encoding='utf8'))[KEY];FILE=CF['file'];H4=CF['h4'];NAME=CF['name'];LAB=CF.get('lab','fluidos');KEEP=C.G3;A5=sys.argv[3:];CROP=tuple(map(int,A5[:3])) if len(A5)>2 else tuple(CF['crop']);PREF=A5[3] if len(A5)>3 else CF.get('corner');MASK=[]
def bgcol(im,k):
    x0,y0,x1,y1=k;b=np.concatenate([np.asarray(im.crop((x0,y0,x1,y0+6))).reshape(-1,3),np.asarray(im.crop((x0,y1-6,x1,y1))).reshape(-1,3),np.asarray(im.crop((x0,y0,x0+6,y1))).reshape(-1,3),np.asarray(im.crop((x1-6,y0,x1,y1))).reshape(-1,3)])
    v,c=np.unique(b,axis=0,return_counts=True);return tuple(int(q) for q in v[c.argmax()])
def render(src,bg=None):
    im=Image.open(src).convert('RGB');bg=bg or bgcol(im,KEEP);out=Image.new('RGB',im.size,bg);out.paste(im.crop(KEEP),KEEP[:2])
    d=ImageDraw.Draw(out)
    for r in MASK:d.rectangle(r,fill=bg)
    x0,y0,w=CROP;return out.crop((x0,y0,x0+w,int(round(y0+w/1.6)))).resize((960,600),Image.LANCZOS),bg
lt,_=render(HERE+'l_'+KEY+'.png',(255,255,255));dk,bg=render(HERE+'k_'+KEY+'.png')
q=json.load(open(HERE+'eq_'+KEY+'.json'));bx,by,bw,bh=q['bb'];fs=float(re.search(r'font-size[:=]"?([\d.]+)',q['html']).group(1));K=max(.8,min(1.0,12.6/fs))
lw,lh=bw*K+2*C.PX,bh*K+2*C.PY;res,_=C.place(lt,bw*K/C.K,bh*K/C.K,PREF);sc,pos,x,y=res[0]
if pos[0]=='T':y=C.INS/4
ox,oy=C.PX-bx*K,C.PY-by*K;A=' alt="" width="960" height="600" loading="lazy" decoding="async">'
fig=(f'<div class="fig shot" aria-hidden="true"><img class="lt" src="img/vinetas/{NAME}.webp"{A}<img class="dk" src="img/vinetas/{NAME}-dk.webp"{A}'
     f'<svg viewBox="0 0 240 150" aria-hidden="true"><g class="eqv" transform="translate({x:.1f} {y:.1f})"><rect width="{lw:.1f}" height="{lh:.1f}" rx="3.5"/>'
     f'<g transform="translate({ox:.2f} {oy:.2f}) scale({K:.3f})">{q["html"]}</g></g></svg></div>')
print('etiqueta',pos,sc,[r[:2] for r in res],'fondo oscuro',bg)
if sys.argv[1]=='ver':
    # vista previa con la etiqueta dibujada como un recuadro
    for im,n in((lt,'pv_lt.png'),(dk,'pv_dk.png')):
        im=im.copy();d=ImageDraw.Draw(im);d.rectangle((x*4,y*4,(x+lw)*4,(y+lh)*4),outline=(220,60,60),width=3);im.save(HERE+n)
    sys.exit()
lt.save(OUT+NAME+'.webp','WEBP',quality=84,method=6);dk.save(OUT+NAME+'-dk.webp','WEBP',quality=84,method=6)
p=REPO+'/laboratorios.html';s=open(p,encoding='utf8').read()
arts=[m for m in re.finditer(r'<article class="practice"[^>]*>.*?</article>',s,re.S) if '<h4>'+H4+'</h4>' in m.group(0) and m.start()>s.index('id="'+LAB+'"')][:1];assert len(arts)==1
m=arts[0];art=m.group(0);a=art.index('<div class="fig');b=art.index('<div class="body">');f=art[a:b].rstrip();assert f.endswith('</div>')
new=art[:a]+fig+art[a+len(f):]
if 'fig shot' not in f:   # se guarda la ilustración dibujada, junto a las demás
    bk=OUT+'ilustraciones-con-app.html';t=open(bk,encoding='utf8').read();t=t.rstrip('\n')+f'\n<!-- {LAB} · {H4} -->\n{f}\n';open(bk,'w',encoding='utf8').write(t)
link='<a class="simlink" href="'+FILE+'"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.5 L12 8 L5 12.5 Z"/></svg>App</a>'
if FILE not in new:
    i=new.index('</div><!--/plinks-->');new=new[:i]+link+new[i:]
s=s[:m.start()]+new+s[m.end():];open(p,'w',encoding='utf8').write(s);print('tarjeta cambiada')
