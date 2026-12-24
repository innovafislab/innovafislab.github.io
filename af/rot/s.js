/* ================= los sonidos de la práctica ================= */
//@@FILE mue.js
// Motor de corriente continua: el tono es el de sus escobillas, proporcional al giro; debajo, la vibración del eje. La celda, plana, bate el aire dos veces por vuelta. La fuente encendida, los mandos y la correa no hacen ruido
const pMo=V3(XM,YM,.03),pCe=V3(0,.30,0),pFu=V3(PSX,.08,PSZ),pCr=V3(-.090,.015,-.111),sMo=SON.motor(pMo),sRo=SON.soplo(V3(0,.05,0),{f:240,q:.7}),sAi=SON.soplo(pCe,{f:480,q:.55,s:.012});
function sonar(dt){const w=D.w,u=w/30,m=sst(.3,3,w);
 {const k=m*(.0022+.0085*u);sMo.set(2.4*w,k,k*(.75+.5*u))}
 sRo.set(m*(.006+.022*u)*(.75+.25*Math.sin(D.phi)),220+160*u);sAi.set(.05*Math.pow(u,2)*(.25+.75*Math.sin(D.phi)**2),320+420*u);if(cam('sw',S.on))SON.golpe('bascula',{v:.42,pos:pFu});if(cam('pu',D.pu))SON.golpe('boton',{v:.24,pos:pFu});
 const s=cam('st',S.st);if(s&&!(S.st===0&&S.t===0&&s[0]===3&&!S.n))SON.crono(pCr)}
