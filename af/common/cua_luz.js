/* ================= la luz y la mesa del laboratorio (prácticas de Cuántica) ================= */
// La mesa blanca de canto negro de las fotos de 2023 y, para la luz, los reflejos y lo que se ve alrededor, la misma sala que la App 2 del motor de Stirling (af/motor/env.js): paredes blancas y ventanas a la izquierda. Se ponen una sola vez, al leer SCN.mesa, antes de que el motor calcule nada; lo que traía el motor común (la fotografía de otro laboratorio) deja de usarse
const CULUZ=(()=>{const L=(()=>{
//@@FILE ../motor/env.js
return ENVD})();let ya=false;const mesa={col:'#f2f2ee',alb:[.70,.70,.68]};return {mesa,pon(){if(ya)return mesa;ya=true;
 // la luz de la ventana (q[8]) pesa más que la que devuelven las paredes, y es algo más cálida que el cielo, como en af/motor/eng.js
 for(const k of['g','m'])for(const q of L[k]){const w=q[8]?[2.20,2.10,1.93]:[.70,.70,.70];for(let i=0;i<3;i++)q[3+i]*=w[i]}
 Object.assign(ENVD,L);const s=[0,0,0];for(const q of ENVD.g)if(q[8])for(let i=0;i<3;i++)s[i]+=q[i]*q[4]*q[1];const l=Math.hypot(...s);s.forEach((v,i)=>{KEYL[i]=v/l});return mesa}}})();
