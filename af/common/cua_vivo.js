/* ================= el montaje, vivo: un golpe en la mesa ================= */
// Un toque en el tablero lo hace temblar: cada cosa que cuelga o está en voladizo lo nota con su propia frecuencia. GOL.y(f, z, a): desplazamiento (m) o giro (rad) de algo que oscila a f hercios, con amortiguamiento z y amplitud a
const GOL={t:9,k:0,y(f,z,a,p=0){return this.t>4?0:a*this.k*Math.exp(-z*this.t)*Math.sin(2*Math.PI*f*this.t+p)},
 da(k=1){this.t=0;this.k=k;for(const f of this.L)f(k);invalidate()},L:[],dy:0,
 paso(dt){if(this.t>4)return false;this.t+=dt;const y=this.y(13,16,.0011);TG.y+=y-this.dy;this.dy=y;if(this.t>4){TG.y-=this.dy;this.dy=0}return true}};
{let q=null;box.addEventListener('pointerdown',e=>{q=PTR.size>1||e.button?null:[e.clientX,e.clientY,e.timeStamp]});
 box.addEventListener('pointerup',e=>{if(!q||Math.hypot(e.clientX-q[0],e.clientY-q[1])>4||e.timeStamp-q[2]>350||WIN)return;q=null;if(pick(e))return;const r=ray.ray;if(r.direction.y>-1e-3)return;const t=-r.origin.y/r.direction.y,x=r.origin.x+r.direction.x*t,z=r.origin.z+r.direction.z*t;if(x>TBL.x0&&x<TBL.x1&&z>TBL.z0&&z<TBL.z1)GOL.da()})}
/* ================= de cerca, en una ventana estrecha ================= */
// En el móvil de pie, la vista de cerca de un aparato ancho lo dejaría cortado por los lados: se aleja lo justo para que quepa entero
zoomTo=(f=>function(key,tg,d,a,e){const as=box.clientWidth/Math.max(1,box.clientHeight),F=1.25/as,g=KEYS[key]&&KEYS[key].dbl;
 if(F>1&&g&&!(KEYS[key].tal&&KEYS[key].tal())){const A=a??az,E=e??el,ce=Math.cos(E),n=V3(Math.sin(A)*ce,Math.sin(E),Math.cos(A)*ce),r=V3(Math.cos(A),0,-Math.sin(A)),t=Math.tan(CAM.fov*Math.PI/360)*as*.92,c=V3(),ve=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};let D=d;
  // sus piezas; si no tiene (la imagen del monitor), la zona que recoge los toques
  const L=PICK.filter(m=>{const k=m.userData.k;return k&&KEYS[k]&&KEYS[k].dbl===g&&ve(m)}),R=L.filter(m=>!m.userData.pick);for(const m of R.length?R:L){if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();const b=m.geometry.boundingBox;for(let i=0;i<8;i++){c.set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).applyMatrix4(m.matrixWorld).sub(tg);D=Math.max(D,Math.abs(c.dot(r))/t+c.dot(n))}}
  d=Math.min(d*F,D)}
 // otra pieza del mismo aparato (un mando suyo) o su botón del panel: llevarían a la vista en la que ya se está, así que es el segundo doble clic y se vuelve a la de antes
 if(zb&&key!==zb.key&&zb.tg.distanceTo(tg)<.01&&Math.abs(zb.d-d)<.15*d)key=zb.key;return f(key,tg,d,a,e)})(zoomTo);
/* ================= acercarse a lo que se señala ================= */
// La rueda y los dos dedos acercan la vista al plano que pasa por TG: si la pieza señalada está más lejos, la cámara se paraba antes de llegar, y si está más cerca, la atravesaba. Al empezar a acercarse, ese plano se lleva a la pieza; la cámara no se mueve, así que no se nota
foco=(f=>(x,y)=>{FOC=null;f(x,y);if(!FOC)return;camSet();const n=V3().copy(TG).sub(CAM.position).normalize(),d=FOC.clone().sub(CAM.position).dot(n),t=CAM.position.clone().addScaledVector(n,d);if(d<.051||d>7||Math.abs(t.x)>1.39||t.y<-.24||t.y>1.19||t.z<-1.29||t.z>.89)return;TG.copy(t);dist=d})(foco);
/* ================= tocar: solo lo que se ve ================= */
// Lo primero que toca el rayo: ni piezas guardadas (visible=false, ellas o su grupo) ni lo que queda detrás del tablero (misma idea que toca, en af/motor/core.js)
pick=function(e){if(window.__draw===false)SC.updateMatrixWorld();setRay(e);const p=ray.ray.origin,d=ray.ray.direction;for(const h of ray.intersectObjects(PICK,false)){let o=h.object;while(o&&o.visible)o=o.parent;if(o)continue;if(h.point.y<-.003&&p.y>0){const t=-p.y/d.y,x=p.x+d.x*t,z=p.z+d.z*t;if(x>TBL.x0&&x<TBL.x1&&z>TBL.z0&&z<TBL.z1)return null}return h}return null};
/* ================= un toque y dos ================= */
// En una pieza que además se ve de cerca con doble clic, lo que hace un toque (abrir una ventana, llevar el mando al número que se toca) espera un momento, por si es el primero de los dos: unToque(f). Un doble clic solo acerca la vista; si el segundo toque llega tarde, lo que cambió el primero se deshace. Con el dedo, el navegador da por doble clic dos toques seguidos en sitios distintos: si lo son, cada uno hace lo suyo
const TOQ={t:0,f:null,c:null,L:[],n:0,k:0,ya(){clearTimeout(TOQ.t);TOQ.t=0;const a=JSON.parse(JSON.stringify(S)),c={},w=WIN;TOQ.f();for(const k in a)if(JSON.stringify(a[k])!==JSON.stringify(S[k]))c[k]=a[k];TOQ.c={c,w:!w&&WIN,k:TOQ.k}}}; // n: toques que van; k: el que está esperando; c: lo que cambió el último
function unToque(f){clearTimeout(TOQ.t);TOQ.f=f;TOQ.k=TOQ.n;TOQ.t=setTimeout(TOQ.ya,280)}
// si entretanto se toca otra cosa o se gira la rueda, no se espera más
addEventListener('pointerdown',e=>{const u=TOQ.L[TOQ.L.length-1];if(TOQ.t&&!(u&&Math.hypot(e.clientX-u[0],e.clientY-u[1])<=u[2]))TOQ.ya()},true);addEventListener('wheel',()=>{if(TOQ.t)TOQ.ya()},{capture:true,passive:true});
box.addEventListener('pointerup',e=>{TOQ.n++;TOQ.L.push([e.clientX,e.clientY,e.pointerType==='touch'?22:9]);if(TOQ.L.length>2)TOQ.L.shift()},true);
box.addEventListener('dblclick',e=>{const [a,b]=TOQ.L,q=TOQ.c;TOQ.L=[];if(b&&Math.hypot(a[0]-b[0],a[1]-b[1])>b[2]){e.stopImmediatePropagation();return}clearTimeout(TOQ.t);TOQ.t=0;TOQ.c=null;if(!q||q.k<TOQ.n-1)return;if(q.w&&WIN===q.w)WIN.hide();if(Object.keys(q.c).length){Object.assign(S,q.c);sig()}},true);
/* ================= lo que se cambia se pone en marcha ================= */
// El bucle da dt=0 en el primer fotograma después de estar todo quieto, y lo que solo avanza con dt>0 (la luz del laboratorio, el imán, el cambio de tubo) no arrancaba nunca. Cada cambio pasa por mcSync: pide que haya al menos un paso de verdad
let PASOP=false;mcSync=(f=>()=>{PASOP=true;f()})(mcSync);
paso=(f=>(dt,now)=>{const r=f(dt,now);if(dt>0){PASOP=false;return r}return r||PASOP})(paso);
