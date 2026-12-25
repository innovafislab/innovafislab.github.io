/* ================= los sonidos de la práctica ================= */
// Solo lo que se oye, con golpes grabados, los mismos que en la ley de Hooke: el toque de una pesa de ranura al caer sobre la de abajo o al dejarla en la mesa. Los pulsadores del cronómetro hacen un clic muy flojo. Los péndulos, los hilos y las manos no hacen ruido
//@@FILE ../fis-hoo/m.js
//@@FILE fis_son.js
muestras(MUESTRAS);
clicT=()=>SON.golpe('tecla',{v:.05,r:1.15,pos:CRG.position});
function sonar(){const m=cam('mo',D.mo?D.mo.j+'|'+D.mo.s:'');if(m&&m[0]){const [j,s]=m[0].split('|');if(+s>0)SON.golpe('pesa',{v:.036,r:+j===2?1.80:1.60,pos:POR.g.position});else SON.golpe('tabla',{v:.046,r:+j===2?1.40:1.28,pos:PES[+j].s})}}
//@@FILE met_voz.js
