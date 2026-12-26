#!/usr/bin/env python3
"""Monta las apps 3D de las prácticas. Uso: python3 build.py <app> [destino]. La cabecera, el diálogo y la cola salen de common/plantilla.html; el motor y los mandos, de esta carpeta; la práctica, de ../<app>/ (scn.js, a.js, c.js, guia.html, app.json)."""
import re, sys, json, pathlib
W = pathlib.Path('/home/claude/w/webrepo'); C = pathlib.Path(__file__).parent; app = sys.argv[1]; D = C.parent/app
B = (C.parent/'common'/'plantilla.html').read_text(encoding='utf8').rstrip('\n').split('\n'); assert len(B) == 1304, len(B)
L = lambda a, b: B[a-1:b]
cfg = json.loads((D/'app.json').read_text(encoding='utf8')); T = cfg['title']
LAB, LABN = cfg.get('lab', 'fluidos'), cfg.get('labn', 'Acústica y Fluidos')  # bloque de laboratorios.html al que vuelve la flecha, y su nombre
def scan(txt):
    out = []
    for ln in txt.rstrip('\n').split('\n'):
        m = re.match(r'^//@@FILE (\S+)\s*$', ln)
        if m:
            f = next(q for q in (D/m.group(1), C/m.group(1), C.parent/'common'/m.group(1)) if q.exists()); out += scan(f.read_text(encoding='utf8'))
        else: out.append(ln)
    return out
F = lambda p: scan(p.read_text(encoding='utf8'))
head = [h.replace('<title>Campo magnético de una bobina · INNOVA-FIS-LAB</title>', '<title>'+T+' · INNOVA-FIS-LAB</title>') for h in L(1, 144)]
assert any('<title>'+T in h for h in head)
tail = [t.replace("encodeURIComponent('\"'+'Campo magnético'+'\"')", "encodeURIComponent('\"'+'"+T+"'+'\"')").replace('var N={"ampliacion": "Ampliación de Física"},l=\'ampliacion\'', 'var N='+json.dumps({LAB: LABN}, ensure_ascii=False)+',l=\''+LAB+'\'') for t in L(1244, len(B))]
# al cerrar una capa se deshace su paso del historial, y eso tarda un poco: si mientras tanto cambiaba otra clase de la página, se deshacían dos y se salía de la práctica. Ahora se espera a que termine (vu)
HS = [("else if(c<h)history.go(c-h)};", "else if(c<h){vu=1;setTimeout(function(){if(vu){vu=0;sync()}},900);history.go(c-h)}};"), ("var sync=function(){var c=n(),h=d();", "var vu=0,sync=function(){if(vu)return;var c=n(),h=d();"), ("addEventListener('popstate',function(e){var h=d()", "addEventListener('popstate',function(e){if(vu){vu=0;e.stopImmediatePropagation();sync();return}var h=d()")]
HS.append(('No se ha podido iniciar la vista 3D. Abre este HTML en un navegador con WebGL activado.', 'Este navegador no puede dibujar la práctica en 3D. Prueba con Chrome, Edge, Firefox o Safari actualizados, o desde otro ordenador.'))
for a, b in HS:
    assert sum(t.count(a) for t in tail) == 1, a
    tail = [t.replace(a, b) for t in tail]
assert any("'"+T+"'" in t for t in tail) and any('"'+LAB+'"' in t for t in tail)
# en inglés: si la carpeta de la práctica tiene en.js y guia_en.html (los trae en_trae.py), entra el selector ES | EN de lng.js
EN = (D/'en.js').exists() and (D/'guia_en.html').exists()
AUG = cfg.get('aug'); two = lambda s: '<span class="two">'+s.replace('|', '<br>')+'</span>'
# sonido: si la carpeta de la práctica tiene s.js (define sonar(dt)), entra el motor de sonido y su botón
SN = (D/'s.js').exists() and not __import__('os').environ.get('NOSON'); SND = '''<button class="fbtn snd" id="sndBtn" type="button" aria-pressed="true" aria-label="Sonido" title="Sonido"><svg width="19" height="16" viewBox="0 0 19 16" aria-hidden="true"><path d="M1.500 5.600 H4.300 L8.300 2.200 V13.800 L4.300 10.400 H1.500 Z" fill="currentColor" stroke="currentColor" stroke-width="1.300" stroke-linejoin="round"/><path class="si" d="M11.300 5.300 a3.900 3.900 0 0 1 0 5.400 M13.700 3 a7.200 7.200 0 0 1 0 10" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/><path class="no" d="M11.700 5.700 L16.300 10.300 M16.300 5.700 L11.700 10.300" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round"/></svg></button>'''
btn = lambda: '<button class="fbtn" id="vwBtn" type="button">Vista inicial</button>'+('<button class="fbtn tog" id="augBtn" type="button" aria-pressed="false">'+cfg.get('augsvg','')+(two(AUG) if '|' in AUG else '<span>'+AUG+'</span>')+'</button>' if AUG else '')+cfg.get('btns','')+(SND if SN else '')
body = F(C/'css.html') + ([] if not (D/'css.html').exists() else F(D/'css.html')) + [
 '<header><a class="back" href="laboratorios.html#'+LAB+'" aria-label="Volver al Laboratorio de '+LABN+'">←</a><h1>'+T+'</h1>',
 '<span class="sp"></span><button class="hbtn" id="gbtn" type="button"><span>Ocultar </span>guía</button></header>',
 '<main><section class="left"><div class="card">',
 '<div class="sim3" id="v3" aria-label="'+cfg['aria']+'"><canvas id="cv"></canvas></div>',
 '<div class="ctls"><div class="ctl">'+btn()+'</div><div class="ctl"><button class="vbtn" id="rstBtn" type="button" aria-label="Volver a la configuración inicial" title="Volver a la configuración inicial">↺</button></div></div>',
 '</div><div class="mctl" id="mctl"></div></section>', '<aside class="side card" id="side">'] + F(D/'guia.html') + (F(D/'guia_en.html') if EN else []) + ['</aside></main>']
import os
# solo para la comprobación física (carpeta f): apunta las piezas; nunca en la app que se publica
PHX = [] if not os.environ.get('PHX') else ['const PHSKIP='+json.dumps(re.findall(r'(?:function |const |,)([A-Za-z_]\w*)(?:=\([^)]*\)=>|=\w+=>|\()', '\n'.join(F(D/'a.js'))))+';']+F(C.parent/'f'/'phx.js')
if PHX: assert len(sys.argv) > 2 and '_f_' in sys.argv[2]
# Módulos. Un texto es un archivo de esta carpeta o de common. {"en": [archivos], "da": "a,b"} los mete en un ámbito propio del que solo salen esos nombres: así se usa un aparato de otro bloque aunque sus funciones se llamen como las de aquí
FM = lambda m: F(C/m if (C/m).exists() else C.parent/'common'/m)
mod = lambda m: FM(m) if isinstance(m, str) else ['const {'+m['da']+'}=(()=>{']+sum([FM(q) for q in m['en']], [])+['return {'+m['da']+'}})();']
js = F(D/'scn.js')+F(C/'eng.js')+PHX+F(C/'lib_a.js')+F(C/'lib_b.js')+F(C/'fino.js')+F(C/'wet.js')+F(C/'foto.js')+F(C/'cau.js')+sum([mod(m) for m in cfg.get('mods',[])],[])+F(D/'a.js')+F(C/'core.js')+(F(C/'son.js') if SN else [])+F(D/'c.js')+(F(D/'s.js') if SN else [])+F(C/'boot.js')
ini = L(187, 193)
if EN:
    k = next(i for i, l in enumerate(ini) if l.startswith('const $=')) + 1; ini = ini[:k]+F(C/'lng.js')+F(D/'en.js')+ini[k:]
txt = '\n'.join(head+body+ini+js+tail)
if EN:  # la ayuda, los rótulos de la mesa y el arranque, en el idioma elegido; los módulos comunes no se tocan, porque los usan también páginas sin lng.js
    for a, b, n in [('window.__app=Object.assign(', 'LNG.ini();\nwindow.__app=Object.assign(', 1), ('q[lng]??q.es:q,', 'q[lng]??q.es:LNG.d(q),', None), ('const r=(t,p,s,y)=>{const Q=t.split(/_(.)/)', 'const r=(t,p,s,y)=>{t=LNG.d(t);const Q=t.split(/_(.)/)', None)]:
        c = txt.count(a); assert c == n or n is None and c < 2, (a, c); txt = txt.replace(a, b)
    txt = re.sub(r'(^const mesaT=.*?FONTS\.push\(re\);)', r'\1LNG.cambio.push(re);', txt, flags=re.M)
dst = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else W/cfg['file']
dst.write_text(txt, encoding='utf8'); print(dst, dst.stat().st_size, 'bytes')
