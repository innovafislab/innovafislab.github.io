/* ================= los sonidos de la práctica ================= */
// El pie de barril roza la mesa al deslizarse y el disco al girar; saltan el interruptor del foco y el selector del polímetro; suenan las teclas del fotómetro y el sensor al dejarlo; y la chapa de la pantalla cruje al calentarse y al enfriarse
const pCe=()=>CAR.position,pFc=()=>cenW(FCO.G,.15),pSe=()=>LXO.S.g.position,R_=Math.random,sDe=SON.roce(pCe,{u:.55,g:.085,f:1050,q:.8}),sGi=SON.roce(pCe,{u:240,g:.085,f:2100,q:1});let tCh=1e9;
function sonar(dt){sDe.pon(S.d,dt);sGi.pon(S.a,dt);if(cam('on',S.on)){SON.golpe('salto',{v:.32,r:1.02,pos:()=>SWI.g.position});tCh=0}
 if(cam('pos',S.pos))SON.golpe('salto',{v:.24,r:1.15,pos:()=>POL.g.position});
 for(const [k,t] of Object.entries(LXO.T))if(cam('t'+k,t.t>0)&&t.t>0){SON.golpe('dedo',{v:.10,r:1.7,pos:()=>LXO.g.position});SON.golpe('plastico',{v:.05,r:1.9,pos:()=>LXO.g.position,t:.012})}
 const f=cam('f',!!AN);if(f){if(AN)SON.golpe('plastico',{v:.05,r:1.5,pos:pSe});else{SON.golpe('plastico',{v:.13,r:1.10,pos:pSe});if(S.f)SON.golpe('metal',{v:.035,r:.9,fc:2600,pos:pSe,t:.02})}}
 tCh+=dt;if(tCh<90&&R_()<dt*.55*Math.exp(-tCh/30))SON.golpe('metal',{v:.022+.055*R_()*R_(),r:1.7+1.2*R_(),fc:7500,pos:pFc})}
//@@FILE ../common/met_voz.js
