/* ================= la ayuda, en las prácticas del Laboratorio de Física ================= */
// Une los textos del ayu.js de cada práctica con sus piezas y se los da a ayuda() (tfe_ayu.js), que pone el botón, el aro y el recuadro.
// Lo que pidió el profesor el 25 de diciembre de 2026: cada texto dice, lo primero, qué papel tiene eso en la práctica (qué se mide con él, para qué hace falta ese dato, cuándo se usa); de qué está hecho o cómo funciona, al final y solo si ayuda a entender la medida; y de lo evidente (la mesa, un pie, un cable de la red) no se dice nada. Prueba: si el texto valiera igual en otra práctica, está sin hacer
// ayF(AP, L). AP[a]: el nombre del aparato a, [español, inglés]. L[id]: lo que se explica. a: su aparato; todo: es el aparato entero, y entonces id es a; t: título, [español, inglés] o una lista de parejas; d: texto, igual; i(): con listas, cuál toca. De qué está hecho: p, z, mat, sol, s, si y n, como en tfe_ayu.md; o m: los nombres que llevan sus piezas (AYZ, mec_ayz.js), y mas: otras que se añaden enteras
// nb: una fórmula, o un número con su unidad, no se parte entre dos renglones
const ayF=(AP,L)=>{const nb=s=>s.replace(/ ([=−+]) /g,'\u00a0$1\u00a0').replace(/ (sen|sin|cos) (?=α)/g,'\u00a0$1\u00a0').replace(/(\d) (?=(N|cm|g)\b)/g,'$1\u00a0'),uno=q=>({es:nb(q[0]),en:nb(q[1])}),li=q=>Array.isArray(q[0]),A={},R={},G={};for(const a in AP)A[a]={n:uno(AP[a])};
 for(const k in L){const q=L[k],e=Object.assign({},q);if(q.t)e.t=li(q.t)?q.t.map(uno):uno(q.t);e.d=li(q.d)?{es:q.d.map(v=>nb(v[0])),en:q.d.map(v=>nb(v[1]))}:uno(q.d);
  if(q.m){const T=q.m.flatMap(n=>AYZ.trozos(n));if(!T.length)console.warn('ayuda: '+k+' no tiene piezas');for(const p of q.mas||[])(p.g||p).traverse(o=>{if(o.isMesh&&o.geometry.attributes.position)T.push([o,0,o.geometry.attributes.position.count])});e.p=[...new Set(T.map(t=>t[0]))];e.tr=T;delete e.m;delete e.mas}
  if(q.todo){Object.assign(A[k],{d:e.d,p:e.p,z:e.z,sol:e.sol,si:e.si});G[k]={i:e.i,tr:e.tr}}else R[k]=e}
 const Y=ayuda({AP:A,L:R,ini:{es:['Pon el ratón sobre un aparato, o sobre una de sus piezas, y aquí verás para qué sirve en esta práctica.','Toca un aparato, o una de sus piezas, y aquí verás para qué sirve en esta práctica.'],en:['Point at any piece of equipment, or at one of its parts, and you will see here what it is for in this experiment.','Tap any piece of equipment, or one of its parts, and you will see here what it is for in this experiment.']}});
 for(const k in G)Object.assign(Y.I[k],G[k]);
 // móvil tumbado: el botón, junto al de reinicio. A la izquierda, con los demás, la fila pasaría de media pantalla y el montaje se encogería para no quedar debajo
 {const b=Y.bt,s=b.previousElementSibling,C=document.querySelectorAll('.ctls .ctl'),d=C[C.length-1],q=matchMedia('(orientation:landscape) and (max-height:520px)'),f=()=>{const t=q.matches;if(t!==(b.parentNode===d))t?d.prepend(b):s.after(b)},v=fitV0;fitV0=()=>{f();return v()};f()}
 return Y};
// lo que se dibuja por delante de todo (las flechas) se señala aunque haya algo delante: su zona se acerca a la cámara, que la ve igual. en: su grupo; f(): lo que va detrás de su matriz
const ayCer=(en,f)=>{const I=new THREE.Matrix4(),F=new THREE.Matrix4(),k=.3;return ()=>{const c=CAM.position,E=en.matrixWorld;F.set(k,0,0,c.x*(1-k),0,k,0,c.y*(1-k),0,0,k,c.z*(1-k),0,0,0,1);return I.copy(E).invert().multiply(F).multiply(E).multiply(f())}};
// una flecha (flecha, fis_real.js), que cambia de largo. si(): cuándo, además de con el botón naranja
const ayFle=(q,si)=>({n:1,si:()=>AUGON&&q.visible&&(!si||si()),sol:true,z:zCil('y',0,1,1,0,0,q,ayCer(q,()=>{const b=q.children[1],r=b.scale.x*2.9;return new THREE.Matrix4().makeScale(r,Math.max(1e-4,b.position.y+b.scale.y),r)}))});
// un hilo recto (hiloL). Con el dedo se señala desde más lejos, y no debe quitarle el sitio a lo que tiene al lado: aNF
const ayHil=(h,r=.0012)=>zHilo([[0,0,0],[0,1,0]],r,h.m),aNF=matchMedia('(hover:none)').matches?-1:0;
