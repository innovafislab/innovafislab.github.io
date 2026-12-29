/* ================= los sonidos de la práctica ================= */
//@@FILE mue.js
// La bomba de membrana zumba a 100 golpes por segundo y tiembla en la mesa; por la ranura se oye, muy bajo y muy fino, el aire que escapa cada vez que el cilindro la destapa. El cilindro flota en ese aire y no roza: al oscilar no hace ningún otro ruido. Suena al llegar al fondo si le falta aire, al salir del tubo y al dejarlo en la mesa; y el calibre, al cerrar sus patas. Los golpes y las teclas son grabaciones
const pBo=()=>GP.position.clone().add(V3(0,.04,0)),pOr=V3(0,YV+.004,.01),pCr=()=>GCR.position;
const sBo=SON.zumba(pBo,[1,.62,.40,.30,.16,.10,.07],{fc:760}),sB2=SON.zumba(pBo,[.6,1,.25],{fc:240}),sOr=SON.soplo(pOr,{f:4200,q:.55,s:.045}),pMd=()=>V3(SIM()[0],.01,SIM()[1]),pBt=()=>V3(0,YT,0).applyMatrix4(GO.matrixWorld);
let tB=0;
function sonar(dt){tB+=dt;const w=1+.05*Math.sin(tB*2.1)+.04*Math.sin(tB*3.7+1);const e=OS.bq;sBo.set(100,.0064*w*e);sB2.set(50,.0052*w*e);if(cam('b0',S.b>0))SON.golpe('boton',{v:.18,r:.9,pos:pBo()});if(cam('mo',S.mo))SON.golpe('muesca',{v:.24,pos:pOr});if(cam('cer',GCT.cero.g.position.z<0)&&GCT.cero.g.position.z<0)SON.golpe('boton',{v:.20,r:1.1,pos:pOr});
 const u=Math.max(CM.u[0],PSR.u),k=u>0?0:1;sOr.set(k*.028*Math.min(1,OS.Qv/4.6e-6),4200);
 if(cam('fue',u>.34)){SON.golpe('corcho',{v:.05,r:1.5,pos:pBt});SON.golpe('vidrio',{v:.03,fc:3600,pos:pBt,t:.01})}if(cam('pie',u>.985)&&u>.985)SON.golpe('capsula',PSR.u?{v:.16,r:1.4,pos:BAL.g.position}:{v:.20,r:1.15,pos:pMd});
 if(OS.toc){SON.golpe('vidrio',{v:Math.min(.16,.35*OS.toc),r:.85,fc:3200,pos:V3(0,YV+YLOW,0)});OS.toc=0}
 const s=cam('run',S.run);if(s)SON.crono(pCr());{const o=CM.dentro()&&S.q<=LAB.d+1e-6;if(cam('med',o)&&o)SON.golpe('tope',{v:.10,pos:pMd})}}
//@@FILE ../common/met_voz.js
