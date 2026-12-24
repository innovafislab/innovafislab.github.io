/* ================= los sonidos de la práctica ================= */
//@@FILE mue.js
// El agua corre por el tubo de goma; la película se rompe con un chasquido leve; el agua, al calentarse, empieza a cantar antes de hervir
const pJe=V3(JX-.05,JY,JZ),pRu=V3(CX,CY,ZDF),pAn=V3(0,ZA,0),pPl=V3(0,PYT,PZF),aTu=SON.agua(pAn,{fc:2200}),aHe=SON.agua(pAn,{fc:3400}),sHe=SON.soplo(pAn,{f:1500,q:.6}),sAg=SON.motor(pPl,{n:2,R:[[100,6,1],[300,10,.3],[620,10,.1]],lo:200,hi:1600,am:.06,s:.10});
let vV=0,V0s=null;
function sonar(dt){const V=D.V;if(V0s!==null&&dt>0)vV+=(Math.abs(V-V0s)/dt-vV)*.4;V0s=V;aTu.set({Q:vV>.4?vV*.5:0,v:.8,k:.55});
 if(cam('w',S.w)){if(!S.w)SON.gota({v:.30,r:.0009,p:1,pos:pAn});else SON.gota({v:.12,r:.0016,p:1,pos:pAn})}
 const t=Math.abs(D.y)>=YMX-1e-6;if(cam('tope',t)&&t)SON.golpe('tope',{v:.09,r:1.2,pos:V3(XMA,CY,0)});
 if(cam('sh',S.h)|cam('sg',S.g))SON.golpe('bascula',{v:.40,pos:pPl});{const u=D.sw/5.6;sAg.set(D.sw>.05?30+20*u:0,.0026*Math.min(1,D.sw)*(.5+.5*u),.0036*Math.min(1,D.sw)*(.4+.6*u))} // interruptores y motor del agitador: un ronroneo suave y seguido, algo más agudo cuanto más deprisa
 // interruptor del termostato de la placa: al encenderla, y cuando el agua llega a la temperatura pedida
 if(cam('pon',S.h&&S.P>0))SON.golpe('rele',{v:.26,pos:pPl});const h=S.h&&S.P>S.T+.02;if(cam('cal',h)&&S.P>0&&!h)SON.golpe('rele',{v:.20,r:1.06,pos:pPl});
 const c=cl((S.T-52)/43,0,1);aHe.set({Q:c>.02?.4+26*c*c*(h?1:.45):0,v:.5+.8*c,k:.9});sHe.set(.018*c*c*(h?1:.4),700+900*c);
 {const o=CM.dentro()&&S.q<=LAB.D+1e-6;if(cam('cl',o)&&o)SON.golpe('tope',{v:.10,pos:pRu})}}
