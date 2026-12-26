# Borrador cuántico: la ayuda. Es una página suelta, con un motor anterior al de las demás: aquí se le pone el módulo de la ayuda de las otras ocho (common/cua_ayu.js y common/fai_sil.js) con los cambios que necesita, y los textos de ayu.js
# python3 ayuda.py entrada.html salida.html  (se puede repetir sobre una página que ya la tiene, como la publicada: se sustituye)
import re,sys
A=__file__.rsplit('/',1)[0]+'/';C=A+'../common/';ent,sal=sys.argv[1:3];s=open(ent).read()
def E(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]);s=s.replace(a,b)
s=re.sub(r'<style id="ayucss">.*?</style>\n','',s,flags=re.S);s=re.sub(r'/\*ayu-ini\*/.*?/\*ayu-fin\*/\n','',s,flags=re.S)
css=open(C+'cua_css.html').read();i=css.index('/* la ayuda (cua_ayu.js)');j=css.index('/* la pregunta de ↺',i);css=css[i:j].rstrip('\n') # lo que sigue (la pregunta de ↺ y el panel que se aclara), la página ya lo tiene en su sitio
assert '.ayi{' in css and '.ayu.on' in css
css+='@media (max-width:820px),(max-height:520px){body.ayuda #pin,body.ayuda #pinr{visibility:hidden}}\n' # en el móvil, los recuadros dejan su sitio al de la ayuda
E('</head>','<style id="ayucss">'+css+'</style>\n</head>')
m=open(C+'cua_ayu.js').read().replace('LNGU','LNG') # esta página lleva su propio LNG (español e inglés)
def R(a,b,n=1):
    global m
    assert m.count(a)==n,(m.count(a),a[:120]);m=m.replace(a,b)
m,k=re.subn(r'\bWIN\b','MEAS.on',m);assert k==6,k # la ventana de medida
R("mode==='obj'","/^(rot|slide|screw|scr)$/.test(mode)") # mandos y piezas que se arrastran
R('unToque=(f=>g=>{if(solo){solo=false;return}f(g)})(unToque);','') # aquí, lo que hace un toque está en endPtr, que mira down.k
R("on&&el.closest('.pin.lect')?","on&&PM()&&(el===PIN.el||el===PIN.rz)?") # en el móvil, sin recuadros
R('mcBox]){','mcBox,...(PM()?[]:[PIN.el,PIN.rl])]){')
R("if(den(z,v.x*1000,v.y*1000,v.z*1000,1.2))b=z}return b}","if(den(z,v.x*1000,v.y*1000,v.z*1000,1.2))b=z}return b&&b.es?ID.get(b.es):b}") # es: un sitio de vidrio explica la pieza entera
js='/*ayu-ini*/\n'+open(C+'fai_sil.js').read().rstrip()+'\n'+m.rstrip()+'\n'+open(A+'ayu.js').read().rstrip()+'\n/*ayu-fin*/\n'
E('TALL=TALL0();applyLayout();size();',js+'TALL=TALL0();applyLayout();size();')
# el vidrio (filtros, lente, lámina y divisores) también se puede señalar: un doble clic en el centro de una pieza pasaba de largo. userData.pick: para la ayuda no tapa lo que hay detrás
if 'userData.pick=1' not in s:
    E("for(const b of BODIES)for(const q of b.casters)PICK.push(q);","for(const b of BODIES)for(const q of b.casters)PICK.push(q);for(const g of[POL.p1.g,POL.p2.g,POL.p3.g,LENS.g,QWP.g,BS1.g,BS2.g])g.traverse(q=>{if(q.isMesh&&q.userData.k&&!PICK.includes(q)&&q.geometry.attributes.vid){q.userData.pick=1;PICK.push(q)}});")
    E("if(isPol(k)){selPart(k);mode='slide';","if(isPol(k)&&!dc){selPart(k);mode='slide';")
# con el dedo y la ayuda puesta, el primer toque en un disco solo explica; el segundo lo lleva a ese ángulo
if 'down.tp=' not in s:
    E("if(down.off===0)setPol(dc,q.a,null);","if(down.off===0){if(AYU&&AYU.on&&e.pointerType==='touch')down.tp=q.a;else setPol(dc,q.a,null)}")
    E(" mode=null;down=null;box.classList.remove('dragging')}\n"," if(down&&!down.moved&&down.k&&down.tp!==undefined&&e.type==='pointerup')setPol(down.p,down.tp,null);\n mode=null;down=null;box.classList.remove('dragging')}\n")
    E("isPol,","isPol,",s.count("isPol,"))
    E("window.__bc={HL,","window.__bc={AYU:()=>AYU,HL,")
if '«Mostrar ayuda»' not in s:
    E("El botón naranja muestra el campo eléctrico de la luz: en naranja, la que va por un camino; en azul, la que va por el otro.</p>","«Visualizar la luz» muestra el campo eléctrico de la luz: en naranja, la que va por un camino; en azul, la que va por el otro. «Mostrar ayuda», el bocadillo con un signo de interrogación, explica para qué sirve cada cosa en esta práctica.</p>")
# «atrás»: al cerrar una ventana, un solo paso en el historial (lo mismo que HS en af/motor/build.py)
if 'var vu=0,sync=' not in s:
    E("else if(c<h)history.go(c-h)};","else if(c<h){vu=1;setTimeout(function(){if(vu){vu=0;sync()}},900);history.go(c-h)}};")
    E("var sync=function(){var c=n(),h=d();","var vu=0,sync=function(){if(vu)return;var c=n(),h=d();")
    E("addEventListener('popstate',function(e){var h=d()","addEventListener('popstate',function(e){if(vu){vu=0;e.stopImmediatePropagation();sync();return}var h=d()")
# «Vista inicial» (y ↺, que la pulsa) devuelve también la regla de cerca a su tamaño
if 'PIN.rz._z=1' not in s:E("$('#vwBtn').onclick=()=>{const v=fitV0();","$('#vwBtn').onclick=()=>{PIN.rz._z=1;PIN.rz._px=PIN.rz._py=0;const v=fitV0();")
open(sal,'w').write(s);print(len(s))
