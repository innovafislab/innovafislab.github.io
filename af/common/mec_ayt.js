/* ================= la ayuda: los aparatos que comparten las prácticas de Mecánica Clásica ================= */
// Cada texto dice qué papel tiene eso en la práctica: qué se mide o qué se consigue con ello, y para qué, en frases completas y con los símbolos de la guía. Cómo está hecho, solo si ayuda a entender el experimento, y al final. Un calibre, un cronómetro o una regla llevan una sola explicación, sin sus partes. De lo evidente (la mesa, una varilla, un cable, un interruptor) y de los bornes que no se usan, nada.
// AYA[a]: un aparato, [su nombre en español, en inglés]. AYX[n]: lo que se explica de la parte n, que es el nombre que lleva en mec_ayz.js: a, su aparato; t, título; d, texto, los dos [español, inglés]; v(): lo que marca o cómo está puesta. Si el papel cambia de una parte de la práctica a otra, d es [lista en español, lista en inglés], e i() dice cuál toca.
// En los textos, _x_ va en cursiva y _I|z_ lleva subíndice. Aquí están la puerta fotoeléctrica, el adaptador, el cronómetro, el calibre y el trípode: cada práctica dice para qué sirven en ella
const AYA={},AYX={},ayPon=(a,L)=>{for(const n in L)AYX[n]=Object.assign({a},L[n])};
// la puerta. que, haz, bot, sel: los textos; modos: nombre de cada posición del conmutador; m(): cuál está puesta
function ayPuerta(m,o){AYA.pf=['Puerta fotoeléctrica','Light gate'];AYA.ada=['Adaptador de red','Mains adaptor'];
 ayPon('pf',{pf:{t:AYA.pf,d:o.que},'pf.haz':{t:['Haz de luz','Beam of light'],d:o.haz},'pf.bot':{t:['Retorno a cero','Reset'],d:o.bot},'pf.sel':{t:['Conmutador','Selector switch'],d:o.sel,v:()=>o.modos[m()]}});
 ayPon('ada',{ada:{t:AYA.ada,d:['Alimenta la puerta fotoeléctrica.','It powers the light gate.']}})}
// el cronómetro, el calibre y el trípode del aparato a. d: el texto; i(): cuál toca, si depende de la parte
const ayCrono=(d,i)=>{AYA.cr=['Cronómetro','Stopwatch'];ayPon('cr',{cr:{t:AYA.cr,d,i}})},ayCalibre=d=>{AYA.cal=['Calibre','Caliper'];ayPon('cal',{cal:{t:AYA.cal,d}})},
 ayTripode=(a,d)=>ayPon(a,{tri:{t:['Trípode','Tripod'],d}});
