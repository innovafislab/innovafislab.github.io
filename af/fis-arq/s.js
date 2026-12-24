/* ================= los sonidos de la práctica ================= */
// Solo lo que se oye: la gota que da la esfera, o la pila de pesas, al tocar el agua, y las que caen al sacarla; una pesa al caer sobre las otras; el gancho, al colgar algo. El brazo, el dinamómetro y el calibre no hacen ruido
//@@FILE m.js
//@@FILE fis_son.js
muestras(MUESTRAS);
const pPa=GPA.position,pBr=()=>V3(0,D.h-DT.g,0);let vE=0;const kP=[0,0,0,0,0];
function sonar(dt){const es=D.k<4,a=es?rad(D.k):0,y=es?D.y0:D.y1,moj=!D.tr&&D.z-a<y,vz=dt>0?Math.abs(D.z-(D.zs??D.z))/dt:0,ag=()=>V3(0,y,0);D.zs=D.z;vE+=((D.tr?0:vz)-vE)*.4;
 if(cam('moj',moj)&&!D.tr){const f=Math.min(1,vE/.30);if(moj){SON.gota({v:.05+.20*f,r:es?.0030:.0022,p:1,pos:ag()});SON.gota({v:.03+.10*f,r:.0018,p:1,t:.06,pos:ag()})}else for(let i=0;i<3;i++)SON.gota({v:.035+.015*i,r:.0016+.0003*i,p:1,t:.10+.24*i*i*.6,pos:ag()})}
 // lo que se descuelga, se deja en el paño y se cuelga
 const s=D.tr,cp=D.op!==D.tp,k=s<=0?0:cp?(s<.38?1:s<.98?2:3):(s<.70?1:2);if(cam('tr',k)){if(k===2)SON.golpe('tabla',{v:.030,r:.80,pos:pPa});else if(k===0)SON.golpe('pesa',{v:.018,r:1.5,pos:pBr()})}
 for(let i=0;i<NP;i++){const v=D.a[i],o=kP[i];if(v>=1&&o<1&&o>0)SON.golpe('pesa',{v:.034,r:1.6-.04*i,pos:V3(0,D.h-.4,0)});if(v<=0&&o>0)SON.golpe('tabla',{v:.030,r:1.05,pos:pPa});kP[i]=v}}
