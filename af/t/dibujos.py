# hace una página ligera con los dibujos de cada guía: sus estilos, «El experimento» y lo que los mueve, sin el montaje
import sys,os,re,json,glob
W=sys.argv[1].rstrip('/')+'/';O=sys.argv[2].rstrip('/')+'/' # python3 af/t/dibujos.py web salida: una página ligera por práctica, con los dibujos de su guía y lo que los mueve, sin el montaje. Las recorre dibujos.js; dib_contra.js busca flechas y rótulos que no se distinguen
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))+'/../esq');import esq
os.makedirs(O,exist_ok=True);R=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/../esq/paginas.json'));n=0
for b in R:
    s=open(W+b,encoding='utf8').read()
    css=''.join(re.findall(r'<style[^>]*>[\s\S]*?</style>',s[:s.find('<script type="module"') if '<script type="module"' in s else 400000]))
    B=[];i=0
    while (i:=s.find(esq.INI,i))>=0:
        j=s.find(esq.FIN,i)+len(esq.FIN);B.append(s[i:j]);i=j
    J=re.findall(r'/\*dib-ini\*/([\s\S]*?)/\*dib-fin\*/',s)
    js='\n'.join(J).replace('const DIBV=[];','const DIBV=[];window.__ev=c=>eval(c);')
    k=re.search(r'<link[^>]*katex[^>]*>',s);side=re.search(r'<(?:aside|div|section)[^>]*id="side"[^>]*>',s)
    h='<!doctype html><html lang="es"><head><meta charset="utf-8">'+(k.group(0) if k else '')+css+'<style>html,body{overflow:auto!important;height:auto!important;background:#fff}#side{position:static!important;display:block!important;width:372px!important;height:auto!important;max-height:none!important;overflow:visible!important;transform:none!important;visibility:visible!important;opacity:1!important;padding:12px!important;margin:0}#side>*,#side div:has(figure),#side figure{display:block!important}</style></head><body><div class="side guia lista" id="side"><div class="es-only">'+B[0]+'</div></div><script>'+('var LNG=null,LNGU={guias:[]},S={},D={},cl=(v,a,b)=>Math.max(a,Math.min(b,v)),clamp=cl,mix=(a,b,t)=>a+(b-a)*t,PI=Math.PI,ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};' )+js+'</script></body></html>'
    open(O+b,'w',encoding='utf8').write(h);n+=1
    if not J or len(B)!=2:print(b,'dib',len(J),'bloques',len(B))
print(n)
