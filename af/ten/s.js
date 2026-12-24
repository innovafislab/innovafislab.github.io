/* ================= los sonidos de la práctica ================= */
// El émbolo roza en la jeringuilla y el agua corre por el tubo de goma; la película se rompe con un chasquido leve; el agua, al calentarse, empieza a cantar antes de hervir
const pJe=V3(JX-.05,JY,JZ),pRu=V3(CX,CY,ZDF),pAn=V3(0,ZA,0),pPl=V3(0,PYT,PZF),sJe=SON.roce(pJe,{u:14,g:.13,f:760,q:1.3}),aTu=SON.agua(pAn,{fc:2200}),sRu=SON.roce(pRu,{u:5,g:.075,f:1900,q:1.6}),aHe=SON.agua(pAn,{fc:3400}),sHe=SON.soplo(pAn,{f:1500,q:.6}),sPl=SON.roce(pPl,{u:60,g:.05,f:1300}),sCa=SON.roce(pRu,{u:40,g:.05,f:2400}),sAg=SON.motor(pPl,{n:2,R:[[96,7,1],[205,8,.30],[520,9,.08]],lo:200,hi:1700,am:.10,s:.10});
let vV=0,V0s=null;
function sonar(dt){const V=D.V;if(V0s!==null&&dt>0)vV+=(Math.abs(V-V0s)/dt-vV)*.4;V0s=V;sJe.pon(V,dt);aTu.set({Q:vV>.4?vV*.5:0,v:.8,k:.55});if(!CM.on)sRu.pon(S.F,dt);sPl.pon(S.P,dt);
 if(cam('w',S.w)){if(!S.w)SON.gota({v:.30,r:.0009,p:1,pos:pAn});else SON.gota({v:.12,r:.0016,p:1,pos:pAn})}
 const t=Math.abs(D.y)>=YMX-1e-6;if(cam('tope',t)&&t)SON.golpe('metal',{v:.09,r:1.5,pos:V3(XMA,CY,0)});
 if(cam('sh',S.h)|cam('sg',S.g))SON.golpe('clic',{v:.40,r:.66,pos:pPl});{const u=D.sw/5.6;sAg.set(D.sw*1.6,.010*Math.min(1,D.sw)*(.5+u),.0012*u)} // interruptores y motor del agitador, con el imán dando vueltas
 // interruptor del termostato de la placa: al encenderla, y cuando el agua llega a la temperatura pedida
 if(cam('pon',S.h&&S.P>0))SON.golpe('rele',{v:.26,pos:pPl});const h=S.h&&S.P>S.T+.02;if(cam('cal',h)&&S.P>0&&!h)SON.golpe('rele',{v:.20,r:1.06,pos:pPl});
 const c=cl((S.T-52)/43,0,1);aHe.set({Q:c>.02?.4+26*c*c*(h?1:.45):0,v:.5+.8*c,k:.9});sHe.set(.018*c*c*(h?1:.4),700+900*c);
 sCa.pon(CM.dentro()?S.q:0,dt);{const o=CM.dentro()&&S.q<=LAB.D+1e-6;if(cam('cl',o)&&o)SON.golpe('metal',{v:.10,r:1.3,pos:pRu})}}
