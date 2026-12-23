
/* ================= arranque ================= */
TALL=TALL0();pickList();layout();SC.updateMatrixWorld(true);size();ESC.ini();applyState();camReset();deskReady();sesIni(sesLoad);applyState();mcSync();BAKE.init();invalidate();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{for(const f of FONTS)f();invalidate()});
window.__app=Object.assign({AFI,ESC,fitDesk,columna,cabeCol,pisa,uFT,inv:invalidate,draw:()=>AFI.vista(1),R3,SC,CAM,BAKE,BODIES,HL,DESK,PINS,KEYS,WET,uL,HQ,VW,S:()=>S,LAB:()=>LAB,WIN:()=>WIN,TALL:()=>TALL,NV:()=>NV,setAug,camState:()=>({az,el,dist,TG}),view:(a,e,d,x,y,z)=>{fly=null;az=a;el=e;dist=d;TG.set(x,y,z);touched=true;invalidate(true)},V0,paso,
 foc:()=>FOC,refit:()=>{touched=false;fly=null;zb=null;DESK.pts=null;DESK.res=null;camReset();invalidate()},scrP:p=>{camSet();CAM.updateMatrixWorld();const w=p.clone().project(CAM),b=cv.getBoundingClientRect();return [b.left+(w.x+1)/2*b.width,b.top+(1-w.y)/2*b.height]}},API);
if(typeof SON==='object'){SON.ui();$('#sndBtn').onclick=()=>SON.pon(!SON.mudo);setInterval(SON.tic,40);__app.SON=SON}
