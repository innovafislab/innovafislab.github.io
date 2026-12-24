/* ================= los sonidos de la práctica ================= */
// Cada gota suena al llegar: en el agua de la bandeja o dentro de la probeta, que es un tubo cerrado cuyo tono sube según se llena. Cuando el agua sale en un hilo, el sonido es continuo
const pGr=V3(GX,.24,GZ),pDe=V3(TX,YO+.2,0),pFr=V3(XFM,-.10,ZFM),pPr=()=>PRG.position,pBa=V3(XE,.007,.01),pCr=V3(XE-.128,.015,.108),aGr=SON.agua(pDe),aFr=SON.agua(pFr,{metal:true}),aPr=SON.agua(pPr),aBa=SON.agua(pBa),sGr=SON.soplo(pGr,{f:4200,q:.6,bl:1}),sMn=SON.roce(pGr,{u:2.2,g:.09,f:900,q:3}),sPa=SON.roce(pDe,{u:3,g:.12,f:1300,q:3}),sPr=SON.roce(pPr,{u:.5,g:.12,f:2100}),sRg=SON.roce(pBa,{u:120,g:.05,f:1700});
let nG=-1,nD=0,gl=0;
function sonar(dt){const y=D.as?D.y:S.y,Q=CM.u[0]>0?0:caudal(y)*1e6,h=Math.max(.002,HY-(YO+y)),L=Math.max(0,YT-(YO+y)),inP=D.z<.004,lp=Math.max(.004,PRH-PR.y(S.V));
 aGr.set({Q:141*Math.pow(D.gr,1.6),v:Math.sqrt(.15+2*G*h),L,a:RI,k:.95});sGr.set(.018*Math.pow(D.gr,.7)*(D.gr<.35?1.4:1),5200-2000*D.gr);sMn.pon(D.gr,dt);
 aFr.set({Q:JD.jet?JD.q:0,v:Math.sqrt(Math.pow(D.qv/88,2)+2*G*(JD.p.y-YP0)),k:.9});if(!JD.jet&&JD.A.n!==nD&&JD.q>0)SON.gota({v:.14,r:.0022,p:.8,t:.1,pos:pFr});nD=JD.A.n;
 if(D.qv>1&&y<YMN+.0075){gl-=dt;if(gl<0){gl=.06+.17*Math.random();SON.golpe('b'+(8+Math.floor(Math.random()*4)),{v:.14+.16*Math.random(),az:.25,pos:pDe})}} // al final entra aire por la llave y gorgotea
 sPa.pon(D.pa,dt);if(cam('pa',D.pa<=0||D.pa>=1)&&(D.pa<=0||D.pa>=1))SON.golpe('plastico',{v:.22,r:.8,pos:pDe});
 aPr.set({Q:D.jet&&inP&&S.V<VPR?Q:0,v:1.4,L:lp,a:.0095,k:1.3});aBa.set({Q:D.jet&&(!inP||S.V>=VPR)?Q:0,v:1.7,k:1.2});
 if(!D.jet&&GOT.n!==nG){if(nG>=0&&Q>.02){const hf=PB.y-(inP?PRY+PR.y(S.V):.0072),t=Math.max(0,Math.sqrt(2*hf/G)-dt/2);if(inP)SON.gota({v:.13,r:.0018,t,a:aPr});else SON.gota({v:.16,r:.0021,p:.9,t,pos:pBa})}nG=GOT.n}else nG=GOT.n;
 sPr.pon(D.z+D.px,dt);if(cam('pz',D.z===PZ1||D.z===PZ0)&&(D.z===PZ1||D.z===PZ0))SON.golpe('cristal',{v:.07,r:1.3,pos:pPr});
 if(cam('st',S.st)&&S.st)SON.crono(pCr);sRg.pon(CM.dentro()?S.rx:0,dt)}
