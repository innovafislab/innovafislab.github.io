/* ================= la ayuda: los aparatos que comparten las prácticas de Ampliación de Física ================= */
// Con tfe_ayu.js, que es quien la dibuja y explica el formato (tfe_ayu.md). Aquí, los sitios de lo que sale en varias prácticas: el polímetro de mano (amp_pol.js), las tres fuentes (amp_f12.js, amp_py.js y amp_fun.js) y los cables. Los textos los pone cada práctica.
// Lo que pidió el profesor el 25 de diciembre de 2026, a las 14:31: cada explicación dice qué papel tiene eso en la práctica, qué se mide o se cambia con ello y para qué; cómo está hecho, al final y solo si ayuda. Lo que es obvio (el cable de red, las ranuras, una luz de encendido, un soporte) no se explica: al señalarlo sale el aparato entero. Tono universitario, y que cada texto se entienda por sí solo. Los cables, por circuitos, y los bornes de un polímetro, juntos: cómo se conecta.
const NOU='En esta práctica no se usa.',NOUS='En esta práctica no se usan.';
// Un número no se separa de su unidad al partir la línea: aquí, las que no mira tfe_ayu.js
const ayN=t=>typeof t==='string'?t.replace(/(\d) (?=(?:mT|MΩ|kΩ|kV|nF|pF|mW|A⎓|V⎓|espiras)(?![\wáéíóúñ]))/g,'$1\u00a0').replace(/Ø (?=\d)/g,'Ø\u00a0'):Array.isArray(t)?t.map(ayN):t;
// junta lo de varios aparatos: {AP, L}
const ayU=(...Q)=>{const R={AP:Object.assign({},...Q.map(q=>q.AP)),L:Object.assign({},...Q.map(q=>q.L)),ini:['Pon el ratón sobre un aparato, o sobre una de sus piezas, y aquí verás para qué sirve en la práctica.','Toca un aparato, o una de sus piezas, y aquí verás para qué sirve en la práctica.']};for(const G of[R.AP,R.L])for(const k in G)G[k]=Object.assign({},G[k],{d:ayN(G[k].d)});return R};
// las partes de un aparato a las que la práctica ha puesto texto (o[j], un texto, una lista con i, o un objeto para cambiar también el título); las demás no salen
const ayP=(a,L,o={})=>{const R={};for(const j in L){const p=o[j]!==undefined?o[j]:L[j].d;if(!p||L[j].z&&!L[j].z.length&&Array.isArray(L[j].z))continue;R[a+'_'+j]=Object.assign({a},L[j],typeof p==='string'||Array.isArray(p)?{d:p}:p)}return R};
// el aparato entero; con i, el texto depende de cómo está el montaje (d, una lista)
const ayG=(k,p,o)=>o.i?{AP:{[k]:{n:o.n}},L:{['g'+k]:{a:k,gen:true,p,t:o.t||o.n,d:o.d,i:o.i}}}:{AP:{[k]:{n:o.n,p,d:o.d}},L:{}};
const ayJ=(G,L)=>({AP:G.AP,L:Object.assign({},G.L,L)});
// las mallas de un cuerpo que son de unos materiales, por su nombre (id)
const ayMa=(B,...ids)=>B.g.children.filter(q=>q.isMesh&&ids.includes((q.material.userData.o||{}).id));
// las mallas propias de un cuerpo, sin lo que cuelga de él (otro aparato, las líneas del botón naranja) y, si se quiere, sin las de unos materiales
const ayTo=(B,...no)=>B.g.children.filter(q=>q.isMesh&&!q.userData.pick&&!no.includes((q.material.userData.o||{}).id));
// Con el dedo, el primer toque solo explica, también en lo que se arrastra (un mando, una resistencia, una clavija): arrastrándolo se mueve desde el principio, pero un toque no gira la pieza ni lleva el mando a un número hasta el segundo. Es lo de motor/ayt.js, con una cosa más: d.nada(), si lo que se coge lo define, es soltarlo sin que haya pasado nada
{const f=ayuda;ayuda=o=>{const R=f(o);let antes=null;box.addEventListener('pointerdown',()=>{antes=AYU.act},true);
 box.addEventListener('pointerdown',e=>{if(!AYU.on||e.pointerType!=='touch'||mode!=='obj'||!down||!down.d||AYU.act===antes)return;const d=down.d,x=down.x,y=down.y;let m=false;down.k=null;down.d={move(q){if(m||Math.hypot(q.clientX-x,q.clientY-y)>5){m=true;d.move(q)}},end(){if(!m&&d.nada)d.nada();else if(d.end)d.end()}}});return R}}
/* ----- polímetro de mano. o: {n, d, i} el aparato; lcd, la pantalla; sel, el selector; con: [[bornes que se usan], cómo se conecta]; J: {borne: texto}, si hay que explicarlos uno a uno; F: {función: texto}, los sectores de la escala que hacen falta ----- */
function ayPol(k,O,o){const F=O.F,q=PO,cl=O.cl||{},J=o.J||{},P=()=>O.CB?[O.B,O.CB]:[O.B],BZ=j=>zCil('z',-.0012,cl[j]?.0325:.0028,.0091,q.J[j],q.ys,O.g,F),
 TB={'10A':'Borne de 10 A',mA:'Borne de mA',COM:'Borne COM',V:'Borne V·Ω'},DS=(r,a,b)=>zCil('z',a,b,r,0,q.cy,O.g,F),
 L={lcd:{p:[O.P],t:'Pantalla'},sel:{sol:true,z:DS(.0352,-.0002,.0006),s:DS(.0352,-.0020,.0160),t:'Selector'}};if(o.con)L.con={p:P,z:o.con[0].map(BZ),t:'Conexión',d:o.con[1]};
 for(const j in J)L['b'+j]={p:P,z:BZ(j),t:TB[j],d:J[j]};
 // los sectores de la escala: cada función, con sus alcances. Un arco plano, pegado al frente
 if(o.F){const T={DCV:'Tensión continua',ACV:'Tensión alterna',ACA:'Intensidad alterna',DCA:'Intensidad continua',CAP:'Capacidad',OHM:'Resistencia'},FP=mul(F,MX(0,0,.0005),new THREE.Matrix4().makeScale(1,1,.05)),g={},R=.0262,e=POD.st*.42;
  for(const p of POD)(g[p.fn]=g[p.fn]||[]).push(p);for(const f in o.F){const A=g[f],a=A[0].an-e,b=A[A.length-1].an+e,n=Math.max(2,Math.ceil((b-a)/8)),C=[];for(let i=0;i<=n;i++){const u=(a+(b-a)*i/n)*DEG;C.push([R*Math.sin(u),q.cy+R*Math.cos(u),0])}L['s'+f]={sol:true,n:.6,z:zHilo(C,.0086,O.g,FP),s:A.map(p=>zCaja(-.0046,.0046,.0176,.0350,-.0020,.0012,O.g,mul(F,MX(0,q.cy,0,0,0,-p.an*DEG)))),t:T[f],d:o.F[f]}}}
 return ayJ(ayG(k,[O.g],o),ayP(k,L,{lcd:o.lcd,sel:o.sel}))}
/* ----- fuente de 0 a 12 V y de 0 a 2 A (fuente12). Sus mandos, en KEYS, son fv y fa ----- */
function ayF12(k,O,o){const C=(p,r,a,b)=>zCil('z',a,b,r,p[0],p[1],O.g,O.F);
 return ayJ(ayG(k,[O.g],o),ayP(k,{mv:{p:['fv'],t:'Mando de la tensión'},ma:{p:['fa'],t:'Mando de la intensidad'},lim:{p:[O.g],z:C(F12.lim,.0034,-.0006,.0050),t:'Piloto rojo'},
  no:{p:[O.g],z:[zCaja(-.0976,-.0208,.0205,.0650,-.0010,.0040,O.g,O.F),C(F12.dis,.0102,-.0004,.0200)],t:'Salida de alterna',d:NOU}},o))}
/* ----- fuente triple (fuente3): 0…12 V, 0…50 V y 0…300 V. o.m: claves de sus tres mandos (KEYS); m1…m3, los mandos; j1…j3, sus salidas; j5, la de 6,3 V; ti, la tierra. Lo que no lleva texto se junta en «salidas libres» ----- */
function ayF3(k,O,o){const {X,ym,yp,yn,x4,x5,xt}=FT,Z=(...q)=>zCaja(...q,O.g,O.F),n=['0 a 12 V','0 a 50 V','0 a 300 V'],L={},no=[];
 for(const i of[0,1,2]){const c=O.cl['p'+(i+1)]||O.cl['n'+(i+1)],a='m'+(i+1),j='j'+(i+1);L[a]={p:[o.m[i]],t:'Mando de '+n[i]};L[j]={p:[O.g],z:Z(X[i]-.0100,X[i]+.0100,yn-.0100,yp+.0100,-.0004,c?i===2&&O.cl.vr?.1000:.0350:.0034),t:'Salida de '+n[i]};if(!o[a]&&!o[j])no.push(Z(X[i]-.0165,X[i]+.0165,yn-.0100,ym+.0165,-.0004,.0300))}
 const z4=Z(x4-.0100,x4+.0100,yn-.0100,yp+.0100,-.0004,.0034),z5=Z(x5-.0100,x5+.0110,yn-.0100,yp+.0100,-.0004,O.cl.h1?.0350:.0034),zt=zCil('z',-.0004,O.cl.te?.1000:.0034,.0098,xt,yn,O.g,O.F);no.push(z4);if(!o.j5)no.push(z5);if(!o.ti)no.push(zt);
 return ayJ(ayG(k,[O.g],o),ayP(k,Object.assign(L,{j5:{p:[O.g],z:z5,t:'Salida de 6,3 V'},ti:{p:[O.g],z:zt,t:'Toma de tierra'},no:{p:[O.g],z:no,t:'Salidas libres',d:NOUS}}),o))}
/* ----- fuente universal (fuente): 0…18 V y 0…5 A. o.m: claves de los mandos de la tensión y de la intensidad ----- */
function ayFu(k,O,o){const {A,t,ac,a,b,dis}=FF,Z=(...q)=>zCaja(...q,O.g,O.F),C=(q,r,u,v)=>zCil('z',u,v,r,q[0],q[1],O.g,O.F),bo=(j,q)=>C(q,.0094,-.0004,O.cl[j]?.0340:.0034);
 return ayJ(ayG(k,[O.g],o),ayP(k,{mv:{p:[o.m[0]],t:'Mando de la tensión'},ma:{p:[o.m[1]],t:'Mando de la intensidad'},lim:{p:[O.g],z:C([A[0],A[1]+.0240],.0032,-.0004,.0040),t:'Piloto rojo'},
  no:{p:[O.g],z:[bo('t',t),C(ac,.0235,-.0004,.0300),Z(a[0]-.0098,a[0]+.0098,b[1]-.0098,a[1]+.0098,-.0004,.0034),C(dis,.0082,-.0004,.0100)],t:'Salidas libres',d:NOUS}},o))}
/* ----- cables: H, su haz; n, uno o varios. o: {t, d} ----- */
const ayCa=(H,n,o)=>{const N=[].concat(n);return Object.assign({a:'cab',p:[H.B],tr:()=>N.filter(k=>H.c[k]).map(k=>H.c[k].getPointAt(.5).toArray()),si:()=>N.some(k=>H.c[k])},o)};
