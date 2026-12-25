# intro.py: la viñeta de «Introducción a la experimentación» (el cuaderno de af/emo-cuaderno), sin etiqueta: la ecuación va escrita en la hoja
import json,re
from PIL import Image
R='/home/claude/w/webrepo';H='/home/claude/w/vin/emo/';C=json.load(open(H+'cfg.json',encoding='utf8'))['intro'];N=C['name'];x,y,w=C['crop']
for a,b in(('l_',''),('k_','-dk')):Image.open(H+a+'intro.png').convert('RGB').crop((x,y,x+w,int(round(y+w/1.6)))).resize((960,600),Image.LANCZOS).save(R+'/img/vinetas/'+N+b+'.webp','WEBP',quality=86,method=6)
A=' alt="" width="960" height="600" loading="lazy" decoding="async">';fig=f'<div class="fig shot" aria-hidden="true"><img class="lt" src="img/vinetas/{N}.webp"{A}<img class="dk" src="img/vinetas/{N}-dk.webp"{A}</div>'
p=R+'/laboratorios.html';s=open(p,encoding='utf8').read();m=[m for m in re.finditer(r'<article class="practice"[^>]*>.*?</article>',s,re.S) if '<h4>'+C['h4']+'</h4>' in m.group(0) and m.start()>s.index('id="electromagnetismo"')][0]
a=m.group(0);i=a.index('<div class="fig');j=a.index('<div class="body">');f=a[i:j].rstrip();n=a[:i]+fig+a[i+len(f):]
if 'fig shot' not in f:
    b=R+'/img/vinetas/ilustraciones-con-app.html';t=open(b,encoding='utf8').read().rstrip('\n')+f"\n<!-- electromagnetismo · {C['h4']} -->\n{f}\n";open(b,'w',encoding='utf8').write(t)
open(p,'w',encoding='utf8').write(s[:m.start()]+n+s[m.end():]);print('tarjeta cambiada')
