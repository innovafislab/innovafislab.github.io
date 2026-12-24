/* ================= los sonidos de la práctica ================= */
// Con el ventilador parado, silencio: solo la chapa cruje de vez en cuando al calentarse o al enfriarse. Con él en marcha, el soplo del aire en la rejilla y en la boca, y muy por debajo el motor. Suenan también los pulsadores, la tecla de red, el corte térmico y el roce de los mandos
const pVe=()=>enT(0,TU.y1+.07,0),pBo=()=>enT(0,TU.y0,.02),pPa=()=>enT(0,TU.yp,TU.mz),pMa=()=>enC(-.052,.040,0),R_=Math.random;
const sVe=SON.motor(pVe,{n:2,R:[[118,5,1],[262,6,.30],[640,7,.10]],lo:200,hi:1500,am:.04,s:.16}),sPl=SON.zumba(pVe,[1,.30,.08],{fc:900,s:.16}),sAi=SON.soplo(pVe,{f:620,q:.45,bl:true,s:.20}),sBo=SON.soplo(pBo,{f:300,q:.6,s:.20}),sMp=SON.roce(pMa,{u:14,g:.05,f:1500}),sMv=SON.roce(pMa,{u:7,g:.05,f:1700});let GV=0;
function sonar(dt){const m=!S.on||S.v<.25?0:.16+.084*S.v;GV+=(m-GV)*(1-Math.exp(-dt/(m>GV?.55:1.2)));if(GV<.01&&!m)GV=0;
 const g=Math.min(1,GV),w=44*GV;sVe.set(w,GV?.0014+.0040*g:0,GV?.0004+.0030*g*g:0);sPl.set(7*w,.0016*g*g*Math.min(1,GV*4));sAi.set(.0520*Math.pow(g,1.9),430+520*g);sBo.set(.0280*Math.pow(g,2.0),230+170*g);
 sMp.pon(S.P,dt);sMv.pon(S.v,dt);if(cam('he',S.he))SON.golpe('salto',{v:.36,r:.95,pos:pMa});if(cam('on',S.on))SON.golpe('salto',{v:.42,r:.82,pos:pMa});if(cam('c',S.c))SON.golpe('rele',{v:.26,r:.9,pos:pPa});
 if(cam('nt',NT))SON.golpe('clic',{v:.24,r:.95,pos:pMa});
 const q=Math.abs(D.P-D.Q)/6;if(S.vel&&S.T[0]-LAB.T0>6&&R_()<dt*.22*Math.min(1,q))SON.golpe('metal',{v:.012+.026*R_()*R_(),r:1.6+1.1*R_(),fc:6000,pos:pPa})}
//@@FILE ../common/met_voz.js
