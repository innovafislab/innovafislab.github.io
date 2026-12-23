/* ================= los sonidos de la práctica ================= */
// La caja: un chasquido seco por cada interruptor que cambia de sitio. El osciloscopio: los mandos de escala saltan de muesca en muesca y, al cambiar los voltios, se oye el relé que cambia la entrada; los de posición, muescas flojas. Lo demás no hace ruido
const pOs=()=>OSC.g.position;
function sonar(){const r=cam('r',S.r.join(''));if(r){let n=0;for(let i=0;i<28;i++)if(+r[0][i]!==S.r[i])SON.golpe('plastico',{v:.24,r:1.05+.25*Math.random(),pos:CAJ.sitio(i),t:.036*n++})}
 if(cam('td',S.td))SON.golpe('salto',{v:.22,r:1.12,pos:pOs});if(cam('vd',S.vd)){SON.golpe('salto',{v:.22,r:1.18,pos:pOs});SON.golpe('rele',{v:.26,r:.95,pos:pOs,t:.055})}
 if(cam('po',Math.round(OSC.Y.an(S.po)/16)))SON.golpe('plastico',{v:.05,r:2.1,az:.12,pos:pOs});if(cam('ph',Math.round(OSC.X.an(S.ph)/16)))SON.golpe('plastico',{v:.05,r:2.0,az:.12,pos:pOs})}
