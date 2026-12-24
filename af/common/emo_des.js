/* ================= el doble clic solo acerca la vista ================= */
// Los dos toques de un doble clic se deshacen (KEYS[k].des, core.js). Aquí, además, cada pieza vuelve a su sitio con applyState y se recorre el tiempo que ha pasado; lo que ya estuviera a medio camino antes de tocar llega a su destino. Va después de c.js, porque necesita KEYS, S y D
for(const k in KEYS)if(KEYS[k].tap&&KEYS[k].dbl)KEYS[k].des=1;
deshaz=d=>{const a=JSON.parse(d.S),b=JSON.parse(d.D);for(const k in b)if(b[k]&&typeof b[k]==='object')delete b[k];Object.assign(S,a);Object.assign(D,b);applyState();Object.assign(S,a);Object.assign(D,b);for(let r=RELOJ-d.r;r>1e-6;r-=.02)paso(Math.min(.02,r));mcSync();invalidate()};
// Un recuadro en grande cuenta como algo abierto encima: «atrás» (la flecha de la cabecera o el botón del teléfono) lo reduce antes de salir de la práctica. La página mira si hay un .calov.on y pulsa su .x
{const c=document.createElement('div'),x=document.createElement('button'),g=()=>box.querySelector('figure.gra .rz');c.className='calov';c.style.cssText='display:none!important';x.className='x';x.tabIndex=-1;c.append(x);document.body.append(c);
 x.onclick=()=>{const r=g(),p=r&&PINS.find(p=>p.el.contains(r));if(p){agranda(r,p);mcSync()}};
 new MutationObserver(()=>{const on=!!g();if(c.classList.contains('on')!==on)c.classList.toggle('on',on)}).observe(box,{attributes:true,attributeFilter:['class'],subtree:true})}
