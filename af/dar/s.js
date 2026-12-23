/* ================= los sonidos de la práctica ================= */
// El grifo llena el depósito, la tubería sopla cuando el agua va en régimen turbulento y el chorro cae en el fregadero o en el vaso, cuyo tono sube según se llena
const pGr=V3(GX,.24,GZ),pDe=V3(TX,YA+.25,0),pTb=V3(BX,YA,0),pSa=V3(XC,-.05,0),pVa=()=>VAS.position,pCr=V3(.060,.015,.120),aGr=SON.agua(pDe),aFr=SON.agua(pSa,{metal:true}),aVa=SON.agua(pVa),sGr=SON.soplo(pGr,{f:4600,q:.6,bl:1}),sTb=SON.soplo(pTb,{f:900,q:.8}),sMn=SON.roce(pGr,{u:900,g:.07,f:900,q:3}),sVa=SON.roce(pVa,{u:.5,g:.13,f:1900}),sCa=SON.roce(pTb,{u:60,g:.05,f:2400});
function sonar(dt){const y=S.y,Q=QD(D.u),q=D.gr/QMX,h=Math.max(.002,HY-(YA+y)),inV=D.z<.02,ys=YS+.0006+VA.y(S.V),ye=inV?ys:FRG.y,v=Math.sqrt(D.u*D.u+2*G*Math.max(.002,YC-ye)),Re=D.u*LAB.D/1000/NU;
 aGr.set({Q:D.gr,v:Math.sqrt(.15+2*G*h),L:Math.max(0,YT-(YA+y)),a:RI,k:.85});sGr.set(q>.002?.006+.014*q:0,5200-1600*q);sMn.pon(D.gr,dt);sTb.set(.020*sst(2000,3500,Re)*Math.pow(D.u/1.4,2),500+500*D.u);
 aFr.set({Q:inV?(VAP.jet?VAP.q:0):Q,v:inV?1.7:v,k:.9});aVa.set({Q:inV?Q:0,v,L:Math.max(.006,.145-VA.y(S.V)),a:.050,k:1});
 sVa.pon(D.z,dt);if(cam('vz',D.z===VZ1||D.z===VZ0)&&(D.z===VZ1||D.z===VZ0))SON.golpe('cristal',{v:.10,r:.9,pos:pVa});
 if(cam('st',S.st)&&S.st)SON.crono(pCr);sCa.pon(MED.on?(S.md==='L'?S.rx:S.q):0,dt);if(cam('tope',MED.on&&S.md!=='L'&&S.q>=LAB.D-1e-6)&&MED.on&&S.q>=LAB.D-1e-6)SON.golpe('metal',{v:.10,r:1.25,pos:pTb})}
