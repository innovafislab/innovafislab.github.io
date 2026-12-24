/* ================= los sonidos de la práctica ================= */
// El ventilador zumba más agudo cuanto más deprisa gira (siete palas: siete golpes de aire por vuelta) y el aire silba en la boca y en la rejilla; saltan el interruptor y el corte térmico; rozan los mandos; y la chapa de la placa cruje al calentarse y al enfriarse
const pVe=()=>enT(0,TU.y1+.07,0),pBo=()=>enT(0,TU.y0,.02),pPa=()=>enT(0,TU.yp,TU.mz),pCo=()=>enC(0,.06,0),pMa=()=>enC(-.066,.040,0),R_=Math.random;
const sVe=SON.motor(pVe,{n:2,R:[[118,5,1],[262,6,.30],[640,7,.10]],lo:240,hi:2600,am:.06,s:.10}),sPl=SON.zumba(pVe,[1,.42,.16,.06],{fc:1500,s:.10}),sAi=SON.soplo(pVe,{f:760,q:.55,bl:true,s:.12}),sBo=SON.soplo(pBo,{f:340,q:.7,s:.12}),sFu=SON.zumba(pCo,[1,.62,.34,.30,.12,.10,.05],{fc:700,s:.12}),sMp=SON.roce(pMa,{u:14,g:.05,f:1500}),sMv=SON.roce(pMa,{u:7,g:.05,f:1700});let GV=0;
function sonar(dt){const m=S.v<.25?0:.16+.084*S.v;GV+=(m-GV)*(1-Math.exp(-dt/(m>GV?.45:1.1)));if(GV<.01&&!m)GV=0;
 const g=Math.min(1,GV),w=44*GV;sVe.set(w,GV?.0024+.0110*g:0,GV?.0008+.0100*g*g:0);sPl.set(7*w,.0060*g*g*Math.min(1,GV*4));sAi.set(.0850*Math.pow(g,2.1),520+720*g);sBo.set(.0420*Math.pow(g,2.2),260+220*g);sFu.set(100,.0052);
 sMp.pon(S.P,dt);sMv.pon(S.v,dt);if(cam('he',S.he))SON.golpe('salto',{v:.40,r:.95,pos:pMa});if(cam('c',S.c))SON.golpe('rele',{v:.26,r:.9,pos:pPa});
 const p=CRO.bt.some(b=>b.t>0);if(cam('cr',p)&&p)SON.crono(()=>GR.position);
 const q=Math.abs(D.P-D.Q)/6;if(S.vel&&S.T[0]-LAB.T0>6&&R_()<dt*.35*Math.min(1,q))SON.golpe('metal',{v:.018+.040*R_()*R_(),r:1.6+1.1*R_(),fc:7000,pos:pPa})}
