/* ================= la rueda del ratón sobre un mando giratorio lo gira ================= */
// En este bloque la rueda gira los mandos giratorios (selectores y mandos de fuentes y aparatos) que tenga debajo; sobre todo lo demás, y siempre con dos dedos en el panel táctil (el navegador lo envía con Ctrl), acerca la vista. KEYS[k].wheel(d): d = 1 o −1, una muesca. KEYS[k].gira(x): mando sin muescas; x: vueltas de rueda, que crecen si se gira seguido
{let ac=0,t0=0,s0=0,g=1;box.addEventListener('wheel',e=>{if(e.ctrlKey)return;const h=pick(e),K=h&&KEYS[h.object.userData.k];if(!K||!(K.wheel||K.gira))return;e.preventDefault();e.stopImmediatePropagation();const dy=-(e.deltaMode===1?e.deltaY*33:e.deltaY),s=Math.sign(dy),dt=e.timeStamp-t0;t0=e.timeStamp;if(!s)return;
 if(K.gira){g=dt<320&&s===s0?Math.min(7,g*1.16):1;s0=s;K.gira(cl(dy/100,-1,1)*g);return}
 if(dt>400||s!==s0)ac=0;s0=s;if(Math.abs(dy)>=50){ac=0;K.wheel(s)}else{ac+=dy;if(Math.abs(ac)>=50){ac=0;K.wheel(s)}}},{capture:true,passive:false})}
// Doble clic en una pieza que también responde a un toque (selector, mando, interruptor, tecla; des:1 en KEYS): solo acerca la vista. Se repone el estado de antes del primer toque, con cada aparato en su sitio
// Con el dedo, el navegador da por doble clic dos toques seguidos hasta a 100 px uno de otro: si son en sitios distintos (dos números de una escala), no lo es, y cada uno hace lo suyo
const D={},TOQ=[];box.addEventListener('pointerup',e=>{TOQ.push({x:e.clientX,y:e.clientY,r:e.pointerType==='touch'?22:9,S:JSON.stringify(S)});if(TOQ.length>2)TOQ.shift()},true);
box.addEventListener('dblclick',e=>{const [a,b]=TOQ;if(b&&Math.hypot(a.x-b.x,a.y-b.y)>b.r)e.stopImmediatePropagation()},true);
deshaz=()=>{S=JSON.parse(TOQ[0].S);applyState();mcSync();invalidate()};
