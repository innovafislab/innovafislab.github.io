/* ================= los sonidos de la práctica ================= */
// El agua chapotea al entrar y salir la esfera o las pesas; la nuez roza la varilla; una pesa que cae sobre las otras tintinea; el vidrio resbala por la mesa al cambiar de recipiente; el calibre toca la esfera
const pAg=()=>V3(0,D.k<4?.08:PR.y(75),0),pBr=()=>V3(-.05,D.h,0),pPa=GPA.position,aVa=SON.agua(V3(0,.08,0),{fc:5200}),aPr=SON.agua(V3(0,.15,0),{fc:6400}),sBr=SON.roce(pBr,{u:.26,g:.080,f:1500,q:1.6}),sVi=SON.roce(V3(.07,.01,-.07),{u:.30,g:.060,f:900,q:1.1}),sCa=SON.roce(V3(0,.1,.1),{u:60,g:.05,f:2400});
let vE=0;const kP=[0,0,0,0,0];
function sonar(dt){const es=D.k<4,a=es?rad(D.k):0,b=es?a:hPila(enP2()),y=es?D.y0:D.y1,moj=!D.tr&&D.z-a<y,su=!D.tr&&D.z+b<y,f=cl((y-D.z+a)/(a+b),0,1),vz=dt>0?Math.abs(D.z-(D.zs??D.z))/dt:0;D.zs=D.z;vE+=((D.tr?0:vz)-vE)*.4;
 // cuanto más cortada está la superficie, más chapotea
 const c=moj&&!su?Math.sqrt(Math.max(0,4*f*(1-f))):0,q=c*Math.min(1,vE/.12);(es?aVa:aPr).set({Q:q>.04?(es?9:5)*q:0,v:.9,L:Math.max(.01,(es?VH:PR.h)-y),a:es?.0445:.0138,k:.8});(es?aPr:aVa).set({Q:0,v:.9,L:.05,a:.03,k:.8});
 const m=cam('moj',moj);if(m&&!D.tr&&moj){SON.gota({v:.10+.8*Math.min(.5,vE),r:es?.0030:.0022,p:1,pos:pAg(),a:es?aVa:aPr});SON.gota({v:.08+.4*Math.min(.5,vE),r:.0018,p:1,t:.06,a:es?aVa:aPr})}
 if(m&&!D.tr&&!moj&&!S.u)for(let i=0;i<3;i++)SON.gota({v:.05+.03*i,r:.0016+.0003*i,p:1,t:.10+.24*i*i*.6,a:es?aVa:aPr});
 sBr.pon(D.h,dt);
 // lo que se descuelga, se deja y se cuelga
 const s=D.tr,cp=D.op!==D.tp,k=s<=0?0:cp?(s<.38?1:s<.98?2:3):(s<.70?1:2);if(cam('tr',k)){if(k===1)SON.golpe('metal',{v:.10,r:1.25,pos:pBr()});else if(k===2){SON.golpe(D.ok<4?'mesa':'metal',{v:D.ok<4?.16+.03*D.ok:.14,r:D.ok<4?1.5:1.1,pos:pPa})}else if(k===0)SON.golpe('metal',{v:.12,r:1.1,pos:pBr()})}
 sVi.pon(s&&cp?PR.g.position.x+PR.g.position.z:0,s&&cp&&s>.31&&s<.65?dt:0);
 for(let i=0;i<NP;i++){const v=D.a[i],o=kP[i];if(v>=1&&o<1&&o>0)SON.golpe('metal',{v:.17,r:1.45-.05*i,pos:V3(0,D.h-.4,0)});if(v<=0&&o>0)SON.golpe('mesa',{v:.13,r:1.9,pos:pPa});kP[i]=v}
 sCa.pon(MED.on?D.q:0,MED.on&&D.cq>0&&D.cq<1?dt:0);{const o=MED.on&&D.cq>=1;if(cam('cal',o)&&o)SON.golpe('metal',{v:.10,r:1.3,pos:V3(0,.1,.1)})}}
