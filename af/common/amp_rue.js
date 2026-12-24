/* ================= la vista y los toques ================= */
// La rueda del ratón acerca o aleja siempre, también sobre un mando (lo hace el motor): los mandos se mueven arrastrándolos, tocando su escala o con el deslizador
// La vista se puede bajar hasta ponerla a ras de la mesa y mirar hacia arriba, para entrar en una bobina o ver un aparato por debajo: el motor la paraba en la horizontal. La cámara nunca baja de la mesa
const ALZ=.012;gira=(da,de)=>{const o=PVT.clone().sub(TG),k=camB().map(e=>e.dot(o)),pon=e=>{el=e;const n=camB();TG.copy(PVT);n.forEach((q,i)=>TG.addScaledVector(q,-k[i]));return TG.y+dist*Math.sin(el)};az+=da;const e0=el,e1=cl(el+de,-1.2,1.45);
 if(pon(e1)<ALZ&&e1<e0){let a=e1,b=e0;if(pon(b)>=ALZ)for(let i=0;i<14;i++){const m=(a+b)/2;pon(m)<ALZ?a=m:b=m}pon(b)}invalidate(true)};
// Al acercarse mirando hacia arriba tampoco se mete debajo de la mesa
{const f=camSet;camSet=()=>{const y=TG.y+dist*Math.sin(el);if(y<ALZ*.8)TG.y+=ALZ*.8-y;f()}}
// Doble clic en una pieza que también responde a un toque (selector, mando, interruptor, tecla; des:1 en KEYS): solo acerca la vista. Se repone el estado de antes del primer toque, con cada aparato en su sitio
// Con el dedo, el navegador da por doble clic dos toques seguidos hasta a 100 px uno de otro: si son en sitios distintos (dos números de una escala), no lo es, y cada uno hace lo suyo
const D={},TOQ=[];box.addEventListener('pointerup',e=>{TOQ.push({x:e.clientX,y:e.clientY,r:e.pointerType==='touch'?22:9,S:JSON.stringify(S)});if(TOQ.length>2)TOQ.shift()},true);
box.addEventListener('dblclick',e=>{const [a,b]=TOQ;if(b&&Math.hypot(a.x-b.x,a.y-b.y)>b.r)e.stopImmediatePropagation()},true);
deshaz=()=>{S=JSON.parse(TOQ[0].S);applyState();mcSync();invalidate()};
// Todo lo que en un aparato de verdad se puede tocar, aquí también: los botones de botonG (disyuntores, teclas) ceden y suenan aunque en la práctica no cambien nada. q.fn: lo que hacen, si hacen algo; q.son: cómo suenan (1, un botón; más, más seco)
const vivosK=(...L)=>{for(const O of L)(O.bot||[]).forEach((q,i)=>{const k=O.k+'b'+i;tag(q.B,k);q.e.userData.k=k;KEYS[k]={tap(){pulsa(q.g,q.d);if(q.son!==0)SON.boton(hacia(q.g.matrixWorld,0,0,0),q.son||.6);if(q.fn)q.fn()},dbl:()=>O.vista(),des:1}})};
