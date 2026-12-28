/* ================= la ayuda de las prácticas de FAI: de la lista de textos a lo que pide tfe_ayu.js ================= */
// AYA: los nombres de los aparatos, en los dos idiomas. AYX: los textos, [aparato, nombre, texto, y los dos en inglés]; el nombre y el texto pueden ser listas, y entonces i(), en o, dice cuál toca
// ayA(clave, o): un aparato entero, con su texto si lo tiene; ayP(texto, o): una parte. o: p, z, tr, si, i, v…, como en tfe_ayu.md
// Delante de tfe_ayu.js va motor/ayt.js, de Acústica y Fluidos: i() en los aparatos enteros, el primer toque que solo explica también en lo que se arrastra, y los recuadros de lectura (R)
const ayD=(a,b)=>({es:a,en:b}),ayA=(k,o={})=>{const t=AYX[k];return Object.assign(t?{n:ayD(t[1],t[3]),d:ayD(t[2],t[4])}:{n:ayD(...AYA[k])},o)},ayT=(t,te)=>Array.isArray(t)?t.map((x,i)=>ayD(x,te[i])):ayD(t,te),ayP=(k,o={})=>{const [a,t,d,te,de]=AYX[k];return Object.assign({a:a||null,t:ayT(t,te),d:ayD(d,de)},o)},
 // una pieza viva (emo_viv.js), por el nombre de su aparato y el suyo: sus trozos dentro de la malla, por uno de los vértices de cada uno
 ayVs=(a,...N)=>{const V=N.map(n=>PVIV.find(q=>q.k===a&&q.n===n));return {p:V.map(v=>v.B),tr:V.flatMap(v=>v.P.map(q=>{const A=q.me.geometry.attributes.position.array,i=3*q.a;return [A[i],A[i+1],A[i+2]]}))}},ayV=(k,a,n,o)=>ayP(k,Object.assign(ayVs(a,n),o)),
 // lo mismo, con un texto de ayu_gen.js (AYG, AYD): q, el texto; N, los nombres de sus piezas. ayQ: uno en parejas (ayu_par.js); so, su sitio
 ayVG=(q,a,...N)=>Object.assign({a},q,ayVs(a,...N)),ayQ=(a,q)=>Object.assign({a,t:ayD(...q.t),d:ayD(...q.d)},q.so&&{p:q.so.p},q.so&&q.so.z&&{z:q.so.z},q.so&&q.so.d&&{s:q.so.d}),
 // un trozo de una malla que junta muchos, por su primer vértice i
 ayI=(k,B,me,i,o)=>ayP(k,Object.assign({p:[B],tr:()=>{const A=me.geometry.attributes.position.array;return [A[3*i],A[3*i+1],A[3*i+2]]}},o)),
 // una caja en milímetros, en los ejes de en
 ayC=(x0,x1,y0,y1,z0,z1,en,m)=>zCaja(...[x0,x1,y0,y1,z0,z1].map(v=>v/1000),en,m),
 // un hilo recto, de su origen hacia abajo, en los ejes de g
 ayH=(L,g)=>zHilo([[0,0,0],[0,-L,0]],.0007,g),
 // el cronómetro, entero: caja, pantalla y pulsadores. ayCrB(L): sus tres pulsadores, que se señalan también en su rótulo (fai_cro.js)
 ayCrB=L=>['c.mar','c.cer','c.mod'].forEach((c,i)=>{L['cro_'+i]=Object.assign({a:'cro',p:'cr'+i,s:AYB(AYK('cr'+i),.0010,.0030)},AYG(c,i>1?0:1))}),
 ayCro=(O,o)=>ayA('cro',Object.assign({p:[O.B,O.d,...O.t.map(q=>q.g)]},o)),
 AYINI={es:['Pon el ratón sobre un aparato, o sobre una de sus partes, y aquí verás para qué sirve en la práctica. Todo sigue funcionando.','Toca un aparato, o una de sus partes, y aquí verás para qué sirve en la práctica. Otro toque lo usa.'],
  en:['Point at a piece of equipment, or at one of its parts, and you will see here what it is for in the experiment. Everything keeps working.','Tap a piece of equipment, or one of its parts, and you will see here what it is for in the experiment. Tap it again to use it.']};
// el aro pasa por debajo de los recuadros de lectura; y entre los botones de arriba se puede tocar lo que hay detrás (en el móvil, esa franja ocupa todo el ancho, y la parte alta de un soporte queda ahí)
{const e=document.createElement('style');e.textContent='svg.ayr{z-index:0}.ctls .ctl{pointer-events:none}.ctls .ctl>*{pointer-events:auto}';document.head.append(e)}
// Lo que se dibuja encima de todo (una flecha, una cota) no recibe el ratón, para no estorbar, y tfe_ayu.js lo pasa por alto. Aquí se le devuelve, y solo a él: su rayo es el que mira en todas las capas. Lo que se ve a través de los aparatos se señala como se ve, por delante de ellos. K: las claves de AYU.I que son así; vi: si cambian de forma, y no solo de sitio, y el aro tiene que rehacerse
const ayE=(K,vi)=>{for(const k of K){const q=AYU.I[k],R=[];for(const e of [].concat(q.p))(e.g||e).traverse(m=>{if(!m.isMesh||!m.geometry.attributes.position||m.material.colorWrite===false||R.includes(m))return;R.push(m);
   m.raycast=(r,l)=>{if(r.layers.mask!==-1)return;if(vi)m.geometry.boundingSphere=m.geometry.boundingBox=null;const n=l.length;THREE.Mesh.prototype.raycast.call(m,r,l);if(m.material.depthTest===false)for(let i=n;i<l.length;i++)l[i].distance*=.01}});
  const S=new Set(R);Object.defineProperty(q,'M',{get:()=>R,set(){}});Object.defineProperty(q,'Q',{get:()=>S,set(){}})}
 if(vi){const f=insDraw;let t=0;insDraw=(...a)=>{const r=f(...a);if(AYU.on&&K.includes(AYU.act)&&performance.now()-t>40){t=performance.now();AYU.rehaz()}return r}}};
