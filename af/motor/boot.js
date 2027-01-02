
//@@FILE pre.js
//@@FILE trozos.js
/* ================= arranque ================= */
// Una práctica puede estar en dos laboratorios: con ?lab=mecanica en la dirección, la flecha de la cabecera vuelve a ese
{const L={fisica:'Física',ampliacion:'Ampliación de Física',cuantica:'Física Cuántica',fluidos:'Acústica y Fluidos',meteo:'Meteorología y Clima',electromagnetismo:'Electromagnetismo',circuitos:'Circuitos Eléctricos',fai:'Física Aplicada a la Ingeniería',faioi:'Física Aplicada',mecanica:'Mecánica Clásica',termo:'Termodinámica'},q=new URLSearchParams(location.search).get('lab'),b=document.querySelector('header a.back');if(b&&q&&L.hasOwnProperty(q)){document.body.dataset.lab=q;b.href='laboratorios.html#'+q;b.setAttribute('aria-label','Volver al Laboratorio de '+L[q])}}
TALL=TALL0();pickList();layout();SC.updateMatrixWorld(true);size();applyState();camReset();deskReady();sesIni(sesLoad);applyState();mcSync();BAKE.init();
if(!AFI.propia||AFI.vista!==AFI.propia)capaFoto();
// no se dibuja nada hasta que están la luz de la sala y los programas
// y la imagen aparece cuando ya tiene su luz: si se viera desde el primer momento, se vería cómo se va iluminando
function salaLista(){pideProgramas(()=>{ESPERA_=false;invalidate();const t0=performance.now(),ve=()=>{if(!HQ||BAKE.done||!document.hidden&&performance.now()-t0>4000){cv.classList.add('ya');cv.parentElement.classList.add('lista')}else setTimeout(ve,40)};ve()})}
if(!HQ)ESPERA_=false;if(!HQ||window.__env)salaLista();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{for(const f of FONTS)f();invalidate()});
window.__app=Object.assign({CHR,AFI,fitDesk,columna,cabeCol,pisa,uFT,inv:invalidate,draw:()=>AFI.vista(),R3,SC,CAM,BAKE,BODIES,HL,DESK,PINS,KEYS,WET,uL,HQ,VW,S:()=>S,LAB:()=>LAB,WIN:()=>WIN,TALL:()=>TALL,NV:()=>NV,setAug,camState:()=>({az,el,dist,TG}),view:(a,e,d,x,y,z)=>{fly=null;az=a;el=e;dist=d;TG.set(x,y,z);touched=true;invalidate(true)},V0,paso,
 foc:()=>FOC,refit:()=>{touched=false;fly=null;zb=null;DESK.pts=null;DESK.res=null;camReset();invalidate()},scrP:p=>{camSet();CAM.updateMatrixWorld();const w=p.clone().project(CAM),b=cv.getBoundingClientRect();return [b.left+(w.x+1)/2*b.width,b.top+(1-w.y)/2*b.height]}},API);
if(typeof SON==='object'){SON.ui();$('#sndBtn').onclick=()=>SON.pon(!SON.mudo);setInterval(SON.tic,40);__app.SON=SON}
