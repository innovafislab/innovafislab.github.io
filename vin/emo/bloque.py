# bloque.py <clave>: la viñeta del bloque de Electromagnetismo (index.html y laboratorios.html) es la de esa práctica, con su ecuación algo mayor
import json,re,sys
R='/home/claude/w/webrepo';N=json.load(open('/home/claude/w/vin/emo/cfg.json',encoding='utf8'))[sys.argv[1]]['name'];L=open(R+'/laboratorios.html',encoding='utf8').read()
art=[m.group(0) for m in re.finditer(r'<article class="practice"[^>]*>.*?</article>',L,re.S) if f'img/vinetas/{N}.webp' in m.group(0)][0]
g=re.search(r'<g class="eqv" transform="translate\(([\d.]+) ([\d.]+)\)"><rect width="([\d.]+)" height="([\d.]+)".*?</g></g></svg>',art,re.S);x,y,w,h=map(float,g.groups());E=g.group(0)[:-6]
# la esquina de la imagen en la que está la etiqueta, para que crezca hacia dentro
cx=4.0 if x<120-w/2 else 236.0;cy=4.0 if y<75-h/2 else 146.0
A=' alt="" width="960" height="600" loading="lazy" decoding="async">';fig=f'<div class="fig shot" aria-hidden="true"><span class="sh"><img class="lt" src="img/vinetas/{N}.webp"{A}<img class="dk" src="img/vinetas/{N}-dk.webp"{A}<svg viewBox="0 0 240 150" aria-hidden="true"><g transform="translate({cx} {cy}) scale(1.10) translate({-cx} {-cy})">{E}</g></svg></span></div>'
for f in('index.html','laboratorios.html'):
    s=open(R+'/'+f,encoding='utf8').read();i=s.index('<!--emocard-->');j=s.index('<!--/emocard-->',i);c=s[i:j];a=c.index('<div class="fig');b=c.index('</span></div>',a)+len('</span></div>');s=s[:i]+c[:a]+fig+c[b:]+s[j:];open(R+'/'+f,'w',encoding='utf8').write(s);print(f,'bien')
