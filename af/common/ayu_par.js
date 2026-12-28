/* ================= la ayuda: lo que hace cada mando de un aparato corriente, en parejas [español, inglés] ================= */
// Para las prácticas que escriben así sus textos: Física (fis_ayu.js), Mecánica (mec_ayt.js) y FAI (fai_ayt.js). Va detrás de ayu_gen.js y delante de ellos
// El profesor, 28 dic 2026: «deberíamos todos los botones de los aparatos estar explicados y saber su función cuál es»
// AYP(clave, u, s): un texto de ayu_gen.js en parejas, {t, d}; s: [español, inglés], lo que se le añade en la práctica
const AYP=(k,u,s)=>{const q=AYG(k,u);return {t:[q.t.es,q.t.en],d:[q.d.es+(s?' '+s[0]:''),q.d.en+(s?' '+s[1]:'')]}},
 // la puerta fotoeléctrica con contador, por detrás (mec_piezas.js): dc, los 5 V; sal, la salida de impulsos; dis, la entrada de disparo
 AYPF={dc:{t:['Alimentación','Power supply'],d:['Por estos dos bornes le llegan los 5 V del adaptador de red: el rojo es el positivo, y el otro, el negativo.','These two sockets bring it the 5 V from the mains adaptor: the red one is the positive, and the other one, the negative.']},
  sal:{t:['Salida de impulsos','Pulse output'],d:['Avisa a otro aparato, un contador o un cronómetro, de cada corte del haz. En esta práctica no se usa.','It signals each cut of the beam to another instrument, a counter or a timer. It is not used in this experiment.']},
  dis:{t:['Entrada de disparo','Trigger input'],d:['Con ella, una segunda puerta puede empezar o terminar la medida. En esta práctica no se usa.','With it, a second light gate can start or stop the measurement. It is not used in this experiment.']}},
 // sus sitios: s, uno de PFS; g, el grupo de la puerta; M, dónde está en él. Entra también la clavija puesta
 ayPfz=(g,M,s)=>zCaja(-.0078,.0078,-.0078,.0078,-.0006,.0430,g,M?mul(M,pfSock(s)):pfSock(s));
