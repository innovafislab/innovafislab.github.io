/* ================= los mandos de la ayuda que se repiten en Acústica y Fluidos ================= */
// L: donde se apuntan. Va detrás de ayu_gen.js; la fuente de 12 V usa también ayu_par.js. De esta fuente hay otras dos versiones, con los sitios de su bloque: ayF12, en emo_ayt.js y en amp_ayt.js
// un texto en parejas, como lo pide tfe_ayu.js
const ayPE=q=>({t:{es:q.t[0],en:q.t[1]},d:{es:q.d[0],en:q.d[1]}});
// los tres pulsadores del cronómetro (cro.js), que se señalan también en su rótulo
const ayCrT=L=>{['c.mar','c.cer','c.mod'].forEach((c,i)=>{L['cro_'+i]=Object.assign({a:'cro',p:'cr'+i,s:AYB(AYK('cr'+i),.0010,.0030)},AYG(c,i>1?0:1))});return L};
// lo que queda de la fuente de 12 V F (fuente12, amp_f12.js; en metros, en su frente): pilotos, disyuntor, salidas e interruptor de detrás. a: su clave en AP; dis y sw: las de KEYS; dc: [español, inglés], para qué se usa la continua
const ayF12v=(L,a,F,dis,sw,dc)=>{const c=(x,y,r,z1)=>zCil('z',-.0006,z1,r,x,y,F.g,F.F),q=(k,t,o)=>{L[a+'_'+k]=Object.assign({a,p:[F.g]},t,o)},g=AYP('f.dc',1,dc),b=[c(.0329,.0346,.0094,.0380),c(.0552,.0346,.0094,.0380)];
 q('le',AYG('f.led'),{z:c(-.0821,.1319,.0036,.0050)});q('li',AYG('f.lim'),{z:c(.0741,.1319,.0036,.0050)});q('dc',ayPE(g),{z:b,s:b});q('sw',AYG('f.sw'),{p:sw});
 q('di',AYD('Disyuntor','Circuit breaker','Protege la salida de alterna. Si la corriente pasa de 6,3 A, salta y la corta. Se rearma al pulsarlo.','It protects the AC output. If the current goes over 6.3 A, it trips and cuts it off. Pressing it resets it.',0),{z:c(-.0822,.1003,.0102,.0200)});
 q('ac',AYD('Salida de alterna','AC output','Da una tensión alterna fija, de 6 V entre los bornes 0 y 6 V y de 12 V entre 0 y 12 V, con 5 A como máximo.','It gives a fixed alternating voltage, 6 V between the 0 and 6 V sockets, and 12 V between 0 and 12 V, with 5 A at most.',0),{z:zCaja(-.0976,-.0208,.0205,.0650,-.0010,.0040,F.g,F.F)});return L};
