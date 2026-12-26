/* ================= la luz y la mesa del laboratorio (prácticas de Cuántica) ================= */
// La mesa azul de canto negro y la pared de baldosa blanca de Electromagnetismo y de casi todas las demás prácticas (el profesor, 26 dic: «creo que ahí es donde se consigue mayor realismo»), con los mismos tonos en la pantalla: unos 125, 163, 191 y 237, 239, 235. Y para la luz, los reflejos y lo que se ve alrededor, la misma sala que ellas (af/motor/env.js): paredes blancas y ventanas a la izquierda. Se ponen una sola vez, al leer SCN.mesa, antes de que el motor calcule nada; lo que traía el motor común (la fotografía de otro laboratorio) deja de usarse
const CULUZ=(()=>{const L=(()=>{
//@@FILE ../motor/env.js
return ENVD})();let ya=false;
 // col: el color del tablero; alb: la luz que devuelve a los aparatos; som: lo claro que se cuenta el tablero al pintar encima la sombra de lo que se mueve; osc: cuánto se oscurece con la luz apagada, para que quede en un gris oscuro, como la pared; bri: lo mismo, para la luz que le llega de un tubo o de una lámpara del montaje; fon: tono del resto de la sala; pared y mueble: color de la baldosa y del frente de la mesa
 const mesa={col:'#6a829b',alb:[.156,.242,.356],som:[.114,.176,.259],osc:2.483,bri:4.14,fon:[.960,.962,.945],pared:'#dde1da',mueble:'#c3c0b6'};return {mesa,pon(){if(ya)return mesa;ya=true;
 // la luz de la ventana (q[8]) pesa más que la que devuelven las paredes, y es algo más cálida que el cielo, como en af/motor/eng.js
 for(const k of['g','m'])for(const q of L[k]){const w=q[8]?[2.20,2.10,1.93]:[.70,.70,.70];for(let i=0;i<3;i++)q[3+i]*=w[i]}
 Object.assign(ENVD,L);const s=[0,0,0];for(const q of ENVD.g)if(q[8])for(let i=0;i<3;i++)s[i]+=q[i]*q[4]*q[1];const l=Math.hypot(...s);s.forEach((v,i)=>{KEYL[i]=v/l});return mesa}}})();
