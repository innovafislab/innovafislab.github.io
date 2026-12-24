/* ================= los sonidos de la práctica ================= */
// La bomba de membrana zumba a 100 golpes por segundo y tiembla en la mesa; por el orificio sale un soplo cada vez que el cilindro lo destapa; el cilindro roza el vidrio al subir y bajar, y suena al llegar al fondo si le falta aire
const pBo=()=>GP.position.clone().add(V3(0,.04,0)),pOr=V3(0,YV+.004,.01),pVl=()=>KV.getWorldPosition(V3()),pCr=()=>GCR.position;
const sBo=SON.zumba(pBo,[1,.62,.40,.30,.16,.10,.07],{fc:760}),sB2=SON.zumba(pBo,[.6,1,.25],{fc:240}),sOr=SON.soplo(pOr,{f:2600,q:.8,s:.012}),sRz=SON.soplo(V3(0,YV,0),{f:1500,q:1.2,s:.02}),sVl=SON.roce(pVl,{u:.9,g:.05,f:3000});
let tB=0;
function sonar(dt){tB+=dt;const w=1+.05*Math.sin(tB*2.1)+.04*Math.sin(tB*3.7+1);const e=OS.bq;sBo.set(100,.0105*w*e);sB2.set(50,.0085*w*e);if(cam('b0',S.b>0))SON.golpe('clic',{v:.14,r:.85,pos:pBo()});if(cam('mo',S.mo))SON.golpe('salto',{v:.16,r:1.35,pos:pOr});if(cam('cer',GCT.cero.g.position.z<0)&&GCT.cero.g.position.z<0)SON.golpe('clic',{v:.15,r:1.2,pos:pOr});
 sOr.set(.130*Math.min(1,OS.Qv/4.6e-6),2300+500*Math.min(1,OS.Qv/4.6e-6));sRz.set(.016*Math.min(1,Math.abs(OS.v)/.55),1300+700*Math.min(1,Math.abs(OS.v)/.55));
 if(OS.toc){SON.golpe('cristal',{v:Math.min(.16,.35*OS.toc),r:.8,fc:3200,pos:V3(0,YV+YLOW,0)});OS.toc=0}
 sVl.pon(S.u,dt);const s=cam('run',S.run);if(s)SON.crono(pCr());const m=cam('med',MED.on&&S.q<=LAB.d+1e-6);if(m&&MED.on&&S.q<=LAB.d+1e-6)SON.golpe('metal',{v:.10,r:1.35,pos:V3(0,.1,.1)})}
//@@FILE ../common/met_voz.js
