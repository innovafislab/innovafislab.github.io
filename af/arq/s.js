/* ================= los sonidos de la práctica ================= */
// El agua chapotea según lo deprisa que entra o sale la esfera; al tocar el fondo, suena el vidrio; al dejarla en su base, la madera.
const pVa=V3(0,.08,0),pEs=()=>ESF[D.e].g.position,pBr=()=>V3(-.05,D.h,0),pMe=V3(.24,.03,.02),aVa=SON.agua(pVa,{fc:5200}),sBr=SON.roce(pBr,{u:.26,g:.085,f:1500,q:1.6}),sCa=SON.roce(pMe,{u:60,g:.05,f:2400});
let vE=0;
function sonar(dt){const r=rad(D.e),dn=D.z-r-D.y,moj=!D.tr&&dn<0,su=!D.tr&&D.z+r<D.y,f=cl((D.y-D.z+r)/(2*r),0,1),vz=dt>0?Math.abs(D.z-(D.zs??D.z))/dt:0;D.zs=D.z;vE+=(vz-vE)*.4;
 // cuanto más corta de agua está la superficie, más chapotea
 const c=moj&&!su?Math.sqrt(Math.max(0,4*f*(1-f))):0;aVa.set({Q:c*Math.min(1,vE/.20)>.03?14*c*Math.min(1,vE/.20):0,v:1.0,L:Math.max(.01,VH-D.y),a:.0445,k:.8});
 const m=cam('moj',moj);if(m&&!D.tr){if(moj){SON.gota({v:.10+.9*Math.min(.5,vE),r:.0036,p:1,pos:pVa,a:aVa});SON.gota({v:.08+.5*Math.min(.5,vE),r:.0022,p:1,t:.05,a:aVa})}}
 sBr.pon(D.h,dt);
 const fo=!D.tr&&D.z-r<=.0024+.0002;if(cam('fondo',fo)&&fo)SON.golpe('cristal',{v:.06+.03*Math.min(1,D.e/3),r:.62,fc:1800,pos:pVa});
 const to=!D.tr&&D.x>=XMX-1e-6;if(cam('tope',to)&&to)SON.golpe('metal',{v:.12,r:.8,pos:pBr});
 // cambio de esfera o de dinamómetro: se descuelga, se deja en su sitio y se cuelga la otra
 const s=D.tr,ca=D.oe!==D.te,cd=D.od!==D.td,k=s<=0?0:s<.72?1:2;if(cam('tr',k)){if(k===1)SON.golpe('metal',{v:.13,r:1.2,pos:pBr});else if(k===2){if(ca)SON.golpe('madera',{v:.22+.07*D.oe,r:1.15-.06*D.oe,pos:()=>WH[D.oe]});if(cd){SON.golpe('mesa',{v:.20,r:1.7,pos:pMe});SON.golpe('plastico',{v:.16,r:.8,pos:pMe})}}else SON.golpe('metal',{v:.15,r:1.05,pos:pBr})}
 sCa.pon(CM.dentro()?S.q:0,dt);{const o=CM.dentro()&&S.q<=LAB.D[S.m]+1e-6;if(cam('cal',o)&&o)SON.golpe('metal',{v:.10,r:1.25,pos:pMe})}}
