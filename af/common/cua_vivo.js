/* ================= el montaje, vivo: un golpe en la mesa ================= */
// Un toque en el tablero lo hace temblar: cada cosa que cuelga o está en voladizo lo nota con su propia frecuencia. GOL.y(f, z, a): desplazamiento (m) o giro (rad) de algo que oscila a f hercios, con amortiguamiento z y amplitud a
const GOL={t:9,k:0,y(f,z,a,p=0){return this.t>4?0:a*this.k*Math.exp(-z*this.t)*Math.sin(2*Math.PI*f*this.t+p)},
 da(k=1){this.t=0;this.k=k;for(const f of this.L)f(k);invalidate()},L:[],dy:0,
 paso(dt){if(this.t>4)return false;this.t+=dt;const y=this.y(13,16,.0011);TG.y+=y-this.dy;this.dy=y;if(this.t>4){TG.y-=this.dy;this.dy=0}return true}};
{let q=null;box.addEventListener('pointerdown',e=>{q=PTR.size>1||e.button?null:[e.clientX,e.clientY,e.timeStamp]});
 box.addEventListener('pointerup',e=>{if(!q||Math.hypot(e.clientX-q[0],e.clientY-q[1])>4||e.timeStamp-q[2]>350||WIN)return;q=null;if(pick(e))return;const r=ray.ray;if(r.direction.y>-1e-3)return;const t=-r.origin.y/r.direction.y,x=r.origin.x+r.direction.x*t,z=r.origin.z+r.direction.z*t;if(x>TBL.x0&&x<TBL.x1&&z>TBL.z0&&z<TBL.z1)GOL.da()})}
/* ================= de cerca, entero y sin nada delante ================= */
// La vista de cerca de un aparato (doble clic) lo deja entero en lo que queda libre entre los recuadros, el panel y los botones: en una ventana estrecha se aleja lo justo para que quepa a lo ancho, y si algo lo taparía, la imagen se corre y, si hace falta, se aleja un poco más. Las vistas que solo enseñan un detalle, más cerca que todo eso, se quedan como están
// Q: las esquinas de sus piezas; tg, d: adónde se mira y desde qué distancia; n, r, u: hacia la cámara, a la derecha y arriba; T: tangente de medio ángulo de visión; W, H: la ventana. Devuelve [tg, d]
function despeja(Q,tg,d,n,r,u,T,W,H){const c=V3(),as=W/H,cor=(a,b)=>a.x0<b.x1&&a.x1>b.x0&&a.y0<b.y1&&a.y1>b.y0,
 rec=(t,D)=>{const o={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9};for(const q of Q){c.copy(q).sub(t);const z=D-c.dot(n);if(z<.03)return null;const x=W/2*(1+c.dot(r)/(z*T*as)),y=H/2*(1-c.dot(u)/(z*T));o.x0=Math.min(o.x0,x);o.x1=Math.max(o.x1,x);o.y0=Math.min(o.y0,y);o.y1=Math.max(o.y1,y)}return o},R=Q.length?rec(tg,d):null;
 if(!R||R.x1-R.x0>1.06*W||R.y1-R.y0>1.06*H)return [tg,d];
 // lo que estorba: los recuadros que se quedan (los que repiten lo que ya se lee en el aparato se retiran solos), el panel y las dos tandas de botones
 const b=box.getBoundingClientRect(),O=[],pos=tg.clone().addScaledVector(n,d),m=8;for(const q of[...document.querySelectorAll('.pin figure,.ctls .ctl'),mcBox]){const g=q.getBoundingClientRect();if(!q.offsetParent||!g.width||typeof LECT!=='undefined'&&LECT.some(s=>s.g===q&&seLee(s,pos,n,r,u,T)))continue;const o={x0:g.left-b.left-m,x1:g.right-b.left+m,y0:g.top-b.top-m,y1:g.bottom-b.top+m};if(o.x1>m&&o.x0<W-m&&o.y1>m&&o.y0<H-m)O.push(o)}
 // si no se sale y apenas se tapa, se queda donde está
 const ta=O.reduce((a,o)=>a+(cor(R,o)?(Math.min(R.x1,o.x1-m)-Math.max(R.x0,o.x0+m))*(Math.min(R.y1,o.y1-m)-Math.max(R.y0,o.y0+m)):0),0)/((R.x1-R.x0)*(R.y1-R.y0));if(ta<.02&&Math.max(-R.x0,R.x1-W,-R.y0,R.y1-H)<.02*H)return [tg,d];
 let F=[{x0:m,x1:W-m,y0:m,y1:H-m}];for(const o of O)F=F.flatMap(f=>cor(f,o)?[{...f,x1:o.x0},{...f,x0:o.x1},{...f,y1:o.y0},{...f,y0:o.y1}].filter(f=>f.x1-f.x0>90&&f.y1-f.y0>70):[f]);
 const va=(f,R)=>{const k=(a,b,A,B)=>b-a>B-A?(A+B-a-b)/2:a<A?A-a:b>B?B-b:0;return [k(R.x0,R.x1,f.x0,f.x1),k(R.y0,R.y1,f.y0,f.y1)]},es=(f,R)=>Math.min(1,(f.x1-f.x0)/(R.x1-R.x0),(f.y1-f.y0)/(R.y1-R.y0));
 let B=null,bs=0;for(const f of F){const [x,y]=va(f,R),s=es(f,R)-.25*Math.hypot(x/W,y/H);if(!B||s>bs){B=f;bs=s}}if(!B||es(B,R)<.5)return [tg,d];
 const t=tg.clone();let D=d;for(let i=0;i<6;i++){let q=rec(t,D);if(!q)return [tg,d];const s=es(B,q);if(s<.998){D/=s;q=rec(t,D)}const [x,y]=va(B,q);t.addScaledVector(r,-x*2*T*as*D/W).addScaledVector(u,y*2*T*D/H)}return [t,D]}
zoomTo=(f=>function(key,tg,d,a,e){const K=KEYS[key],g=K&&K.dbl;
 if(g&&!(K.tal&&K.tal())){const W=box.clientWidth,H=Math.max(1,box.clientHeight),as=W/H,F=1.25/as,A=a??az,E=e??el,ce=Math.cos(E),n=V3(Math.sin(A)*ce,Math.sin(E),Math.cos(A)*ce),r=V3(Math.cos(A),0,-Math.sin(A)),u=n.clone().cross(r),T=Math.tan(CAM.fov*Math.PI/360),c=V3(),Q=[],ve=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
  // sus piezas; si no tiene (la imagen del monitor), la zona que recoge los toques
  const L=PICK.filter(m=>{const k=m.userData.k;return k&&KEYS[k]&&KEYS[k].dbl===g&&ve(m)}),R=L.filter(m=>!m.userData.pick);for(const m of R.length?R:L){if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();const b=m.geometry.boundingBox;for(let i=0;i<8;i++)Q.push(V3(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).applyMatrix4(m.matrixWorld))}
  if(F>1){let D=d;for(const q of Q){c.copy(q).sub(tg);D=Math.max(D,Math.abs(c.dot(r))/(T*as*.92)+c.dot(n))}d=Math.min(d*F,D)}
  [tg,d]=despeja(Q,tg,d,n,r,u,T,W,H)}
 // otra pieza del mismo aparato (un mando suyo) o su botón del panel: llevarían a la vista en la que ya se está, así que es el segundo doble clic y se vuelve a la de antes
 if(zb&&key!==zb.key&&zb.tg.distanceTo(tg)<.01&&Math.abs(zb.d-d)<.15*d)key=zb.key;return f(key,tg,d,a,e)})(zoomTo);
/* ================= acercarse a lo que se señala ================= */
// La rueda y los dos dedos acercan la vista al plano que pasa por TG: si la pieza señalada está más lejos, la cámara se paraba antes de llegar, y si está más cerca, la atravesaba. Al empezar a acercarse, ese plano se lleva a la pieza; la cámara no se mueve, así que no se nota
foco=(f=>(x,y)=>{FOC=null;f(x,y);if(!FOC)return;camSet();const n=V3().copy(TG).sub(CAM.position).normalize(),d=FOC.clone().sub(CAM.position).dot(n),t=CAM.position.clone().addScaledVector(n,d);if(d<.051||d>7||Math.abs(t.x)>1.39||t.y<-.24||t.y>1.19||t.z<-1.29||t.z>.89)return;TG.copy(t);dist=d})(foco);
/* ================= alejarse, hasta un límite ================= */
// Al alejar, la cámara no pasa de LEJ veces la distancia de la vista inicial, y desde ahí la vista vuelve poco a poco a centrarse en el montaje: no se queda como una maqueta en medio de la sala (lo mismo que zoomA, en af/motor/core.js). VTG: el centro de la vista inicial; ALE: [distancia a la que se queda, cuánto se ha alejado]
const LEJ=1.4,VTG=V3();let ALE=null;
camReset=(f=>()=>{ALE=null;f();VTG.copy(TG)})(camReset);
camSet=(g=>()=>{if(ALE){const [d,f]=ALE;ALE=null;dist=d;if(f>1){g();TG.lerp(VTG,1-Math.pow(f,-1.6*sst(.8,1.3,CAM.position.distanceTo(VTG)/D0)))}}g()})(camSet);
zAt=(g=>(x,y,f)=>{if(!(f>1)||!D0||fly){g(x,y,f);return}camSet();CAM.updateMatrixWorld();const r=box.getBoundingClientRect();ndc.set((x-r.left)/r.width*2-1,-(y-r.top)/r.height*2+1);ray.setFromCamera(ndc,CAM);
 const o=ray.ray.origin,d=ray.ray.direction,t=dist/Math.max(.2,d.dot(CAM.getWorldDirection(V3()))),B=o.clone().addScaledVector(d,t).sub(VTG),b=-t*d.dot(B),q=b*b-t*t*(B.lengthSq()-LEJ*LEJ*D0*D0),n=Math.max(dist,Math.min(dist*f,q>0?dist*(Math.sqrt(q)-b)/(t*t):dist)),k=f;f=n/dist;g(x,y,f);ALE=[n,k]})(zAt);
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
box.addEventListener('dblclick',e=>{if(DCL.some(d=>!d[0])){TOQ.L=[];TOQ.c=null;return}const [a,b]=TOQ.L,q=TOQ.c;TOQ.L=[];if(b&&Math.hypot(a[0]-b[0],a[1]-b[1])>b[2]){e.stopImmediatePropagation();return}clearTimeout(TOQ.t);TOQ.t=0;TOQ.c=null;if(!q||q.k<TOQ.n-1)return;if(q.w&&WIN===q.w)WIN.hide();if(Object.keys(q.c).length){Object.assign(S,q.c);sig()}},true);
/* ================= lo que se cambia se pone en marcha ================= */
// El bucle da dt=0 en el primer fotograma después de estar todo quieto, y lo que solo avanza con dt>0 (la luz del laboratorio, el imán, el cambio de tubo) no arrancaba nunca. Cada cambio pasa por mcSync: pide que haya al menos un paso de verdad
let PASOP=false;mcSync=(f=>()=>{PASOP=true;f()})(mcSync);
paso=(f=>(dt,now)=>{const r=f(dt,now);if(dt>0){PASOP=false;return r}return r||PASOP})(paso);
