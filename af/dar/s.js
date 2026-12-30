/* ================= los sonidos de la práctica ================= */
//@@FILE mue.js
// El grifo llena el depósito, la tubería sopla cuando el agua va en régimen turbulento y el chorro cae en el fregadero o en el vaso, que suena como un vaso que se llena del grifo: mientras se recoge, es lo que más se oye, y lo demás baja (el profesor, 30 dic 2026: no se notaba el cambio)
const pGr=V3(GX,.24,GZ),pDe=V3(TX,YA+.25,0),pTb=V3(BX,YA,0),pSa=V3(XC,-.05,0),pVa=()=>VAS.position,pCr=V3(.060,.015,.120),aGr=SON.agua(pDe),aFr=SON.agua(pSa),aVa=SON.vaso(pVa),sGr=SON.soplo(pGr,{f:4600,q:.6,bl:1}),sTb=SON.soplo(pTb,{f:900,q:.8});
function sonar(dt){const y=D.as?D.y:S.y,gr=D.as?D.ga:D.gr,Q=QD(D.u),q=gr/QMX,h=Math.max(.002,HY-(YA+y)),inV=D.z<.02,ys=YS+.0006+VA.y(S.V),ye=inV?ys:FRG.y,v=Math.sqrt(D.u*D.u+2*G*Math.max(.002,YC-ye)),Re=D.u*LAB.D/1000/NU,ot=inV&&Q>.4?.6:1;
 aGr.set({Q:gr,v:Math.sqrt(.15+2*G*h),L:Math.max(0,YT-(YA+y)),a:RI,k:.85*ot});sGr.set(q>.002?(.006+.014*q)*ot:0,5200-1600*q);sTb.set(.020*ot*sst(2000,3500,Re)*Math.pow(D.u/1.4,2),500+500*D.u);
 aFr.set({Q:inV?(VAP.jet?VAP.q:0):Q,v:inV?1.7:v,k:.9});aVa.set(inV?Q:0,v,Math.max(.006,.145-VA.y(S.V)),.050,.26*(1+.5*Math.exp(-S.V/30)));
 if(cam('vz',D.z===VZ1||D.z===VZ0)&&(D.z===VZ1||D.z===VZ0))SON.golpe('vidrio',{v:.10,r:.85,pos:pVa});
 if(cam('st',S.st)&&S.st)SON.crono(pCr);const to=CM.dentro()&&!S.m&&S.q>=LAB.D-1e-6;if(cam('tope',to)&&to)SON.golpe('tope',{v:.10,pos:pTb})}
