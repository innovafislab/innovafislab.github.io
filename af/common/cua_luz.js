/* ================= la luz y la mesa del laboratorio (prácticas de Cuántica) ================= */
// La mesa blanca de canto negro de las fotos de 2023, de un blanco roto y cálido (el profesor, 25 dic: «un blanco más agradable, tirando a arena, sin ser arena»; antes, en la pantalla, 236 de 255, y ahora, unos 227, 222, 210 en la mesa y 224, 218, 205 en la pared, como en Termodinámica: tfe_tono.js) y, para la luz, los reflejos y lo que se ve alrededor, la misma sala que la App 2 del motor de Stirling (af/motor/env.js): paredes blancas y ventanas a la izquierda. Se ponen una sola vez, al leer SCN.mesa, antes de que el motor calcule nada; lo que traía el motor común (la fotografía de otro laboratorio) deja de usarse
const CULUZ=(()=>{const L=(()=>{
//@@FILE ../motor/env.js
return ENVD})();let ya=false;// col: el color del tablero; alb: la luz que devuelve a los aparatos; som: lo claro que se cuenta el tablero al pintar encima la sombra de lo que se mueve; osc y oscP: cuánto se oscurecen, con la luz apagada, la mesa y la pared, para que queden igual que con el blanco de antes; bri y briP: lo mismo, para la luz que les llega de un tubo o de una lámpara del montaje; fon: tono del resto de la sala; pared y mueble: color de los paneles y del frente de la mesa
 const mesa={col:'#d2c5b6',alb:[.69,.675,.645],som:[0.509,0.441,0.370],osc:0.932,oscP:0.669,bri:1.55,briP:1.76,fon:[.975,.955,.925],pared:'#b5a796',mueble:'#b5a896'};
 // el azul de laboratorio de otras prácticas (af/motor/eng.js), con el mismo canto negro: pon('azul') en scn.js. En la pantalla, unos 134, 172, 201
 const AZUL={col:'#6f89a6',alb:[.172,.278,.398],som:[0.126,0.198,0.301],osc:2.212,bri:3.69},
  // madera clara, de veta fina y satinada (el dibujo, en CUMAD, cua_motor.js): pon('madera')
  MADERA={mad:1,col:'#cca989',alb:[.560,.460,.350],som:[0.477,0.313,0.198],osc:1.235,bri:[1.25,1.62,1.9]};return {mesa,pon(v){if(ya)return mesa;ya=true;if(v)Object.assign(mesa,{azul:AZUL,madera:MADERA}[v]);
 // la luz de la ventana (q[8]) pesa más que la que devuelven las paredes, y es algo más cálida que el cielo, como en af/motor/eng.js
 for(const k of['g','m'])for(const q of L[k]){const w=q[8]?[2.20,2.10,1.93]:[.70,.70,.70];for(let i=0;i<3;i++)q[3+i]*=w[i]}
 Object.assign(ENVD,L);const s=[0,0,0];for(const q of ENVD.g)if(q[8])for(let i=0;i<3;i++)s[i]+=q[i]*q[4]*q[1];const l=Math.hypot(...s);s.forEach((v,i)=>{KEYL[i]=v/l});return mesa}}})();
