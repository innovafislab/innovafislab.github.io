/* ================= los sonidos de la práctica ================= */
// Solo lo que se oye: cada pesa, al caer en su pozo o en la mesa, y el toque del gancho del dinamómetro de 5 N al engancharse. El carro rueda sin ruido
//@@FILE m.js
//@@FILE fis_son.js
muestras(MUESTRAS);
const pCa=()=>CAR.g.getWorldPosition(V3()),pGa=()=>CAR.g.localToWorld(V3(0,VC-mm(PLI.vl),0)),kP=[0,0,0,0];
function sonar(){for(let i=0;i<NP;i++){const v=D.a[i],o=kP[i];if(v>=1&&o<1&&o>0){SON.golpe('tabla',{v:.050,r:1.10,pos:pCa()});SON.golpe('pesa',{v:.016,r:1.35,pos:pCa()})}if(v<=0&&o>0)SON.golpe('tabla',{v:.055,r:.95,pos:PES_[i].g.position});kP[i]=v}
 {const c=D.q>=1?1:0,r=D.q>0?1:0;if(cam('cme',c)&&c)SON.golpe('tabla',{v:.050,r:1.05,pos:pCa()});if(cam('cpl',r)&&!r)SON.golpe('tabla',{v:.045,r:1.25,pos:pCa()})}
 const k=D.t5>=.94?1:0;if(cam('eng',k))SON.golpe('pesa',{v:.022,r:1.6,pos:pGa()});const m=D.t5<=0?0:1;if(cam('mes',m)&&!m)SON.golpe('tabla',{v:.045,r:1.2,pos:REP.p})}
