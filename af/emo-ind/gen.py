#!/usr/bin/env python3
"""Inducción electromagnética para el Laboratorio de Electromagnetismo: la simulación de Ampliación (af/amp-ind) tal cual, con las cuatro partes de la ficha de este bloque (intensidad, frecuencia, espiras y sección), su guía y su ayuda.

    python3 gen.py          rehace los archivos de esta carpeta a partir de los de af/amp-ind; después, python3 ../common/build.py emo-ind

No se toca nada de af/amp-ind: lo que cambia se cambia aquí, y si allí cambia una de esas líneas, avisa. Lo propio está en guia_a.html y guia_en_a.html (la guía hasta «Cómo está montado»; lo demás es lo de Ampliación), y en este archivo."""
import json, pathlib, re
D = pathlib.Path(__file__).resolve().parent; A = D.parent/'amp-ind'
lee = lambda f: (A/f).read_text(encoding='utf8')
def cambia(t, *P):
    for a, b in P:
        assert t.count(a) == 1, 'en af/amp-ind ha cambiado esto (%d veces): %s' % (t.count(a), a[:120]); t = t.replace(a, b)
    return t
pon = lambda f, t: (D/f).write_text(t, encoding='utf8')
# la escena, los aparatos y los sonidos, los de allí
for f in ('scn.js', 'a.js', 'emo_mue.js'): pon(f, '//@@FILE ../amp-ind/%s\n' % f)
c = json.loads(lee('app.json')); c.update(file='app-emo-induccion.html', lab='electromagnetismo', labn='Electromagnetismo'); pon('app.json', json.dumps(c, ensure_ascii=False, indent=1))
# las cuatro partes: cómo está todo al abrir cada una (en las III y IV, 10 kHz y unos 30 mA) y, en el panel, los botones de las bobinas en lugar de la frecuencia, que en esas dos partes no se cambia
pon('c.js', cambia(lee('c.js'),
 ("gm:4,gr:p?1:10,gw:0,u:p?.63:1.88,c:0,b:4,", "gm:4,gr:p===1?1:10,gw:0,u:[1.88,.94,2.81,2.81][p],c:[0,0,2,4][p],b:4,"),
 ("{on:true,d:p?'ACV200m':'ACV2'}", "{on:true,d:p===1?'ACV200m':'ACV2'}"),
 ("e:[parteI(0),parteI(1)]", "e:[0,1,2,3].map(parteI)"),
 ("S={part:s.part===1?1:0,", "S={part:n(s.part,0,3)?Math.round(s.part):0,"),
 ("// las dos partes, como al abrir", "// las cuatro partes, como al abrir"),
 ("partes([['I','intensidad'],['II','frecuencia']],", "partes([['I','intensidad'],['II','frecuencia'],['III','espiras'],['IV','sección']],"),
 ("mcSl(()=>({l:()=>'<span class=\"lg\">Frecuencia </span><i>f</i>'", """// en las partes III y IV, la bobina de inducción: 100, 200 o 300 espiras, y 26, 33 o 41 mm de diámetro
{const L={2:[2,1,0],3:[4,3,0]},row=mcRow('segs bob');row.setAttribute('role','group');for(let j=0;j<3;j++){const b=document.createElement('button');b.type='button';b.className='mmbtn seg';b.onclick=()=>{const q=L[S.part];if(q)cambia(q[j])};row.appendChild(b);MC.push(()=>{const q=L[S.part];if(!q)return;const c=q[j],t=S.part===2?SOL[c].n+'<span class="lg"> '+LNG.t('espiras','turns')+'</span>':'Ø '+Math.round(SOL[c].d*1000)+' mm',on=E().c===c;if(b._t!==t){b._t=t;b.innerHTML=t}if(b._on!==on){b._on=on;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)}})}
 MC.push(()=>{const v=S.part>1;if(row._v===v)return;row._v=v;row.style.display=v?'':'none';row.nextElementSibling.style.display=v?'none':''});LNG.cambio.push(()=>{row.setAttribute('aria-label',LNG.t('Bobina de inducción','Induction coil'));mcSync()});row.setAttribute('aria-label',LNG.t('Bobina de inducción','Induction coil'))}
mcSl(()=>({l:()=>'<span class="lg">Frecuencia </span><i>f</i>'""")))
# la ayuda, con la notación de la ficha (A, la sección) y lo que toca en cada parte
A2 = "<i>A</i><sub>2</sub>"; AY = {
 "En esta parte se ajusta una vez, para que <i>I</i><sub>ef</sub> sea de 30 mA.": "In this part it is adjusted once, so that <i>I</i><sub>ef</sub> is 30 mA."}
pon('ayu.js', cambia(lee('ayu.js'),
 ("A2='%s'" % A2, "A2='<i>A</i>'"),
 ("En esta parte se varía la frecuencia '+f+' y se mantiene la intensidad.']},", "En esta parte se varía la frecuencia '+f+' y se mantiene la intensidad.',FIJ,FIJ]},"),
 ("{const f='<i>f</i>',", "{const FIJ='El de la izquierda fija la potencia de diez y el de la derecha, el número por el que se multiplica. En esta parte la frecuencia <i>f</i> se mantiene en 10 kHz.',f='<i>f</i>',"),
 ("Al variar la frecuencia cambia '+Ie+', y con este mando se devuelve a su valor.']},", "Al variar la frecuencia cambia '+Ie+', y con este mando se devuelve a su valor.',...[0,1].map(()=>'Regula la tensión de salida y, con ella, la intensidad de la primaria. En esta parte se ajusta una vez, para que '+Ie+' sea de 30 mA.')]},"),
 ("En esta parte debe mantenerse constante.'],", "En esta parte debe mantenerse en 30 mA.',...[0,1].map(()=>'Mide la intensidad eficaz '+Ie+' de la primaria, de la que depende el campo. En esta parte debe mantenerse en 30 mA.')],"),
 ("la magnitud que se estudia en función de la intensidad y de la frecuencia.'", "la magnitud que se estudia: cómo cambia con la intensidad, con la frecuencia, con el número de espiras y con la sección.'")))
# el inglés
I_ = "<i>I</i><sub>ef</sub>"; en = lee('en.js').replace(A2, '<i>A</i>')
mas = {": espiras": ": turns", ": sección": ": cross-section",
 "Regula la tensión de salida y, con ella, la intensidad de la primaria. En esta parte se ajusta una vez, para que "+I_+" sea de 30 mA.": "Sets the output voltage and, with it, the current of the primary. In this part it is adjusted once, so that "+I_+" is 30 mA.",
 "Mide la intensidad eficaz "+I_+" de la primaria, de la que depende el campo. En esta parte debe mantenerse en 30 mA.": "Measures the rms current "+I_+" of the primary, on which the field depends. In this part it has to stay at 30 mA.",
 "Mide la tensión eficaz <i>V</i><sub>ef</sub> inducida en la secundaria, la magnitud que se estudia: cómo cambia con la intensidad, con la frecuencia, con el número de espiras y con la sección.": "Measures the rms voltage <i>V</i><sub>ef</sub> induced in the secondary, the quantity being studied: how it changes with the current, the frequency, the number of turns and the cross-section."}
pon('en.js', en.rstrip('\n')+'\nLNG.mas('+json.dumps(mas, ensure_ascii=False)+');\n')
# la guía: hasta «Cómo está montado», la de este bloque; el panel, con los botones de las partes III y IV
for f, g, h, a, b, ini in (('guia.html', 'guia_a.html', '<h2>Cómo está montado</h2>', 'giran los mandos del generador.', 'giran los mandos del generador<span class="p3 p4">; en esta parte, en lugar de la frecuencia están los botones con los que se cambia la bobina de inducción</span>.', ''),
                           ('guia_en.html', 'guia_en_a.html', '<h2>How it is set up</h2>', 'turn the knobs of the generator.', 'turn the knobs of the generator<span class="p3 p4">; in this part, instead of the frequency there are the buttons that change the induction coil</span>.', '<template id="guiaEN">\n')):
    t = lee(f); assert t.startswith(ini) and t.count(h) == 1; pon(f, ini+(D/g).read_text(encoding='utf8')+cambia(h+t.split(h)[1], (a, b)))
# qué se enseña de la guía en cada parte
i = lee('css.html'); k = '.side .p2{display:none}body[data-part="2"] .side .p2{display:revert}body[data-part="2"] .side .p1{display:none}'
pon('css.html', cambia(i, (k, ''.join('body[data-part="%d"] .side :is(.p1,.p2,.p3,.p4):not(.p%d){display:none}' % (n, n) for n in (1, 2, 3, 4))))+'<style id="bob">/* el renglón de las bobinas mide lo que el de la frecuencia: el panel no cambia de tamaño de una parte a otra */\n@media (min-width:821px) and (min-height:521px){html body:not(#_) .mctl .mrow.segs.bob .seg{height:22px}}@media (max-width:820px) and (orientation:portrait){html body:not(#_) .mctl .mrow.segs.bob{margin-bottom:0!important}}@media (max-width:820px) and (orientation:portrait){html body:not(#_) header #ptabs{width:100%;max-width:100%;overflow:hidden}html body:not(#_) header #ptabs .tab{flex:1 1 auto;padding:4px 2px!important;font-size:clamp(11.5px,3.45vw,14px)!important;white-space:nowrap}}@media (orientation:landscape) and (max-height:520px){html body:not(#_) .mctl .mrow.segs.bob .seg{height:26px}}</style>\n')
print('af/emo-ind, rehecha')
