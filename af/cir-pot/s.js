/* ================= los sonidos de la práctica ================= */
// La fuente zumba muy flojo, al doble de la frecuencia de la red, como cualquier transformador. En la caja, un chasquido seco por cada interruptor que cambia de sitio. Lo demás suena cuando se toca: los selectores de los polímetros y las clavijas
const pFu=()=>SRC.g.position,sFu=SON.zumba(pFu,[.25,1,.12,.42,.06,.22,.03,.12],{fc:900,s:.08});
function sonar(){sFu.set(50,.0075);const r=cam('r',CAJ.on.join(''));if(r){let n=0;for(let i=0;i<28;i++)if(+r[0][i]!==CAJ.on[i])SON.golpe('plastico',{v:.22,r:1.05+.25*Math.random(),pos:CAJ.sitio(i),t:.034*n++})}}
