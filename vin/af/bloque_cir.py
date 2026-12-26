# La viñeta del bloque de Circuitos en la portada: python3 bloque_cir.py ver|go [esquina]. Una foto macro de las resistencias de Potencia (macro.js; el original, bloque_cir.jpg), con la ley de Ohm encima. Cambia la tarjeta de index.html
import re,sys,json
from PIL import Image,ImageDraw
sys.path.insert(0,'/home/claude/w/vin/all');import compose_all as C
REPO='/home/claude/w/webrepo/';HERE='/home/claude/w/vin/af/';NAME='cir-bloque'
lt=Image.open(HERE+'bloque_cir.jpg').convert('RGB').resize((960,600),Image.LANCZOS)
q=json.load(open(HERE+'eq_amp-ohm.json'));html=q['html'].replace('</tspan> I R<','</tspan> R I<');assert ' R I<' in html
bx,by,bw,bh=q['bb'];fs=float(re.search(r'font-size[:=]"?([\d.]+)',html).group(1));K=max(.8,min(1.0,12.6/fs));lw,lh=bw*K+2*C.PX,bh*K+2*C.PY
res,_=C.place(lt,bw*K/C.K,bh*K/C.K,sys.argv[2] if len(sys.argv)>2 else None);sc,pos,x,y=res[0]
if pos[0]=='T':y=C.INS/4
ox,oy=C.PX-bx*K,C.PY-by*K;print('etiqueta',pos,[r[:2] for r in res])
if sys.argv[1]=='ver':
    im=lt.copy();ImageDraw.Draw(im).rectangle((x*4,y*4,(x+lw)*4,(y+lh)*4),fill=(255,255,255),outline=(220,60,60),width=2);im.save('/tmp/mac/bver.png');sys.exit()
lt.save(REPO+'img/vinetas/'+NAME+'.webp','WEBP',quality=88,method=6)
A=' alt="" width="960" height="600" loading="lazy" decoding="async">';S='img/vinetas/'+NAME+'.webp'
fig=(f'<div class="fig shot" aria-hidden="true"><span class="sh"><img class="lt" src="{S}"{A}<img class="dk" src="{S}"{A}<svg viewBox="0 0 240 150" aria-hidden="true"><g class="eqv" transform="translate({x:.1f} {y:.1f})"><rect width="{lw:.1f}" height="{lh:.1f}" rx="3.5"/>'
     f'<g transform="translate({ox:.2f} {oy:.2f}) scale({K:.3f})">{html}</g></g></svg></span></div>')
p=REPO+'index.html';s=open(p,encoding='utf8').read();i=s.index('data-lab="circuitos"');a=s.index('<div class="fig shot"',i);b=s.index('</svg></span></div>',a)+len('</svg></span></div>');assert b-a<4000 and s[a:b].count('<div')==1
open(p,'w',encoding='utf8').write(s[:a]+fig+s[b:]);print('portada cambiada')
