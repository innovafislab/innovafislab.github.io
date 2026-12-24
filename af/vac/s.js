/* ================= los sonidos de la práctica ================= */
// El agua del grifo cae en el depósito y hace resonar la columna de aire que queda encima: el tono sube al llenarse. El chorro de salida golpea el agua del fregadero con la velocidad que le da la altura: baja con ella
const pGr=V3(GX,.24,GZ),pDe=V3(TX,YO+.2,0),pFr=V3(XS+.12,-.10,0),pTu=V3(XS,YO,0),pCr=V3(-.205,.015,.150),aGr=SON.agua(pDe),aFr=SON.agua(pFr,{metal:true}),sGr=SON.soplo(pGr,{f:4200,q:.6,bl:1}),sMn=SON.roce(pGr,{u:2.6,g:.10,f:900,q:3}),sCa=SON.roce(pDe,{u:90,g:.05,f:2600});
let gl=0,nD=0;
function sonar(dt){const y=D.as?D.y:S.y,gr=D.as?D.ga:D.gr,h=Math.max(.002,HY-(YO+y)),L=Math.max(0,YT-(YO+y));
 aGr.set({Q:204*gr,v:Math.sqrt(.3+2*G*h),L,a:RI,k:.95});sGr.set(.018*gr);sMn.pon(gr,dt);
 const on=D.q>1,v=on?vO(Math.max(y,RD)):0;aFr.set({Q:JO.jet?JO.q:0,v:Math.sqrt(v*v+2*G*(YO-YP0)),k:.9});
 // al final entra aire por el tubo y gorgotea
 if(!JO.jet&&JO.q>0&&JO.A.n!==nD)SON.gota({v:.14,r:.0022,p:.8,t:.12,pos:pFr});nD=JO.A.n;if(on&&y<.010){gl-=dt;if(gl<0){gl=.05+.16*Math.random();SON.golpe('b'+(8+Math.floor(Math.random()*4)),{v:.16+.18*Math.random(),az:.25,pos:pTu})}}
 const p=cam('p',S.p);if(p&&!S.p)SON.golpe('corcho',{v:.42,pos:pTu,t:.05});if(cam('tp',D.tp>=1)&&S.p)SON.golpe('goma',{v:.5,pos:pTu});
 const s=cam('st',S.st);if(s&&S.st)SON.crono(pCr);sCa.pon(CM.dentro()?S.q:0,dt);const to=CM.dentro()&&S.q>=CM.P[S.m].lo()-1e-6;if(cam('tope',to)&&to)SON.golpe('metal',{v:.10,r:1.25,pos:pDe})}
