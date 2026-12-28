/* ================= la ayuda, con las piezas por su nombre ================= */
// Une los textos (AYA y AYX: mec_ayt.js y el ayu.js de cada práctica) con las piezas (mec_ayz.js) y se los da a ayuda() (tfe_ayu.js), que pone el botón, el aro y el recuadro. ayMonta(Z, o): Z[n], lo que no sale solo del nombre de la parte n:
//  m: nombres de sus piezas; si no se dice, el suyo y, si es el aparato entero, también los de sus partes, menos los de no. x: la clave de su texto, si no es n (dos mordazas con la misma explicación)
//  p: sus piezas dichas directamente (una clave de KEYS, un cuerpo); con ellas, d: dónde se señala, si es más que la pieza. z: solo lo que cae en esa zona; sol: lo que no tiene cuerpo, su zona; si, n: todo como en tfe_ayu.md. s: función que cambia de valor cuando la pieza cambia de forma (un cable que se estira): entonces se vuelve a sacar su contorno
//  o.si: condición para todo; o.hl: qué se explica al mover algo del panel, si no es la pieza que resalta; o.R: {principio del rótulo: clave}, lo que se explica al señalar un recuadro de lectura (con ayt.js delante de tfe_ayu.js en mods)
// el aro pasa por debajo de los recuadros de lectura; y entre los botones de arriba se puede tocar lo que hay detrás
{const e=document.createElement('style');e.textContent='svg.ayr{z-index:0}.ctls .ctl{pointer-events:none}.ctls .ctl>*{pointer-events:auto}';document.head.append(e)}
// en el panel: ayVe(id), lo que se explica al pulsar un botón, y ayHl(id), al mover un deslizador, solo con la ayuda encendida (sin ella no se resalta nada)
const ayVe=id=>{if(id&&AYU&&AYU.on)AYU.va(id)},ayHl=id=>AYU&&AYU.on?id:null;
function ayMonta(Z,o={}){const AP={},L={},VI={},N=AYZ.nombres(),mk=t=>Array.isArray(t)?t.map(mk):t.replace(/_([^_|]+)(?:\|([^_]+))?_/g,(m,a,n)=>'<i>'+a+(n?'<sub>'+n+'</sub>':'')+'</i>').replace(/\|(\w+)\|/g,'<sub>$1</sub>').replace(/ ([=+−]) /g,'\u00a0$1\u00a0'),b=q=>({es:mk(q[0]),en:mk(q[1])}),pide=f=>o.si?f?()=>o.si()&&f():o.si:f;for(const a in AYA)AP[a]={n:b(AYA[a])};
 for(const id of new Set([...Object.keys(AYX),...Object.keys(Z)])){const z0=Z[id]||{},q=AYX[z0.x||id],z=q.so?Object.assign({},q.so,z0):z0,en=id===q.a,M=z.m||[id],e={a:AYA[q.a]&&q.t[0]!==AYA[q.a][0]?q.a:undefined,t:b(q.t),d:b(q.d),si:pide(z.si)}; // si el aparato y la parte se llaman igual, el nombre no se repite
  if(q.v)e.v=()=>{const v=q.v();return Array.isArray(v)?LNG.t(...v):v};if(q.i)e.i=q.i;if(z.n)e.n=z.n;if(z.s)VI[id]=z.s;
  if(z.sol){e.sol=true;e.z=z.sol;e.p=SC}else if(z.p){e.p=z.p;if(z.z)e.z=z.z;if(z.d)e.s=z.d}else{const T=N.filter(n=>M.some(m=>n===m||!z.m&&n.startsWith(m+'.')&&(en||!AYX[n]))&&!(z.no||[]).includes(n));if(!T.length)console.warn('ayuda: '+id+' no tiene piezas');e.p={get g(){return {traverse:f=>{for(const n of T)AYZ.mallas(n).forEach(f)}}}};if(z.z)e.z=z.z}
  if(en)Object.assign(AP[id],e,{n:AP[id].n});else L[id]=e}
 const A=ayuda({AP,L,R:o.R,ini:{es:['Pon el ratón sobre un aparato, o sobre una de sus piezas, y aquí verás para qué sirve en la práctica. Todo sigue funcionando.','Toca un aparato, o una de sus piezas, y aquí verás para qué sirve en la práctica. Otro toque lo usa.'],en:['Point at any piece of equipment, or at one of its parts, and you will see here what it is for in the experiment. Everything keeps working.','Tap any piece of equipment, or one of its parts, and you will see here what it is for in the experiment. Tap it again to use it.']}});for(const id in AYX)if(AYX[id].i&&A.I[id])A.I[id].i=AYX[id].i; // también en los aparatos enteros
 {const f=HL.show;HL.show=k=>f(A.on&&o.hl&&o.hl[k]||k)}
 let t0=0,s0='';{const f=insDraw;insDraw=(...a)=>{const g=A.on&&VI[A.act];if(g){const s=A.act+g(),t=performance.now();if(s!==s0&&t-t0>40){t0=t;s0=s;A.rehaz()}}return f(...a)}}
 return A}
// lo que se dibuja por delante de todo se señala aunque haya algo delante: su zona se acerca a la cámara, que la ve igual. en: el grupo; f(): lo que va detrás de su matriz
const ayCerca=(en,f)=>{const I=new THREE.Matrix4(),F=new THREE.Matrix4(),k=.3;return ()=>{const c=CAM.position,E=en.matrixWorld;F.set(k,0,0,c.x*(1-k),0,k,0,c.y*(1-k),0,0,k,c.z*(1-k),0,0,0,1);const m=I.copy(E).invert().multiply(F).multiply(E);return f?m.multiply(f()):m}};
// una flecha del dibujo de lo que no se ve (flecha, en fis_real.js, o la de dos piezas de Steiner, {g, a, b}): su largo cambia. r: grueso de su palo (m)
const ayFlecha=(q,r,si)=>{const G=q.g||q,b=q.b||q.children[1];return {n:1,si:()=>AUGON&&G.visible&&(!si||si()),sol:zCil('y',0,1,1,0,0,G,ayCerca(G,()=>new THREE.Matrix4().makeScale(r*3,Math.max(1e-4,b.position.y+b.scale.y),r*3)))}};
// un hilo recto (hiloL). Con el dedo, lo que es tan fino se señala desde más lejos: aNF hace que no le quite el sitio a lo que hay al lado
const ayHilo=(h,r=.0012)=>zHilo([[0,0,0],[0,1,0]],r,h.m),aNF=matchMedia('(hover:none)').matches?-1:0;
// una corona de la cara de algo redondo, de r0 a r1, a la altura y, en los ejes del grupo en: lo que hay de la pieza m dentro de 36 cajas puestas en círculo
const ayCorona=(m,en,y,r0,r1)=>({m:[m],z:Array.from({length:36},(_,i)=>zCaja(r0,r1,y-.0035,y+.0015,-r1*.092,r1*.092,en,MX(0,0,0,0,i*Math.PI/18)))});
// el haz de la puerta fotoeléctrica, de ventana a ventana. g: su grupo; M: su sitio en él. Las ventanas llevan el mismo texto
const ayHaz=(g,M)=>({'pf.haz':{n:aNF,sol:zHilo([[-mm(PF.g),0,0],[mm(PF.g),0,0]],.0022,g,M)},'pf.ven':{x:'pf.haz',m:['pf.haz']}});
