#!/usr/bin/env python3
"""Monta las apps 3D de las prácticas. Uso: python3 build.py <app> [destino]. La cabecera, el diálogo y la cola salen de common/plantilla.html; el motor y los mandos, de esta carpeta; la práctica, de ../<app>/ (scn.js, a.js, c.js, guia.html, app.json)."""
import re, sys, json, pathlib
# las prácticas con "motor": 2 en su app.json se montan con el motor nuevo, el de af/motor
_af = pathlib.Path(__file__).resolve().parent.parent
if json.loads((_af/sys.argv[1]/'app.json').read_text(encoding='utf8')).get('motor') == 2:
    import runpy; runpy.run_path(str(_af/'motor'/'build.py'), run_name='__main__'); sys.exit()
W = pathlib.Path('/home/claude/w/webrepo'); C = pathlib.Path(__file__).parent; app = sys.argv[1]; D = C.parent/app
B = (C/'plantilla.html').read_text(encoding='utf8').rstrip('\n').split('\n'); assert len(B) == 1304, len(B)
L = lambda a, b: B[a-1:b]
cfg = json.loads((D/'app.json').read_text(encoding='utf8')); T = cfg['title']
LAB, LABN = cfg.get('lab', 'fluidos'), cfg.get('labn', 'Acústica y Fluidos')  # bloque de laboratorios.html al que vuelve la flecha, y su nombre
def scan(txt):
    out = []
    for ln in txt.rstrip('\n').split('\n'):
        m = re.match(r'^//@@FILE (\S+)\s*$', ln)
        if m:
            f = D/m.group(1); f = f if f.exists() else C/m.group(1); out += scan(f.read_text(encoding='utf8'))
        else: out.append(ln)
    return out
F = lambda p: scan(p.read_text(encoding='utf8'))
head = [h.replace('<title>Campo magnético de una bobina · INNOVA-FIS-LAB</title>', '<title>'+T+' · INNOVA-FIS-LAB</title>') for h in L(1, 144)]
assert any('<title>'+T in h for h in head)
tail = [t.replace("encodeURIComponent('\"'+'Campo magnético'+'\"')", "encodeURIComponent('\"'+'"+T+"'+'\"')").replace('var N={"ampliacion": "Ampliación de Física"},l=\'ampliacion\'', 'var N='+json.dumps({LAB: LABN}, ensure_ascii=False)+',l=\''+LAB+'\'') for t in L(1244, len(B))]
# al cerrar una capa se deshace su paso del historial, y eso tarda un poco: si mientras tanto cambiaba otra clase de la página, se deshacían dos y se salía de la práctica. Se espera a que termine (vu), como en motor/build.py
for a, b in [("else if(c<h)history.go(c-h)};", "else if(c<h){vu=1;setTimeout(function(){if(vu){vu=0;sync()}},900);history.go(c-h)}};"), ("var sync=function(){var c=n(),h=d();", "var vu=0,sync=function(){if(vu)return;var c=n(),h=d();"), ("addEventListener('popstate',function(e){var h=d()", "addEventListener('popstate',function(e){if(vu){vu=0;e.stopImmediatePropagation();sync();return}var h=d()")]:
    assert sum(t.count(a) for t in tail) == 1, a
    tail = [t.replace(a, b) for t in tail]
assert any("'"+T+"'" in t for t in tail) and any('"'+LAB+'"' in t for t in tail)
AUG = cfg.get('aug'); two = lambda s: '<span class="two">'+s.replace('|', '<br>')+'</span>'
btn = lambda: '<button class="fbtn" id="vwBtn" type="button">Vista inicial</button>'+('<button class="fbtn tog" id="augBtn" type="button" aria-pressed="false">'+cfg.get('augsvg','')+(two(AUG) if '|' in AUG else '<span>'+AUG+'</span>')+'</button>' if AUG else '')+cfg.get('btns','')
body = F(C/'css.html') + ([] if not (D/'css.html').exists() else F(D/'css.html')) + [
 '<header><a class="back" href="laboratorios.html#'+LAB+'" aria-label="Volver al Laboratorio de '+LABN+'">←</a><h1>'+T+'</h1>',
 '<span class="sp"></span><button class="hbtn" id="gbtn" type="button"><span>Ocultar </span>guía</button></header>',
 '<main><section class="left"><div class="card">',
 '<div class="sim3" id="v3" aria-label="'+cfg['aria']+'"><canvas id="cv"></canvas></div>',
 '<div class="ctls"><div class="ctl">'+btn()+'</div><div class="ctl"><button class="vbtn" id="rstBtn" type="button" aria-label="Volver a la configuración inicial" title="Volver a la configuración inicial">↺</button></div></div>',
 '</div><div class="mctl" id="mctl"></div></section>', '<aside class="side card" id="side">'] + F(D/'guia.html') + ['</aside></main>']
import os
# solo para la comprobación física (carpeta f): apunta las piezas; nunca en la app que se publica
PHX = [] if not os.environ.get('PHX') else ['const PHSKIP='+json.dumps(re.findall(r'(?:function |const |,)([A-Za-z_]\w*)(?:=\([^)]*\)=>|=\w+=>|\()', '\n'.join(F(D/'a.js'))))+';']+F(C.parent/'f'/'phx.js')
if PHX: assert len(sys.argv) > 2 and '_f_' in sys.argv[2]
js = F(D/'scn.js')+F(C/'eng.js')+PHX+F(C/'lib_a.js')+F(C/'lib_b.js')+F(C/'fino.js')+F(C/'wet.js')+F(C/'foto.js')+F(C/'cau.js')+sum([F(C/m) for m in cfg.get('mods',[])],[])+F(D/'a.js')+F(C/'core.js')+F(D/'c.js')+F(C/'boot.js')
txt = '\n'.join(head+body+L(187, 193)+js+tail)
dst = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else W/cfg['file']
dst.write_text(txt, encoding='utf8'); print(dst, dst.stat().st_size, 'bytes')
