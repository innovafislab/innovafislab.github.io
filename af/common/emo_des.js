/* ================= el doble clic solo acerca la vista ================= */
// Los dos toques de un doble clic se deshacen (KEYS[k].des, core.js). Aquí, además, cada pieza vuelve a su sitio con applyState y se recorre el tiempo que ha pasado; lo que ya estuviera a medio camino antes de tocar llega a su destino. Va después de c.js, porque necesita KEYS, S y D
for(const k in KEYS)if(KEYS[k].tap&&KEYS[k].dbl)KEYS[k].des=1;
deshaz=d=>{const a=JSON.parse(d.S),b=JSON.parse(d.D);for(const k in b)if(b[k]&&typeof b[k]==='object')delete b[k];Object.assign(S,a);Object.assign(D,b);applyState();Object.assign(S,a);Object.assign(D,b);for(let r=RELOJ-d.r;r>1e-6;r-=.02)paso(Math.min(.02,r));mcSync();invalidate()};
