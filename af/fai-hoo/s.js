/* ================= los sonidos de la práctica ================= */
// Solo lo que se oye, con golpes grabados, los mismos que en la ley de Hooke de Física: el toque de una pesa al caer sobre la de abajo o al dejarla en la mesa, y el del tubo al colgarlo. Los pulsadores del cronómetro hacen un clic muy flojo. Ni el muelle ni la mano hacen ruido
//@@FILE ../fis-hoo/m.js
//@@FILE fis_son.js
muestras(MUESTRAS);
clicT=()=>SON.golpe('tecla',{v:.05,r:1.15,pos:CRG.position});
const pMe=V3(.14,0,.04),pNu=V3(0,HA,0),kP=Array(NP).fill(0);
function sonar(){for(let i=0;i<NP;i++){const v=D.a[i],o=kP[i];if(v>=1&&o<1&&o>0)SON.golpe('pesa',{v:.030+.012*D.k,r:(D.k?1.55:1.85)-.03*i,pos:POS.position});if(v<=0&&o>0)SON.golpe('tabla',{v:.040+.015*D.k,r:D.k?1.25:1.45,pos:pMe});kP[i]=v}
 {const b=D.b<=0?0:D.b>=1?2:1;if(cam('ba',b)){if(b===2)SON.golpe('tabla',{v:.045,r:1.25,pos:BAL.g.position});else if(!b)SON.golpe('pesa',{v:.026,r:1.45,pos:pNu})}}
 const s=D.tr,k=s<=0?0:s<.22?1:s<.58?2:s<.88?3:4;if(cam('tr',k)){if(k===2)SON.golpe('tabla',{v:.040,r:1.35,pos:SPO});else if(k===3)SON.golpe('tabla',{v:.060,r:.95,pos:REP[D.ok].p});else if(k===4)SON.golpe('pesa',{v:.028,r:1.45,pos:pNu})}}
//@@FILE met_voz.js
