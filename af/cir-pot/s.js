/* ================= lo que se toca y los sonidos ================= */
// Todos los mandos, teclas e interruptores responden, también los de detrás. La fuente no hace ruido: suena, muy bajo, lo que se toca. Cada interruptor de la caja que cambia de sitio, los selectores de los polímetros y las clavijas
//@@FILE mue.js
//@@FILE ../common/cir_son.js
//@@FILE ../common/emo_viv.js
//@@FILE ../common/cir_viv.js
function sonar(){const r=cam('r',CAJ.on.join(''));if(r){let n=0;for(let i=0;i<28;i++)if(+r[0][i]!==CAJ.on[i])SON.muesca(CAJ.sitio(i),.95,.034*n++,.90+.14*Math.random())}}
