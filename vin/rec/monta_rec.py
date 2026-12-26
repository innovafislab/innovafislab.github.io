# monta_rec.py calibre|multimetro [ver]: monta la página entera con la cabecera común, su HTML, su estilo y su programa. Con «ver», en _calibre.html o _multimetro.html
# De la página publicada se conservan las letras (van dentro), los textos en inglés y las líneas comunes de la web (estadísticas, idioma, autoría)
import re,sys,json,subprocess,html
W='/home/claude/w/webrepo/';T='/home/claude/w/taller/vin/rec/';p=sys.argv[1];ver='ver' in sys.argv;L=lambda f:open(T+f,encoding='utf8').read().strip('\n')
viejo=open(W+p+'.html',encoding='utf8').read()
fuentes='\n'.join(m for m in re.findall(r'@font-face\s*\{[^}]*\}',viejo));I=json.loads(re.search(r'window\.I18N=(\{.*?\});</script>',viejo,re.S).group(1))
autoria=re.search(r'<!--autoria-->.*?<!--/autoria-->',viejo,re.S).group(0);tema=re.search(r'<script id="thm">.*?</script>',viejo,re.S).group(0);temajs=re.search(r'<script id="thmjs">.*?</script>',viejo,re.S).group(0)
ICO={k:re.search(r'<a href="%s\.html"[^>]*>(<span class="ii">.*?</span>)'%k,viejo,re.S).group(1) for k in('calibre','multimetro')}
P=json.loads(L('paginas.json'))[p];I.update(P['en'])
def tab(k,t):return '<a href="%s.html"%s>%s%s</a>'%(k,' aria-current="page"' if k==p else '',ICO[k],t)
cab='''<header class="snav cab"><a class="back" href="index.html" aria-label="Volver al inicio">←</a><h1>%s</h1><nav class="itabs" aria-label="Instrumentos">%s%s</nav><span class="sp"></span>%s<button type="button" class="thm" aria-label="Cambiar entre modo claro y oscuro" title="Modo claro / oscuro"><svg class="moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg><svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg></button></header>'''%(P['h1'],tab('calibre','Calibre'),tab('multimetro','Multímetro'),L(P['cab']) if P.get('cab') else '')
js=L(P['js'])
if '/*GLIFOS*/' in js:js=js.replace('/*GLIFOS*/{}',subprocess.run([sys.executable,T+'glifos.py'],capture_output=True,text=True,check=True).stdout.strip())
s='''<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">%s
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>%s</title>
<meta name="description" content="%s">
<style>
%s
</style>
<style id="reccss">
%s
%s
</style>
<script data-goatcounter="https://innovafislab.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script><script src="i18n.js" defer></script>
</head>
<body>
%s
%s
<script>/* los textos de esta página, en inglés: los toma i18n.js */window.I18N=%s;</script>
<script src="lib/zoom.js"></script>
<script>
%s
</script>
<script>/* de un instrumento a otro sin dejar rastro: «atrás» vuelve a la portada */document.querySelectorAll(".itabs a").forEach(function(a){a.addEventListener("click",function(e){if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();location.replace(a.href)})});</script>
%s%s</body>
</html>
'''%(tema,P['title'],P['desc'],fuentes,L('rec.css'),L(P['css']),cab,L(P['html']),json.dumps(I,ensure_ascii=False),js,temajs,autoria)
f=W+('_' if ver else '')+p+'.html';open(f,'w',encoding='utf8').write(s);print('montada',f,len(s)//1024,'kB')
