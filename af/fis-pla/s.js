/* ================= los sonidos de la práctica ================= */
// Las ruedas del carro ruedan por el aluminio; el plano roza la varilla al levantarlo; cada pesa golpea el fondo de su pozo o la mesa; el gancho del dinamómetro de 5 N tintinea al engancharse
const pCa=()=>CAR.g.getWorldPosition(V3()),pMu=()=>MUP.getWorldPosition(V3()),pGa=()=>CAR.g.localToWorld(V3(0,VC-mm(PLI.vl),0)),
 sRo=SON.roce(pCa,{u:.22,g:.085,f:620,q:.9}),sVa=SON.roce(pMu,{u:55,g:.060,f:1700,q:1.0}),sMu=SON.roce(pCa,{u:.40,g:.020,f:2700,q:1.4}),kP=[0,0,0,0];
function sonar(dt){sRo.pon(D.x,dt);sMu.pon(D.x,dt);sVa.pon(D.al,dt);
 for(let i=0;i<NP;i++){const v=D.a[i],o=kP[i];if(v>=1&&o<1&&o>0){SON.golpe('madera',{v:.13,r:1.35,pos:pCa()});SON.golpe('metal',{v:.05,r:1.7,pos:pCa(),t:.008})}if(v<=0&&o>0)SON.golpe('mesa',{v:.15,r:1.7,pos:PES_[i].g.position});kP[i]=v}
 {const k=D.t5>=.94?1:0;if(cam('eng',k))SON.golpe('metal',{v:.09,r:1.75,pos:pGa()});const m=D.t5<=0?0:1;if(cam('mes',m)&&!m)SON.golpe('plastico',{v:.17,r:1.05,pos:REP.p})}
 if(cam('top',D.x>=XT)&&D.x>=XT)SON.golpe('plastico',{v:.10,r:1.5,pos:pCa()})}
