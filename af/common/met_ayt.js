/* ================= la ayuda: textos y sitios de los aparatos que se repiten en las prácticas de Meteorología y Clima ================= */
// No hay textos de soportes ni de cables (el profesor, 25 dic 2026). Cada tecla, cada borne y cada piloto de un aparato lleva el suyo, también si no se usa (el profesor, 28 dic 2026: «deberíamos todos los botones de los aparatos estar explicados y saber su función cuál es»): los de los aparatos corrientes salen de ayu_gen.js
// Va detrás de tfe_ayu.js, que explica el formato (tfe_ayu.md). AYA: aparatos. AYL: sus partes y sus mandos. Cada práctica añade lo suyo en su ayu.js, que acaba con ayuda({AP: AYA, L: AYL})
// Cada texto dice primero para qué sirve la cosa en esa práctica: qué se mide o se consigue con ella y dónde entra. Lo que tiene que ver con la medida (cómo se lee, qué pasa si no se hace bien) va después. Cómo es el aparato por dentro no se cuenta: en el laboratorio puede haber otro
// Por eso los textos de aquí son los que valen en cualquier práctica, y el papel de cada aparato lo pone la suya
const AYA={},AYL={},ayN=d=>Array.isArray(d)?d.map(ayN):d.replace(/(\d) (?=\d{3}(?!\d))/g,'$1\u202f').replace(/(\d) (?=(?:MΩ|kΩ|lx|mm|°C|%|hPa|mL|µV|años|km|cm²|m)(?![\wáéíóúñ]))/g,'$1\u00a0'), // un número no se separa de su unidad
 ayApa=(id,n,p,d,o)=>{AYA[id]=Object.assign({n,p,d:ayN(d)},o)},ayPar=(id,a,t,d,o)=>{AYL[id]=Object.assign({a,t,d:ayN(d)},o)},
 ayTx=(id,a,q,o)=>{AYL[id]=Object.assign({a},o,q)}, // una parte con un texto de ayu_gen.js (AYG, AYD)
 ayZ=(x0,x1,y0,y1,z0,z1,en,m)=>zCaja(x0/1000,x1/1000,y0/1000,y1/1000,z0/1000,z1/1000,en,m), // una caja, en milímetros
 aySN=f=>()=>f()?'SÍ':'NO';
/* ----- termómetro de vidrio (termoV): una sola explicación. id: su clave; TV: el termómetro. o: n, su nombre; d, qué mide aquí y para qué. Pasa por delante del vidrio o del agua en que está metido ----- */
function ayTer(id,TV,o={}){AYA[id]={n:o.n||'Termómetro',p:[TV.B],pr:1,d:ayN(o.d||o.dep||'Mide la temperatura.')}}
/* ----- polímetro (met_pol.js). o: n, qué polímetro es; d, qué mide aquí y para qué; s: en qué posición tiene que estar y por qué; h: {t, d} de «Retener», si importa; b: {borne: texto}, si en la práctica importa cuál es; us: los bornes que se usan, si las clavijas van aparte; ya: los que explica la práctica; p, piezas a mayores (clavijas que van aparte) ----- */
function ayPol(O,o){const k=O.k,F=O.F,M=[O.g].concat(o.p||[]),b=o.b||{};ayApa(k,o.n,M,o.d);
 ayPar(k+'_sel',k,'Selector',o.s||'Elige qué mide el polímetro y hasta qué valor.',{p:k+'s',v:()=>{const p=O.p();return p.sy+' '+p.lab}});
 for(const [j,c] of[['p','p.on'],['h','p.ret'],['l','p.luz']])ayTx(k+'_'+j,k,j==='h'&&o.h?{t:o.h.t,d:ayN(o.h.d)}:AYG(c),Object.assign({p:k+j},j==='h'&&o.h&&o.h.v?{v:o.h.v}:{}));
 AYS(AYL,k,k+'_f',O.g,F,0,PO.cy,.0262,.0378,POD.map(q=>[q.fn,q.an]),POD.st,O.p().fn);const us=o.us||Object.keys(O.cl||{});
 for(const j in PO.J)if(!b[j]&&!(o.ya||[]).includes(j)){const x=PO.J[j]*1000,u=us.includes(j);ayTx(k+'_b'+j,k,AYG('p.'+j,u?1:0),{p:M,z:ayZ(x-8.9,x+8.9,8,34,-2,u?40:6,O.g,F)})}
 for(const j in b){const x=PO.J[j]*1000;ayPar(k+'_b'+j,k,{V:'Borne V·Ω',COM:'Borne COM','10A':'Borne de 10 A',mA:'Borne de miliamperios'}[j],b[j],{p:M,z:ayZ(x-8.9,x+8.9,8,34,-2,40,O.g,F)})}}
/* ----- cronómetro (cronoA). d: qué se cronometra y para qué ----- */
function ayCro(C,d){ayApa('cro','Cronómetro',[C.B,C.L,...C.bt.map(b=>b.B)],d);['c.cer','c.mar','c.mod'].forEach((c,i)=>ayTx('cro_'+i,'cro',AYG(c,i>1?0:1),{p:[C.bt[i].B],s:AYB(C.bt[i].B)}))} // C.L: la pantalla y lo impreso
// Con el dedo, el primer toque solo explica, también en un mando (motor/ayt.js, que va delante de tfe_ayu.js). Aquí, además, el temblor del dedo no lo mueve: hasta cinco puntos no cuenta como arrastrar
{const f=ayuda;ayuda=o=>{const R=f(o);box.addEventListener('pointerdown',e=>{if(!AYU.on||e.pointerType!=='touch'||mode!=='obj'||!down||!down.d)return;const d=down.d,x=e.clientX,y=e.clientY;let m=false;down.d={move(q){if(m||Math.hypot(q.clientX-x,q.clientY-y)>5){m=true;d.move(q)}},end(){if(d.end)d.end()}}});return R}}
// Al encender la ayuda, el recuadro va al rincón menos lleno, y a veces ahí hay un aparato pequeño o uno transparente. ayLibre({p: piezas}) o ayLibre({sol: true, z: sitios}), antes de ayuda(): lo que tiene que quedar a la vista desde el principio. Se señala un instante, sin que se note, y el recuadro busca otro sitio, aunque sea encima de las ventanitas de lectura. En el móvil no hace falta: allí va siempre al mismo
let AYLB=false;const ayLibre=o=>{AYL.lib_=Object.assign({a:'',t:'',d:'',si:()=>AYLB},o)};
{const f=ayuda;ayuda=o=>{const R=f(o);if(o.L&&o.L.lib_){const g=AYU.bt.onclick;AYU.bt.onclick=()=>{g();if(AYU.on&&!PM()){AYLB=true;AYU.va('lib_');AYLB=false;AYU.va('ini')}}}return R}}
// con una ventana de medir abierta, el recuadro no se queda encima de ella
{const s=document.createElement('style');s.textContent='.card.meas .ayu>div{visibility:hidden!important}';document.head.append(s)}
