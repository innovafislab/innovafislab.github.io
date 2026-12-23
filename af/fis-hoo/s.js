/* ================= los sonidos de la práctica ================= */
// Las pesas tintinean al caer unas sobre otras y suenan en la mesa al dejarlas; el gancho roza la nuez; el tubo se posa en la mesa; al oscilar, la varilla roza apenas el tapón de abajo; el cronómetro pita al arrancar y al pararse
const pPo=()=>POS.position,pMe=V3(.14,0,.04),pNu=V3(0,HA,0),sVa=SON.roce(()=>V3(0,HA-HT.yb,0),{u:.30,g:.030,f:2600,q:1.1}),kP=[0,0,0,0,0,0,0,0];
function sonar(dt){sVa.pon(D.tr?0:D.x,D.tr?0:dt);
 for(let i=0;i<NP;i++){const v=D.a[i],o=kP[i];if(v>=1&&o<1&&o>0)SON.golpe('metal',{v:.12+.05*D.k,r:(D.k?1.45:1.75)-.05*i,pos:pPo()});if(v<=0&&o>0)SON.golpe('mesa',{v:.10+.04*D.k,r:D.k?1.9:2.3,pos:pMe});kP[i]=v}
 const s=D.tr,k=s<=0?0:s<.12?1:s<.22?2:s<.58?3:s<.88?4:5;if(cam('tr',k)){if(k===1)SON.golpe('metal',{v:.09,r:1.5,pos:pPo()});else if(k===2)SON.golpe('mesa',{v:.10,r:2.2,pos:SPO});else if(k===3)SON.golpe('metal',{v:.12,r:1.0,pos:pNu});else if(k===4)SON.golpe('plastico',{v:.20,r:1.1,pos:REP[D.ok].p});else if(k===5)SON.golpe('metal',{v:.13,r:1.05,pos:pNu});else if(k===0)SON.golpe('metal',{v:.08,r:1.6,pos:pPo()})}
 if(cam('on',D.on)&&S.p&&S.r)SON.golpe('pitido',{v:.10,pos:CRG.position})}
