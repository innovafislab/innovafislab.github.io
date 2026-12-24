/* ================= el doble clic solo acerca la vista ================= */
// Los dos toques de un doble clic se deshacen (KEYS[k].des, core.js). Aquí, además, cada pieza vuelve a su sitio con applyState y se recorre el tiempo que ha pasado; lo que ya estuviera a medio camino antes de tocar llega a su destino. Va después de c.js, porque necesita KEYS, S y D
for(const k in KEYS)if(KEYS[k].tap&&KEYS[k].dbl)KEYS[k].des=1;
deshaz=d=>{vivDes(d);const a=JSON.parse(d.S),b=JSON.parse(d.D);for(const k in b)if(b[k]&&typeof b[k]==='object')delete b[k];Object.assign(S,a);Object.assign(D,b);applyState();Object.assign(S,a);Object.assign(D,b);for(let r=RELOJ-d.r;r>1e-6;r-=.02)paso(Math.min(.02,r));mcSync();invalidate()};
// Un recuadro en grande cuenta como algo abierto encima: «atrás» (la flecha de la cabecera o el botón del teléfono) lo reduce antes de salir de la práctica. La página mira si hay un .calov.on y pulsa su .x
{const c=document.createElement('div'),x=document.createElement('button'),g=()=>box.querySelector('figure.gra .rz');c.className='calov';c.style.cssText='display:none!important';x.className='x';x.tabIndex=-1;c.append(x);document.body.append(c);
 x.onclick=()=>{const r=g(),p=r&&PINS.find(p=>p.el.contains(r));if(p){agranda(r,p);mcSync()}};
 new MutationObserver(()=>{const on=!!g();if(c.classList.contains('on')!==on)c.classList.toggle('on',on)}).observe(box,{attributes:true,attributeFilter:['class'],subtree:true})}
/* ================= la luz, al empezar y al acabar un movimiento ================= */
// Lo que se mueve lleva una luz calculada con menos direcciones, y en la mesa la sombra de un cable sale a cuentas. Por eso, cuando todo lleva un momento quieto, lo que se ha movido vuelve a la luz fija, sin parar la imagen. Y cuando una pieza grande echa a andar no se dibuja hasta que su sombra se ha quitado de donde estaba (unos 150 ms en el portátil): si no, se queda atrás un momento
// FIJ: lo que tiene luz fija mientras está quieto: lo que no es de los que se mueven (mueven), los cables y lo que la práctica lleva de un sitio a otro (FIJA). Lo de FIJA echa a andar junto, para esperar una sola vez. Los mandos y las agujas siguen como están
const FIJ=[],LLE=[];{const G=typeof FIJA==='function'?FIJA():[];for(const b of BODIES){let l=false;for(let o=b.g;o&&!l;o=o.parent)l=G.includes(o);if(l)LLE.push(b);if(l||b.haz||!b.mov){b.mov=false;FIJ.push(b)}}}
let fT=0,tU=-1e9;box.addEventListener('wheel',()=>{tU=performance.now()},{passive:true});
function afija(){fT=0;const L=FIJ.filter(b=>b.mov),t=performance.now();if(!L.length)return;if(document.hidden||mode||fly||BAKE.busy||BAKE.want||t-tU<350||L.some(b=>t-(b.tm||0)<350)){fT=setTimeout(afija,160);return}for(const b of L){b.mov=false;b.w=null}BAKE.request();BAKE.nuevo=false}
{const f=BAKE.step,ra=b=>b.ra??(b.ra=Math.max(0,...b.casters.map(q=>{const g=q.geometry;if(!g.boundingSphere)g.computeBoundingSphere();return g.boundingSphere.radius})));
 // q: ya se sabía que se movía (lo descubre el motor al dibujar)
 BAKE.step=now=>{let n=false,g=false;for(const b of FIJ)if(!b.mov)b.q=false;else if(!b.q){b.q=n=true;if(!b.haz&&b.vis&&ra(b)>.025)g=true}if(g&&BAKE.done){for(const b of LLE)b.mov=b.q=true;BAKE.want=BAKE.nuevo=true;invalidate()}if(n&&!fT)fT=setTimeout(afija,200);return f(now)}}
