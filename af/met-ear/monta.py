#!/usr/bin/env python3
"""Monta «Observación con Earth»: python3 monta.py [destino]. No lleva mesa ni aparatos, así que no usa el motor 3D del taller, sino un globo propio (globo.js, en la tarjeta gráfica). La cabecera, los estilos, la sesión, el panel de mandos, el botón naranja y el sonido son los de todas las prácticas: salen de af/motor/ y de app-amp-campo-magnetico.html, como en af/motor/build.py."""
import re, sys, json, pathlib
D = pathlib.Path(__file__).resolve().parent; M = D.parent/'motor'; W = pathlib.Path('/home/claude/w/webrepo')
B = (D.parent/'common'/'plantilla.html').read_text(encoding='utf8').rstrip('\n').split('\n'); assert len(B) == 1304, len(B)
L = lambda a, b: B[a-1:b]
R = lambda p: p.read_text(encoding='utf8').rstrip('\n')
cfg = json.loads(R(D/'app.json')); T, LAB, LABN = cfg['title'], cfg['lab'], cfg['labn']
def incluye(t, d):
    return '\n'.join(incluye(R(d/m.group(1)), d) if (m := re.match(r'^//@@FILE (\S+)\s*$', ln)) else ln for ln in t.split('\n'))
def cambia(t, a, b):
    assert t.count(a) == 1, (a[:70], t.count(a)); return t.replace(a, b)
head = cambia('\n'.join(L(1, 144)), '<title>Campo magnético de una bobina · INNOVA-FIS-LAB</title>', '<title>'+T+' · INNOVA-FIS-LAB</title>')
tail = cambia(cambia('\n'.join(L(1244, len(B))), "encodeURIComponent('\"'+'Campo magnético'+'\"')", "encodeURIComponent('\"'+'"+T+"'+'\"')"), 'var N={"ampliacion": "Ampliación de Física"},l=\'ampliacion\'', 'var N='+json.dumps({LAB: LABN}, ensure_ascii=False)+',l=\''+LAB+'\'')
# de build.py se toman el arreglo del botón de atrás (al cerrar algo nada más abrirlo, retrocedía dos pasos) y el botón del sonido, para que sean siempre los mismos
for a, b in __import__('ast').literal_eval(re.search(r'^HS = (\[.*\])$', R(M/'build.py'), re.M).group(1)): tail = cambia(tail, a, b)
SND = re.search(r"SND = '''(.*?)'''", R(M/'build.py'), re.S).group(1)
two = '<span class="two">'+cfg['aug'].replace('|', '<br>')+'</span>'
btn = '<button class="fbtn" id="vwBtn" type="button">Vista inicial</button><button class="fbtn tog" id="augBtn" type="button" aria-pressed="false">'+cfg['augsvg']+two+'</button>'+SND
body = '\n'.join([incluye(R(M/'css.html'), M), R(D/'css.html'),
 '<header><a class="back" href="laboratorios.html#'+LAB+'" aria-label="Volver al Laboratorio de '+LABN+'">←</a><h1>'+T+'</h1>',
 '<span class="sp"></span><button class="hbtn" id="gbtn" type="button"><span>Ocultar </span>guía</button></header>',
 '<main><section class="left"><div class="card">',
 '<div class="sim3" id="v3" aria-label="'+cfg['aria']+'"><canvas id="cv"></canvas></div>',
 '<div class="ctls"><div class="ctl">'+btn+'</div><div class="ctl"><button class="vbtn" id="rstBtn" type="button" aria-label="Volver a la configuración inicial" title="Volver a la configuración inicial">↺</button></div></div>',
 '</div><div class="mctl" id="mctl"></div></section>', '<aside class="side card" id="side">', incluye(R(D/'guia.html'), D), '</aside></main>'])
core = incluye(R(M/'core.js'), M); i = core.index('/* ================= sesión:'); comun = core[i:]
js = incluye(R(D/'c.js'), D)
js = cambia(js, '//@@COMUN sesion y mandos', comun+'\n'+incluye(R(M/'son.js'), M)+'\n'+incluye(R(D/'s.js'), D))
# la ayuda (ayu.js) lleva los estilos y el dibujo del botón de la de las demás prácticas, para que sean siempre los mismos
ay = R(D.parent/'common'/'tfe_ayu.js'); js = cambia(js, '/*@@AYUCSS*/', re.search(r'ST\.textContent=`(.*?)`', ay, re.S).group(1)); js = cambia(js, '/*@@AYUSVG*/', re.search(r"bt\.innerHTML='(<svg.*?</svg>)", ay).group(1))
boot = R(M/'boot.js'); k = boot.index("if(typeof SON==='object')"); js = cambia(js, '//@@COMUN arranque del sonido', boot[k:].split('\n')[0])
pre = '\n'.join(L(187, 193))+"\nconst cl=(v,a,b)=>Math.max(a,Math.min(b,v)),V3=(x,y,z)=>new THREE.Vector3(x,y,z),CAM=new THREE.PerspectiveCamera(30,1,.02,12);"
txt = '\n'.join([head, body, pre, cambia(R(D/'tierra.js'), '/*@@DIAS*/', R(D/'imagen'/'dias.json')), R(D/'globo.js'), cambia(incluye(R(D/'vivo.js'), D), '/*@@REDES*/', R(D/'imagen'/'redes.json')), js, tail])
dst = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else W/cfg['file']
dst.write_text(txt, encoding='utf8'); print(dst, dst.stat().st_size, 'bytes')
