/* ================= los sonidos de la práctica ================= */
// La fuente no hace ruido: suena lo que se toca. En la caja, un chasquido seco por cada interruptor que cambia de sitio; además, los selectores de los polímetros y las clavijas
function sonar(){const r=cam('r',CAJ.on.join(''));if(r){let n=0;for(let i=0;i<28;i++)if(+r[0][i]!==CAJ.on[i])SON.golpe('plastico',{v:.22,r:1.05+.25*Math.random(),pos:CAJ.sitio(i),t:.034*n++})}}
