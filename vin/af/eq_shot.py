# eq_shot.py <clave> <data-fichas> : cuando la tarjeta ya lleva una captura, saca de ella la ecuación y la guarda en eq_<clave>.json, como hace eq.js con las ilustraciones dibujadas
import json,re,sys
sys.path.insert(0,'/home/claude/w/vin/all');import compose_all as C
k,f=sys.argv[1:3];S=open('/home/claude/w/webrepo/laboratorios.html',encoding='utf8').read()
b=re.search(r'<article class="practice" data-fichas="'+re.escape(f)+r'">(.*?)</article>',S,re.S).group(1)
g=re.search(r'<g class="eqv" transform="translate\(([-\d.]+) ([-\d.]+)\)"><rect width="([\d.]+)" height="([\d.]+)" rx="3.5"/><g transform="translate\(([-\d.]+) ([-\d.]+)\) scale\(([\d.]+)\)">(.*?)</g></g></svg>',b,re.S)
w,h,ox,oy,K=[float(v) for v in g.groups()[2:7]]
json.dump({'bb':[(C.PX-ox)/K,(C.PY-oy)/K,(w-2*C.PX)/K,(h-2*C.PY)/K],'html':g.group(8)},open('/home/claude/w/vin/af/eq_'+k+'.json','w'),ensure_ascii=False);print(open('/home/claude/w/vin/af/eq_'+k+'.json').read()[:300])
