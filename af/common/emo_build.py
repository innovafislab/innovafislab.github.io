#!/usr/bin/env python3
"""Monta las apps del bloque de Electromagnetismo: python3 emo_build.py <app> [destino]. Como build.py con el motor 2 (af/motor), más los módulos del bloque: emo_m2.js, delante de los aparatos; emo_fin.js, detrás de core.js; y emo_viv.js y emo_des.js, detrás de c.js."""
import re, sys, json, pathlib, os
W = pathlib.Path('/home/claude/w/webrepo'); C = pathlib.Path(__file__).parent; M2 = C.parent/'motor'; app = sys.argv[1]; D = C.parent/app
B = (C/'plantilla.html').read_text(encoding='utf8').rstrip('\n').split('\n'); assert len(B) == 1304, len(B)
L = lambda a, b: B[a-1:b]
cfg = json.loads((D/'app.json').read_text(encoding='utf8')); T = cfg['title']; assert cfg.get('motor') == 2  # el motor de Acústica y Fluidos (af/motor); los módulos del bloque se buscan aquí
LAB, LABN = cfg.get('lab', 'electromagnetismo'), cfg.get('labn', 'Electromagnetismo')
def scan(txt):
    out = []
    for ln in txt.rstrip('\n').split('\n'):
        m = re.match(r'^//@@FILE (\S+)\s*$', ln)
        if m:
            f = next(q/m.group(1) for q in [D, M2, C] if (q/m.group(1)).exists()); out += scan(f.read_text(encoding='utf8'))
        else: out.append(ln)
    return out
F = lambda p: scan(p.read_text(encoding='utf8'))
def cambia(ls, a, b, n=1):
    t = '\n'.join(ls); assert t.count(a) == n, (a[:60], t.count(a)); return t.replace(a, b).split('\n')
head = [h.replace('<title>Campo magnético de una bobina · INNOVA-FIS-LAB</title>', '<title>'+T+' · INNOVA-FIS-LAB</title>') for h in L(1, 144)]
assert any('<title>'+T in h for h in head)
tail = [t.replace("encodeURIComponent('\"'+'Campo magnético'+'\"')", "encodeURIComponent('\"'+'"+T+"'+'\"')").replace('var N={"ampliacion": "Ampliación de Física"},l=\'ampliacion\'', 'var N='+json.dumps({LAB: LABN}, ensure_ascii=False)+',l=\''+LAB+'\'') for t in L(1244, len(B))]
assert any("'"+T+"'" in t for t in tail) and any('"'+LAB+'"' in t for t in tail)
# «atrás», al cerrar algo: mientras hay un paso atrás en camino, no se pide otro; si no, la página se salía de la práctica (como en motor/build.py)
for a_, b_ in eval(re.search(r'^HS = (\[.*\])$', (M2/'build.py').read_text(encoding='utf8'), re.M).group(1)): tail = cambia(tail, a_, b_)
# en inglés: con en.js y guia_en.html en la carpeta de la práctica (los trae en_trae.py), entra el selector ES | EN de motor/lng.js, como en motor/build.py
EN = (D/'en.js').exists() and (D/'guia_en.html').exists()
AUG = cfg.get('aug'); two = lambda s: '<span class="two">'+s.replace('|', '<br>')+'</span>'
btn = '<button class="fbtn" id="vwBtn" type="button">Vista inicial</button>'+('<button class="fbtn tog" id="augBtn" type="button" aria-pressed="false">'+cfg.get('augsvg', '')+(two(AUG) if '|' in AUG else '<span>'+AUG+'</span>')+'</button>' if AUG else '')+cfg.get('btns', '')
body = F(M2/'css.html') + ([] if not (D/'css.html').exists() else F(D/'css.html')) + [
 '<header><a class="back" href="laboratorios.html#'+LAB+'" aria-label="Volver al Laboratorio de '+LABN+'">←</a><h1>'+T+'</h1>',
 '<span class="sp"></span><button class="hbtn" id="gbtn" type="button"><span>Ocultar </span>guía</button></header>',
 '<main><section class="left"><div class="card">',
 '<div class="sim3" id="v3" aria-label="'+cfg['aria']+'"><canvas id="cv"></canvas></div>',
 '<div class="ctls"><div class="ctl">'+btn+'</div><div class="ctl"><button class="vbtn" id="rstBtn" type="button" aria-label="Volver a la configuración inicial" title="Volver a la configuración inicial">↺</button></div></div>',
 '</div><div class="mctl" id="mctl"></div></section>', '<aside class="side card" id="side">'] + F(D/'guia.html') + (F(D/'guia_en.html') if EN else []) + ['</aside></main>']
# solo para la comprobación física (carpeta f): apunta las piezas; nunca en la app que se publica
PHX = [] if not os.environ.get('PHX') else ['const PHSKIP='+json.dumps(re.findall(r'(?:function |const |,)([A-Za-z_]\w*)(?:=\([^)]*\)=>|=\w+=>|\()', '\n'.join(F(D/'a.js'))))+';']+F(C.parent/'f'/'phx.js')
if PHX: assert len(sys.argv) > 2 and '_f_' in sys.argv[2]
X = lambda n: M2/n if (M2/n).exists() else C/n
js = F(D/'scn.js')+F(M2/'eng.js')+PHX+F(M2/'lib_a.js')+F(M2/'lib_b.js')+F(M2/'fino.js')+F(M2/'wet.js')+F(M2/'foto.js')+F(M2/'cau.js')+F(C/'emo_m2.js')+sum([F(X(m)) for m in cfg.get('mods', [])], [])+F(D/'a.js')+F(M2/'core.js')+F(C/'emo_fin.js')+F(D/'c.js')+F(C/'emo_viv.js')+F(C/'emo_des.js')+F(M2/'boot.js')
# la disposición vertical, solo con la mesa honda (HONDA, en scn.js: el móvil, y el ordenador si la escena se abre más alta que ancha); y, en el móvil en vertical, aunque el recuadro quede algo más ancho que alto (pantallas pequeñas con muchos mandos)
js = cambia(js, 'const TALL0=()=>box.clientHeight>Math.max(box.clientWidth,SCN.tall||0)', "const TALL0=()=>HONDA&&box.clientHeight>Math.max(box.clientWidth*(matchMedia('(max-width:820px) and (orientation:portrait)').matches?.72:1),SCN.tall||0)")
# dos arreglos del repaso general (26 dic 2026) que el motor común no trae todavía; cuando los traiga, esto no hace nada: la rueda sobre un recuadro se queda en él, sin mover la escena de detrás, y «Vista inicial» y ↺ devuelven los recuadros a su tamaño
if not any('pinIni' in x for x in js):
    js = cambia(js, "// recuadro fijo sobre la escena. o.draw(br): qué se dibuja en él; o.click: qué hace al pulsarlo\n", "// recuadro fijo sobre la escena. o.draw(br): qué se dibuja en él; o.click: qué hace al pulsarlo. La rueda sobre un recuadro se queda en él: no mueve la escena de detrás\n")
    js = cambia(js, "el.addEventListener(k,e=>e.stopPropagation());const p=Object.assign({el},o);PINS.push(p);return p}\n", "el.addEventListener(k,e=>e.stopPropagation());el.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation()},{passive:false});const p=Object.assign({el},o);PINS.push(p);return p}\n// «Vista inicial» y ↺ devuelven también los recuadros a su tamaño: _ini lo pone quien los amplía\nconst pinIni=()=>{for(const p of PINS)for(const e of p.el.querySelectorAll('*'))if(e._ini)e._ini()};\n")
    js = cambia(js, "Z.z=1;Z.x=Z.y=0}fg.classList.toggle('gra',on);ap()};\n", "Z.z=1;Z.x=Z.y=0}fg.classList.toggle('gra',on);ap()};\n el._ini=()=>{if(fg.classList.contains('gra'))gran();else if(Z.z>1){Z.z=1;ap()}};\n")
    js = cambia(js, "$('#vwBtn').onclick=()=>{if(WIN)WIN.hide();if(MDAQ)MDAQ.hide(false);", "$('#vwBtn').onclick=()=>{if(WIN)WIN.hide();if(MDAQ)MDAQ.hide(false);pinIni();")
# la ayuda común (tfe_ayu.js), en el móvil: el recuadro mide lo que el texto que enseña, y no lo que el más largo; de pie, va de lado a lado; y busca sitio cada vez, para no taparse a sí mismo lo que explica
if 'tfe_ayu.js' in cfg.get('mods', []):
    js = cambia(js, "const k=[w,innerWidth,innerHeight,lng].join()", "const k=[w,innerWidth,innerHeight,lng,PM()?act:act==='ini'].join()")
    js = cambia(js, "for(const w of F?[W-2*m]:", "for(const w of F||PM()&&innerHeight>innerWidth?[W-2*m]:")
    js = cambia(js, "if(fijo&&pos){const f=tapa(pos);", "if(fijo&&pos&&!PM()){const f=tapa(pos);")
    js = cambia(js, "if(pos&&b.c>coste(pos,", "if(pos&&!PM()&&b.c>coste(pos,")
    # también más ancho y más bajo, como un pie de foto, y antes sobre los recuadros de lectura (que se ocultan mientras tanto) que sobre el montaje; un papel de la mesa no cuenta como montaje
    js = cambia(js, "[400,350,310,280].filter((w,i)=>i>2||w<W*.55)", "[560,480,400,350,310,280].filter((w,i)=>i>4||(i>1||!PM())&&w<W*(i<2?.72:.55))")
    js = cambia(js, "for(const q of R)if(pisan(r,q,2))c+=.22", "for(const q of R)if(pisan(r,q,2))c+=.10")
    js = cambia(js, "&&!mesa(q)){const g=q.geometry,l=g.userData.lod", "&&!mesa(q)&&!q.userData.papel){const g=q.geometry,l=g.userData.lod")
    js = cambia(js, "let c=lleno(r)+(f>", "let c=lleno(r)+ayTap(r)+(f>")
    js = cambia(js, "@media (max-width:820px),(max-height:520px){.ayu{padding:7px 12px 9px;border-radius:11px;font-size:14px;line-height:1.33}", "@media (max-width:820px),(max-height:520px){.ayu>div:not(.v){display:none}.ayu{padding:7px 12px 9px;border-radius:11px;font-size:14px;line-height:1.33}")
    # el texto de entrada, que es el más largo, tiene su propio tamaño: los demás no cargan con él
    js = cambia(js, "@media (max-width:820px),(max-height:520px){.ayu>div", ".ayu>.ini:not(.v){display:none}\n@media (max-width:820px),(max-height:520px){.ayu>div")
    js = cambia(js, "const e=$d('div'),a=!q.gen", "const e=$d('div',k==='ini'?'ini':''),a=!q.gen")
    js = cambia(js, "coloca=fijo=>{if(!on||!box.clientWidth||WIN)return;", "coloca=fijo=>{if(!on||!box.clientWidth||WIN)return;if(coloca.i!==(act==='ini')){coloca.i=act==='ini';fijo=false;pos=null}")
# de las grabaciones, solo las de los sonidos que usa la práctica
S_ = '\n'.join(x for x in js if not x.startswith('const MUE=')); U = set(re.findall(r'SON\.(\w+)\(', S_)); U |= {'saca', 'enchufa'} if 'cambia' in U else set(); U |= {'raspa', 'vueltas'} if 'cursor' in U else set()
def suyas(x):
    m = re.match(r'const MUE=(\{.*\});$', x)
    return x if not m else 'const MUE='+json.dumps({k: v for k, v in json.loads(m.group(1)).items() if k in U}, separators=(',', ':'))+';'
js = [suyas(x) for x in js]
ini = L(187, 193)
if EN:
    k = next(i for i, l in enumerate(ini) if l.startswith('const $=')) + 1; ini = ini[:k]+F(M2/'lng.js')+F(D/'en.js')+ini[k:]
txt = '\n'.join(head+body+ini+js+tail)
if EN:  # la ayuda, los rótulos de la mesa y el arranque, en el idioma elegido; los módulos comunes no se tocan, porque los usan también páginas sin lng.js
    for a, b, n in [('window.__app=Object.assign(', 'LNG.ini();\nwindow.__app=Object.assign(', 1), ('q[lng]??q.es:q,', 'q[lng]??q.es:LNG.d(q),', None), ('const r=(t,p,s,y)=>{', 'const r=(t,p,s,y)=>{t=LNG.d(t);', None)]:
        c = txt.count(a); assert c == n or n is None and c < 2, (a, c); txt = txt.replace(a, b)
    txt = re.sub(r'(^const mesaT=.*?FONTS\.push\(re\);)', r'\1LNG.cambio.push(re);', txt, flags=re.M)
dst = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else W/cfg['file']
dst.write_text(txt, encoding='utf8'); print(dst, dst.stat().st_size, 'bytes')
# una función con el nombre de otra del motor la pisa sin avisar
import subprocess; r = subprocess.run(['python3', str(C.parent/'emo-banco'/'dupf.py'), str(dst)], capture_output=True, text=True)
if r.returncode: print('NOMBRES REPETIDOS', r.stdout, r.stderr); sys.exit(1)
