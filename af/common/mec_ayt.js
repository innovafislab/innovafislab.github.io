/* ================= la ayuda: los aparatos que comparten las prácticas de Mecánica Clásica ================= */
// Cada texto dice qué papel tiene eso en la práctica: qué se mide o qué se consigue con ello, y para qué, en frases completas y con los símbolos de la guía. Cómo está hecho, solo si ayuda a entender el experimento, y al final. Un calibre o una regla llevan una sola explicación, sin sus partes. De lo evidente (la mesa, una varilla, un cable), nada. Cada botón, cada mando, cada borne y cada piloto lleva la suya, también si no se usa (el profesor, 28 dic 2026): lo que hacen los de los aparatos corrientes sale de ayu_gen.js y ayu_par.js.
// AYA[a]: un aparato, [su nombre en español, en inglés]. AYX[n]: lo que se explica de la parte n, que es el nombre que lleva en mec_ayz.js: a, su aparato; t, título; d, texto, los dos [español, inglés]; v(): lo que marca o cómo está puesta. Si el papel cambia de una parte de la práctica a otra, d es [lista en español, lista en inglés], e i() dice cuál toca. so: dónde está, cuando no es una pieza con nombre ({p:'cr0'}, una tecla).
// En los textos, _x_ va en cursiva y _I|z_ lleva subíndice. Aquí están la puerta fotoeléctrica, el adaptador, el cronómetro, el calibre y el trípode: cada práctica dice para qué sirven en ella
const AYA={},AYX={},ayPon=(a,L)=>{for(const n in L)AYX[n]=Object.assign({a},L[n])};
// la puerta. que, haz, bot, sel: los textos; modos: nombre de cada posición del conmutador; m(): cuál está puesta
function ayPuerta(m,o){AYA.pf=['Puerta fotoeléctrica','Light gate'];AYA.ada=['Adaptador de red','Mains adaptor'];
 ayPon('pf',{pf:{t:AYA.pf,d:o.que},'pf.haz':{t:['Haz de luz','Beam of light'],d:o.haz},'pf.bot':{t:['Retorno a cero','Reset'],d:o.bot},'pf.sel':{t:['Conmutador','Selector switch'],d:o.sel,v:()=>o.modos[m()]}});
 ayPon('ada',{ada:{t:AYA.ada,d:['Alimenta la puerta fotoeléctrica.','It powers the light gate.']}});
 ayPon('pf',{'pf.dc':AYPF.dc,'pf.sal':AYPF.sal,'pf.dis':AYPF.dis})}
// el cronómetro, el calibre y el trípode del aparato a. d: el texto; i(): cuál toca, si depende de la parte
const ayCrono=(d,i)=>{AYA.cr=['Cronómetro','Stopwatch'];ayPon('cr',{cr:{t:AYA.cr,d,i},'cr.mar':{...AYP('c.mar'),so:{p:'cr0',d:AYB(AYK('cr0'))}},'cr.cer':{...AYP('c.cer'),so:{p:'cr1',d:AYB(AYK('cr1'))}},'cr.mod':{...AYP('c.mod',0),so:{p:'cr2',d:AYB(AYK('cr2'))}}})},ayCalibre=d=>{AYA.cal=['Calibre','Caliper'];ayPon('cal',{cal:{t:AYA.cal,d},...Object.fromEntries(Object.keys(ayCalT).map(k=>['cal.'+k,{t:ayCalT[k][0],d:ayCalT[k][1],so:{si:ayCalC}}]))})},
 ayTripode=(a,d)=>ayPon(a,{tri:{t:['Trípode','Tripod'],d}});
