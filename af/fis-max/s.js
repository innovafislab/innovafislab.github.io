/* ================= los sonidos de la práctica ================= */
// Solo lo que se oye. Al llegar abajo, los hilos se tensan de golpe, con tres veces el peso de la rueda durante media vuelta del eje, y dan un tirón del soporte: un golpe sordo y muy suave, más flojo en cada bajada (el profesor, 28 dic 2026, 16:09: «es más sutil también»). Mientras baja y sube, casi nada: el aire que mueve la rueda, que apenas se nota cerca de abajo. Las manos y la puerta no hacen ruido
//@@FILE mue.js
// VM: la velocidad con la que llega abajo desde arriba del todo. nT: la bajada cuyo tirón ya está pedido; se pide un poco antes, para que suene justo cuando se acaba el hilo
const pRu=()=>W.getWorldPosition(V3()),VM=Math.sqrt(2*ACE*LMAX),sAr=SON.soplo(pRu,{f:250,q:.4,s:.12});let nT=-1;
function sonar(){const on=D.f===1&&!S.pa,k=S.l?LENTO:1,u=on?Math.min(1,Math.abs(D.ta>=0?D.tv:D.v)/VM):0;sAr.set(.010*u*u*(S.l?.5:1));if(D.f!==1)nT=-1;
 if(on&&D.ta<0&&D.v>0&&nT!==D.nb){const v=Math.sqrt(D.v*D.v+2*ACE*Math.max(0,LMAX-D.d)),t=(v-D.v)/ACE/k;if(t<.09){nT=D.nb;const q=Math.min(1,v/VM);SON.golpe('tiron',{v:.13*q*q*(S.l?.6:1),r:S.l?.85:.94,az:.03,fc:420,t:Math.max(0,t-.012),pos:pRu()})}}}
