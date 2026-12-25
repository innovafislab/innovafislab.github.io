#!/usr/bin/env python3
"""El doble clic, en todas las prácticas (lo pidió el profesor el 25 dic 2026): dos pulsaciones seguidas en un mando son dos pulsaciones y no acercan la vista. El código está en motor/core.js (dclToma, KEYS[k].dcl) y, para Cuántica, en common/core.js.
python3 dcl.py fuentes            añade a cada c.js la línea con lo que no sigue la regla general (dclPon), si no la tiene
python3 dcl.py web [página…]      pone lo mismo en las páginas ya publicadas, sin volver a montarlas; no toca las que ya lo llevan"""
import re, sys, pathlib
AF = pathlib.Path(__file__).resolve().parent.parent; W = pathlib.Path('/home/claude/w/webrepo')
ANILLO = "h=>{const p=h.point.clone().applyMatrix4(mul(FUE.g.matrixWorld,FUE.F).invert());return p.z<-.004||Math.hypot(p.x*1000+105-FU.c[0],p.y*1000-11.2-FU.c[1])>31}"
MANDOS_CUA = "for(const k in KEYS)if(KEYS[k].grab&&!KEYS[k].tap&&!/^(cu\\d|pol|scr|mas|men)$/.test(k))KEYS[k].dcl=0;"
OG = "osc:h=>{const q=OS.en(h.point);return !q||q[0]!=='k'},gen:h=>!GE.en(h.point)"
# carpeta: (página, lo que se le dice a dclPon, código suelto). 1 o h=>…: ahí el doble clic acerca aunque la pieza responda a un toque; 0: un mando que solo se arrastra, y tampoco acerca
T = {
 'amp-cel': ('app-amp-campo-electrico.html', 'fz:0', ''),
 'amp-cmg': ('app-amp-campo-magnetico.html', 'bob:1,rej:1', ''),
 'amp-con': ('app-amp-condensador.html', "mm:h=>MM.tecla(h.point)!=='POW'", ''),
 'amp-esp': ('app-amp-carga-especifica.html', '', ''),
 'amp-ind': ('app-amp-induccion.html', 'gA:0', "SEC.forEach((o,i)=>dclPon({['so'+i]:()=>CA.us[i]>0}));"),
 'amp-ohm': ('app-amp-ley-ohm-3d.html', '', ''),
 'amp-res': ('app-amp-resistencia-interna.html', 'rac:0,rbc:0', ''),
 'cir-imp': ('app-cir-impedancias.html', OG, ''),
 'cir-osc': ('app-cir-osciloscopio.html', OG, ''),
 'cir-pot': ('app-cir-potencia.html', 'caj:h=>CAJ.cual(h.point)<0', ''),
 'cir-rc': ('app-cir-rc.html', OG, ''),
 'cir-the': ('app-cir-thevenin.html', 'cla:()=>!(S.part===1&&S.q<2)', "RR.forEach((r,i)=>dclPon({['r'+i]:()=>!!S.part||S.m===i}));"),
 'fai-aco': ('app-fai-pendulos-acoplados.html', 'chr:1', ''),
 'fai-cue': ('app-fai-modos-cuerda.html', '', ''),
 'fai-hoo': ('app-fai-hooke.html', 'chr:1,t0:()=>S.k===0,t1:()=>S.k===1', ''),
 'fai-pen': ('app-fai-pendulo-simple.html', 'bol:1', ''),
 'fai-poh': ('app-fai-pohl-amortiguadas.html', 'chr:1,fue:'+ANILLO, ''),
 'fai-rlc': ('app-fai-rlc.html', 'caj:h=>CAJ.cual(h.point)<0,oT:0,oV:0,oY:0,oX:0', ''),
 'fis-arq': ('app-fis-arquimedes.html', '', "for(let i=0;i<NE;i++)dclPon({['e'+i]:()=>!!S.p||S.e===i});"),
 'fis-cai': ('app-fis-caida-libre.html', 'bol:1', ''),
 'fis-hoo': ('app-fis-hooke.html', 'chr:1,t0:()=>S.k===0,t1:()=>S.k===1', ''),
 'fis-max': ('app-fis-rueda-maxwell.html', 'rue:1', ''),
 'fis-new': ('simulador-newton.html', 'car:1,dis:1', ''),
 'fis-pen': ('app-fis-pendulo-simple.html', 'bol:1', ''),
 'fis-pla': ('app-fis-plano-inclinado.html', 'd5:()=>S.p===1', ''),
 'arq': ('app-flu-arquimedes.html', '', "for(let i=0;i<NE;i++)dclPon({['e'+i]:()=>D.e===i});for(let i=0;i<3;i++)dclPon({['d'+i]:()=>D.d===i});"),
 'dar': ('app-flu-darcy-weisbach.html', 'vas:1,chr:1', ''),
 'den': ('app-flu-densidad-temperatura.html', '', ''),
 'mod': ('app-flu-modos-normales.html', '', ''),
 'ond': ('app-flu-ondas-sonoras.html', '', ''),
 'rot': ('app-flu-liquido-rotacion.html', 'chr:1', ''),
 'ten': ('app-flu-tension-superficial.html', 'rue:0', ''),
 'vac': ('app-flu-vaciado-deposito.html', 'gri:1,tpn:1,tub:1,chr:1', ''),
 'vib': ('app-flu-vibracion-cuerdas.html', 'pal:0', "for(const k in KEYS)if(k.startsWith('o_')&&KEYS[k].grab&&!KEYS[k].tap)KEYS[k].dcl=0;"),
 'vis': ('app-flu-viscosidad-agua.html', 'vlv:1,prb:1,chr:1', ''),
 'mec-ang': ('app-mec-momento-angular.html', 'pla:1,dis:1', ''),
 'mec-gir': ('app-mec-giroscopo.html', 'pes:()=>!S.p,pf:1', ''),
 'mec-poh': ('app-mec-oscilaciones-forzadas.html', 'chr:1,fue:'+ANILLO, ''),
 'mec-ste': ('app-mec-steiner.html', 'pf:1', ''),
 'met-adi': ('app-met-coef-adiabatico.html', 'val:0,baro:1,cro:1', ''),
 'met-cal': ('app-met-calor-latente.html', 'cub:1,cro:1', ''),
 'met-con': ('app-met-conveccion.html', '', ''),
 'met-idf': ('app-met-curvas-idf.html', '', ''),
 'met-int': ('app-met-introduccion.html', '', ''),
 'met-inv': ('app-met-invernadero.html', 'tta:1,ttc:1,cuc:1,pro:1,cro:1', ''),
 'met-sol': ('app-met-irradiacion-solar.html', 'sen:1', ''),
 'tfe-gases': ('app-tfe-capacidad-gases.html', 'bot:1', ''),
 'tfe-joule': ('app-tfe-joule-thomson.html', 'man:1,mh0:1,mh1:1', ''),
 'tfe-mec': ('app-tfe-equivalente-mecanico.html', 'man:0,pes:1,ter:1', "for(let i=0;i<3;i++)dclPon({['c'+i]:()=>S.c===i});for(let i=0;i<2;i++)dclPon({['p'+i]:()=>S.p===i,['d'+i]:()=>PR_[S.p].d===i});"),
 'tfe-metales': ('app-tfe-capacidad-metales.html', 'son:1,cic:1', ''),
 'tfe-stirling': ('app-tfe-motor-stirling.html', "tor:0,osc:h=>{const p=h.point.clone().applyMatrix4(mul(OS.W,OS.F0).invert()),q=OS.en(h.point);return !(Math.abs(p.x-.0248)<.0105&&Math.abs(p.y-.0133)<.0065)&&(!q||q[0]==='p')}", ''),
 'cua-dif': ('app-cua-difraccion-electrones.html', 'cal:1', MANDOS_CUA),
 'cua-fra': ('app-cua-franck-hertz.html', '', MANDOS_CUA),
 'cua-ger': ('app-cua-banda-germanio.html', '', MANDOS_CUA),
 'cua-hid': ('app-cua-hidrogeno.html', 'tub:1,red:1', MANDOS_CUA),
 'cua-int': ('app-cua-interferencias.html', 'scr:1', MANDOS_CUA+"for(let k=0;k<4;k++)dclPon({['m'+k]:()=>kPl()===k});"),
 'cua-pla': ('app-cua-planck.html', '', MANDOS_CUA+"FILT.forEach((F,i)=>dclPon({['fil'+i]:()=>S.fi===i}));"),
 'cua-ste': ('app-cua-stefan-boltzmann.html', '', MANDOS_CUA),
 'cua-zee': ('app-cua-zeeman.html', 'mon:1', MANDOS_CUA),
}
linea = lambda c: ('dclPon({'+T[c][1]+'});' if T[c][1] else '')+T[c][2]
COM = '// El doble clic acerca la vista donde no hay nada que pulsar (motor/core.js, KEYS[k].dcl). Lo que no sigue la regla: 1, o una función, donde sí acerca aunque responda a un toque; 0, un mando que solo se arrastra'
# lo del motor, tal como está en sus archivos
def trozo(p, a, b): s = p.read_text(encoding='utf8'); i = s.index(a); return s[i:s.index(b, i)]
M2 = trozo(AF/'motor/core.js', 'const DCL=[],', "box.addEventListener('dblclick'"); M1 = trozo(AF/'common/core.js', 'const DCL=[],', "box.addEventListener('dblclick'")
C2 = trozo(AF/'motor/core.js', '// El doble clic acerca la vista donde', 'const DCL=[],'); SALE = "if(a&&!a[0]||b&&(!b[0]||Math.hypot(a[1]-b[1],a[2]-b[2])>30)){"
def uno(s, a, b, re_=False, n=1):
    k = len(re.findall(a, s)) if re_ else s.count(a); assert k == n, (k, a[:90]); return re.sub(a, lambda m: b(m) if callable(b) else b, s) if re_ else s.replace(a, b)
def pagina(c):
    f = W/T[c][0]; s = f.read_text(encoding='utf8')
    if 'dclToma' in s:
        g = guia(s) if 'donde no haya botones' not in s else s
        if g != s: f.write_text(g, encoding='utf8'); return 'la guía'
        return 'ya'
    cmg = c == 'amp-cmg'; plano = (lambda t: ' '.join(x for x in t.split('\n') if not x.startswith('//'))) if cmg else (lambda t: t)  # la de campo magnético es también la plantilla de build.py: ni una línea más ni una menos
    s = uno(s, r'down\.k=k;down\.h=h;(\s*)if\(left&&K&&K\.grab\)', lambda m: 'down.k=k;down.h=h;dclToma(k,h,e);'+m.group(1)+'if(left&&K&&K.grab)', True)
    if c.startswith('cua-'):
        s = uno(s, "box.addEventListener('dblclick',e=>{const h=pick(e);if(!h){if(zb)", M1+"box.addEventListener('dblclick',e=>{const [a,b]=DCL.splice(0);"+SALE+"return}\n const h=pick(e);if(!h){if(zb)")
        for a, b in CUA: s = uno(s, a, b)
    else:
        s = uno(s, "box.addEventListener('dblclick',e=>{const d=DSH&&", ('' if cmg else C2)+plano(M2)+"box.addEventListener('dblclick',e=>{const [a,b]=DCL.splice(0);"+SALE+"DSH=null;return}"+('' if cmg else '\n ')+"const d=DSH&&")
    if linea(c): s = uno(s, r'window\.__app *=(?= *Object)', lambda m: linea(c)+('' if cmg else '\n')+m.group(0), True)
    s = guia(s); f.write_text(s, encoding='utf8'); return 'puesto'
# lo que dice la guía, en «Vista»
def guia(s):
    s = re.sub(r'(doble clic sobre (?:un aparato|una pieza))(?=,? (?:para verl|o sobre))', r'\1 (donde no haya botones ni mandos)', s)
    s = s.replace('Con doble clic te acercas a un aparato', 'Con doble clic, donde no haya botones ni mandos, te acercas a un aparato')
    return re.sub(r'(double-click(?: on)? (?:an instrument|a part))(?= to see)', r'\1 (away from buttons and knobs)', s)
# Cuántica: el cuerpo de un polímetro solo responde en su tecla; y dos toques en un mando no anulan lo que hizo el primero (cua_vivo.js)
CUA = [("KEYS[k]={tap(h){if(!h)return;const p=h.point.clone().applyMatrix4(O.M.clone().invert()),u=p.x*1000/PU+125,v=470-p.y*1000/PU;if(Math.abs(u-54)<34&&Math.abs(v-150)<14)on()},dbl:()=>O.cerca()}",
        "const enT=h=>{const p=h.point.clone().applyMatrix4(O.M.clone().invert()),u=p.x*1000/PU+125,v=470-p.y*1000/PU;return Math.abs(u-54)<34&&Math.abs(v-150)<14};KEYS[k]={dcl:h=>!enT(h),tap(h){if(h&&enT(h))on()},dbl:()=>O.cerca()}"),
       ("box.addEventListener('dblclick',e=>{const [a,b]=TOQ.L,q=TOQ.c;TOQ.L=[];", "box.addEventListener('dblclick',e=>{if(DCL.some(d=>!d[0])){TOQ.L=[];TOQ.c=null;return}const [a,b]=TOQ.L,q=TOQ.c;TOQ.L=[];")]
if __name__ == '__main__':
    q = sys.argv[1]
    if q == 'fuentes':
        for c in T:
            p = AF/c/'c.js'; s = p.read_text(encoding='utf8')
            if not linea(c) or linea(c) in s: print(c, 'nada' if not linea(c) else 'ya'); continue
            assert 'dclPon' not in s and '.dcl=' not in s, c
            p.write_text(s.rstrip('\n')+'\n'+COM+'\n'+linea(c)+'\n', encoding='utf8'); print(c, 'puesto')
        for f, (a, b) in zip(('cua_aparatos.js', 'cua_vivo.js'), CUA):
            p = AF/'common'/f; s = p.read_text(encoding='utf8')
            if b not in s: p.write_text(uno(s, a, b), encoding='utf8'); print(f, 'puesto')
    elif q == 'web':
        L = sys.argv[2:]
        for c in T:
            if L and T[c][0] not in L and c not in L: continue
            try: print(c, T[c][0], pagina(c))
            except AssertionError as e: print('NO', c, T[c][0], e)
