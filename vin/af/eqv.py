# eqv.py <clave>...: saca la etiqueta con la ecuación de una tarjeta que ya lleva captura (laboratorios.html) y la guarda en eq_<clave>.json, para rehacer la viñeta sin cambiarla. Lee cfg.json: h4 y lab
import json,re,sys
sys.path.insert(0,'/home/claude/w/vin/all');import compose_all as C
H='/home/claude/w/vin/af/';c=json.load(open(H+'cfg.json',encoding='utf8'));s=open('/home/claude/w/webrepo/laboratorios.html',encoding='utf8').read()
for k in sys.argv[1:]:
    q=c[k];i=s.index('id="'+q['lab']+'"');m=[m for m in re.finditer(r'<article class="practice"[^>]*>.*?</article>',s[i:],re.S) if '<h4>'+q['h4']+'</h4>' in m.group(0)][0].group(0)
    r=re.search(r'<g class="eqv" transform="translate\(([\d.-]+) ([\d.-]+)\)"><rect width="([\d.]+)" height="([\d.]+)" rx="3.5"/><g transform="translate\(([\d.-]+) ([\d.-]+)\) scale\(([\d.]+)\)">(.*?)</g></g></svg>',m,re.S)
    x,y,w,h,ox,oy,K=map(float,r.groups()[:7]);j={'n':r.group(8).count('<text'),'bb':[round(v,2) for v in((C.PX-ox)/K,(C.PY-oy)/K,(w-2*C.PX)/K,(h-2*C.PY)/K)],'html':r.group(8),'blk':q['lab']}
    json.dump(j,open(H+'eq_'+k+'.json','w'),ensure_ascii=False,indent=1);print(k,j['bb'],(x,y),K)
