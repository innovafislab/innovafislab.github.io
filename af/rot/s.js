/* ================= los sonidos de la práctica ================= */
// Motor de corriente continua: el tono es el de sus escobillas, proporcional al giro; debajo, la vibración del eje. La correa hace un chasquido cada vez que su empalme pasa por una polea. La celda, plana, bate el aire dos veces por vuelta
const pMo=V3(XM,YM,.03),pCe=V3(0,.30,0),pFu=V3(PSX,.08,PSZ),pCr=V3(-.090,.015,-.111),sMo=SON.motor(pMo),sRo=SON.soplo(V3(0,.05,0),{f:240,q:.7}),sAi=SON.soplo(pCe,{f:480,q:.55,s:.012}),sTr=SON.zumba(pFu,[.5,1,.35,.5,.12,.2],{fc:900}),sKn=SON.roce(pFu,{u:22,g:.05,f:2600});
let bE=0;
function sonar(dt){const w=D.w,u=w/30,m=sst(.3,3,w);
 {const k=m*(.0022+.0085*u);sMo.set(2.4*w,k,k*(.75+.5*u))}
 sRo.set(m*(.006+.022*u)*(.75+.25*Math.sin(D.phi)),220+160*u);sAi.set(.05*Math.pow(u,2)*(.25+.75*Math.sin(D.phi)**2),320+420*u);sTr.set(50,S.on?.0025+.001*Math.min(1,u):0);if(cam('sw',S.on))SON.golpe('clic',{v:.42,r:.62,pos:pFu});if(cam('pu',D.pu))SON.golpe('clic',{v:.2,pos:pFu});
 const e=D.phi*BLT.k/BLT.L,a=Math.floor(e),b=Math.floor(e+.46);if(a!==bE){if(w>.3)SON.golpe('goma',{v:.025+.04*u,r:1.9,az:.2,pos:pMo});bE=a}if(cam('emp',b)&&w>.3)SON.golpe('goma',{v:.02+.035*u,r:1.5,az:.2,pos:V3(0,.06,0)});
 sKn.pon(S.v+6*S.im,dt);const s=cam('st',S.st);if(s&&!(S.st===0&&S.t===0&&s[0]===3&&!S.n))SON.crono(pCr)}
