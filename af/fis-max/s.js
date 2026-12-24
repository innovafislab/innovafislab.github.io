/* ================= los sonidos de la práctica ================= */
// El pasador salta y la rueda empieza a bajar: el hilo va soltando vueltas con un ronroneo, más rápido cuanto más deprisa gira, y la rueda mueve el aire; abajo, los hilos dan un tirón; el cronómetro pita al ponerse en marcha y al pararse; al enrollar el hilo, el pasador vuelve a encajar. La nuez de la puerta roza la varilla y el calibre toca el eje
const pRu=()=>W.getWorldPosition(V3()),pDi=()=>DIS.g.getWorldPosition(V3()),pPu=()=>PUE.localToWorld(V3(XR,.088,ZV)),pCr=()=>CRG.position,sAi=SON.soplo(pRu,{f:300,q:.6}),sHi=SON.motor(pRu,{n:2,R:[[430,7,.9],[980,9,.35],[2300,9,.10]],lo:240,hi:2700,am:.16}),sNu=SON.roce(pPu,{u:.55,g:.090,f:1900,q:1.0}),sCa=SON.roce(V3(0,.1,.1),{u:60,g:.05,f:2400});
let dS=0;
function sonar(dt){const mu=D.f===1&&!S.pa||D.f===2,v=mu&&dt>0?Math.min(1.2,Math.abs(D.d-dS)/dt):0,vu=D.f===2?v/(2*Math.PI*r):(D.ta>=0&&mu?D.tw*(S.l?LENTO:1)*(D.ta<D.te?1:0):v/r)/(2*Math.PI);dS=D.d;
 const a=Math.min(1,vu/13);sAi.set(.060*Math.pow(a,1.7),230+360*a);sHi.set(Math.max(.01,Math.min(34,vu)),vu>.25?.00035+.0011*Math.pow(a,.8):0,.0034*a);
 if(cam('pasa',D.pn>.5)){if(D.pn>.5){SON.golpe('dedo',{v:.11,r:1.3,pos:pDi()});SON.golpe('clic',{v:.17,r:.85,pos:pDi(),t:.02});SON.golpe('metal',{v:.07,r:1.5,pos:pDi(),t:.03})}else SON.golpe('clic',{v:.14,r:1.05,pos:pDi()})}
 if(cam('crono',D.ma)&&(D.ma||D.med))SON.golpe('pitido',{v:.055,r:1,pos:pCr()});
 // el tirón de abajo, tanto más fuerte cuanto más deprisa llega
 if(cam('abajo',D.f===1&&D.ta>=0?D.nb+1:0)&&D.f===1&&D.ta>=0){const q=Math.min(1,D.tv/.2);SON.golpe('goma',{v:.20*q,r:.75,pos:pRu()});SON.golpe('metal',{v:.11*q,r:.62,pos:pRu(),t:.012})}
 if(cam('vuelve',D.f===2)&&D.f===2)SON.golpe('dedo',{v:.14,r:.9,pos:pRu()});
 sNu.pon(D.s,dt);if(cam('corre',D.s!==S.s)&&D.s===S.s)SON.golpe('metal',{v:.10,r:.95,pos:pPu()});
 sCa.pon(MED.on?D.q:0,MED.on&&CQ>0&&CQ<1?dt:0);{const o=MED.on&&CQ>=1;if(cam('cal',o)&&o)SON.golpe('metal',{v:.10,r:1.3,pos:V3(0,.1,.1)})}}
