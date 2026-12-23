#!/usr/bin/env python3
"""Monta las apps del bloque de Electromagnetismo: python3 emo_build.py <app> [destino]. Como build.py, pero con el motor del bloque: emo_eng.js en vez de eng.js, emo_mesa.js en vez de la mesa de lib_b.js, emo_vista.js en vez de foto.js y emo_ritmo.js detrás de core.js. Lo demás sale de los archivos comunes."""
import re, sys, json, pathlib, os
W = pathlib.Path('/home/claude/w/webrepo'); C = pathlib.Path(__file__).parent; M2 = C.parent/'motor'; app = sys.argv[1]; D = C.parent/app
B = (W/'app-amp-campo-magnetico.html').read_text(encoding='utf8').rstrip('\n').split('\n'); assert len(B) == 1304, len(B)
L = lambda a, b: B[a-1:b]
cfg = json.loads((D/'app.json').read_text(encoding='utf8')); T = cfg['title']; DOS = cfg.get('motor') == 2  # motor 2: el de Acústica y Fluidos (af/motor); los módulos del bloque se siguen buscando aquí
LAB, LABN = cfg.get('lab', 'electromagnetismo'), cfg.get('labn', 'Electromagnetismo')
def scan(txt):
    out = []
    for ln in txt.rstrip('\n').split('\n'):
        m = re.match(r'^//@@FILE (\S+)\s*$', ln)
        if m:
            f = next(q/m.group(1) for q in ([D, M2, C] if DOS else [D, C]) if (q/m.group(1)).exists()); out += scan(f.read_text(encoding='utf8'))
        else: out.append(ln)
    return out
F = lambda p: scan(p.read_text(encoding='utf8'))
def cambia(ls, a, b, n=1):
    t = '\n'.join(ls); assert t.count(a) == n, (a[:60], t.count(a)); return t.replace(a, b).split('\n')
head = [h.replace('<title>Campo magnético de una bobina · INNOVA-FIS-LAB</title>', '<title>'+T+' · INNOVA-FIS-LAB</title>') for h in L(1, 144)]
assert any('<title>'+T in h for h in head)
tail = [t.replace("encodeURIComponent('\"'+'Campo magnético'+'\"')", "encodeURIComponent('\"'+'"+T+"'+'\"')").replace('var N={"ampliacion": "Ampliación de Física"},l=\'ampliacion\'', 'var N='+json.dumps({LAB: LABN}, ensure_ascii=False)+',l=\''+LAB+'\'') for t in L(1244, len(B))]
assert any("'"+T+"'" in t for t in tail) and any('"'+LAB+'"' in t for t in tail)
AUG = cfg.get('aug'); two = lambda s: '<span class="two">'+s.replace('|', '<br>')+'</span>'
btn = '<button class="fbtn" id="vwBtn" type="button">Vista inicial</button>'+('<button class="fbtn tog" id="augBtn" type="button" aria-pressed="false">'+cfg.get('augsvg', '')+(two(AUG) if '|' in AUG else '<span>'+AUG+'</span>')+'</button>' if AUG else '')+cfg.get('btns', '')
body = F((M2 if DOS else C)/'css.html') + ([] if not (D/'css.html').exists() else F(D/'css.html')) + [
 '<header><a class="back" href="laboratorios.html#'+LAB+'" aria-label="Volver al Laboratorio de '+LABN+'">←</a><h1>'+T+'</h1>',
 '<span class="sp"></span><button class="hbtn" id="gbtn" type="button"><span>Ocultar </span>guía</button></header>',
 '<main><section class="left"><div class="card">',
 '<div class="sim3" id="v3" aria-label="'+cfg['aria']+'"><canvas id="cv"></canvas></div>',
 '<div class="ctls"><div class="ctl">'+btn+'</div><div class="ctl"><button class="vbtn" id="rstBtn" type="button" aria-label="Volver a la configuración inicial" title="Volver a la configuración inicial">↺</button></div></div>',
 '</div><div class="mctl" id="mctl"></div></section>', '<aside class="side card" id="side">'] + F(D/'guia.html') + ['</aside></main>']
# solo para la comprobación física (carpeta f): apunta las piezas; nunca en la app que se publica
PHX = [] if not os.environ.get('PHX') else ['const PHSKIP='+json.dumps(re.findall(r'(?:function |const |,)([A-Za-z_]\w*)(?:=\([^)]*\)=>|=\w+=>|\()', '\n'.join(F(D/'a.js'))))+';']+F(C.parent/'f'/'phx.js')
if PHX: assert len(sys.argv) > 2 and '_f_' in sys.argv[2]
if DOS:
    X = lambda n: M2/n if (M2/n).exists() else C/n
    js = F(D/'scn.js')+F(M2/'eng.js')+PHX+F(M2/'lib_a.js')+F(M2/'lib_b.js')+F(M2/'fino.js')+F(M2/'wet.js')+F(M2/'foto.js')+F(M2/'cau.js')+F(C/'emo_m2.js')+sum([F(X(m)) for m in cfg.get('mods', []) if m != 'emo_pal.js'], [])+F(D/'a.js')+F(M2/'core.js')+F(C/'emo_fin.js')+F(D/'c.js')+F(M2/'boot.js')
    txt = '\n'.join(head+body+L(187, 193)+js+tail); dst = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else W/cfg['file']
    dst.write_text(txt, encoding='utf8'); print(dst, dst.stat().st_size, 'bytes'); sys.exit()
libb = '\n'.join(F(C/'lib_b.js')); i = libb.index('/* ================= la mesa del laboratorio ='); libb = libb[:i].rstrip('\n').split('\n')+F(C/'emo_mesa.js')
# el vidrio y los líquidos usan el mismo tono que el resto
wet = '\n'.join(F(C/'wet.js')); wet, n = re.subn(r'vec3 tm\(vec3 c\)\{.*\}(?=\n)', "`+TMG+`vec3 tm(vec3 c){return clamp(tmN(max(c,0.)*${R3.toneMappingExposure.toFixed(3)}),0.,1.);}", wet, count=1); assert n == 1; wet = wet.split('\n')
js = F(D/'scn.js')+F(C/'emo_eng.js')+PHX+F(C/'lib_a.js')+libb+F(C/'fino.js')+wet+F(C/'emo_vista.js')+sum([F(C/m) for m in cfg.get('mods', [])], [])+F(D/'a.js')+F(C/'core.js')+F(C/'emo_ritmo.js')+F(D/'c.js')+F(C/'boot.js')
txt = '\n'.join(head+body+L(187, 193)+js+tail)
dst = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else W/cfg['file']
dst.write_text(txt, encoding='utf8'); print(dst, dst.stat().st_size, 'bytes')
