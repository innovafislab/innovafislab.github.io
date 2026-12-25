# pon_multimetro.py [ver]: pone en multimetro.html el dibujo con las imágenes (vin/rec/multimetro.js). Con «ver», en _multimetro.html
import re,sys
W='/home/claude/w/webrepo/';s=open(W+'multimetro.html').read();js=open('/home/claude/w/taller/vin/rec/multimetro.js').read()
a=s.index('  /* ================= Dibujo: placa ================= */');b=s.index('  /* ================= Interacción ================= */');s=s[:a]+js.rstrip('\n')+'\n\n'+s[b:]
def cam(a,b,n=1):
    global s
    if b in s and a not in s:return
    assert s.count(a)==n,(a,s.count(a));s=s.replace(a,b)
# los bornes de las fuentes y el sitio donde descansan los cables
for q,y in(('TP',124),('TN',228),('T1',368),('T2',452)):cam(q+': { x: 158, y: %d'%y,q+': { x: 152, y: %d'%y)
cam('plug: { x: 650, y: 548, jack: null }, probe: { x: 688, y: 640, pad: null }','plug: { x: 694, y: 84, jack: null }, probe: { x: 778, y: 252, pad: null }')
cam('plug: { x: 744, y: 548, jack: null }, probe: { x: 782, y: 640, pad: null }','plug: { x: 694, y: 332, jack: null }, probe: { x: 778, y: 500, pad: null }')
cam('park = { red: [650, 548], black: [744, 548] }','park = { red: [694, 84], black: [694, 332] }')
# el borne de abajo de R4 también se puede tocar con la punta
if 'N2: {' not in s:cam('N: { x: 240, y: 468, n: "N", l: "N" },','N: { x: 240, y: 468, n: "N", l: "N" }, N2: { x: 590, y: 468, n: "N", l: "N", d: -26 },')
d=s.index('<defs>',s.index('<svg id="mm"'));e=s.index('</defs>',d)
s=s[:d]+'''<defs>
        <linearGradient id="gVid" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".17"/><stop offset="1" stop-color="#fff" stop-opacity=".02"/></linearGradient>
      '''+s[e:]
# ni la rueda ni nada de esto necesita ya giro por CSS; el foco se marca con un filo
css='''<style id="mmreal">
#mm image{-webkit-user-drag:none}
#mm .cif{filter:drop-shadow(1.6px 2.2px .5px rgba(30,40,28,.20))}
#mm [tabindex]:focus{outline:none}
#mm [tabindex]:focus-visible .swbase{stroke:#1f6fd0;stroke-width:2.5}
#mm .click:hover .swbase{fill:rgba(255,255,255,.06)}
@media (min-width:901px){.bench .tasks button{padding-top:0;padding-bottom:0}}
@media (min-width:901px) and (max-width:1180px){.bench .tasks{gap:3px}.bench .tasks button{font-size:.8rem}.bench .tasks .n{width:19px;height:19px;font-size:.72rem}}
</style>'''
s=re.sub(r'<style id="mmreal">.*?</style>','',s,flags=re.S);i=s.index('<script src="i18n.js" defer>');s=s[:i]+css+s[i:]
open(W+('_multimetro.html' if 'ver' in sys.argv else 'multimetro.html'),'w').write(s);print('puesto',len(s))
