/* ================= los sonidos de la práctica ================= */
// La tecla del cronómetro; el electroimán, que suelta la bola con un chasquido; la bola, que golpea la tapa de la plataforma de abajo, más fuerte cuanto más alto cae, y da un par de botes; y la plataforma, que roza la columna al moverla
const pBo=()=>BOL.getWorldPosition(V3()),pPl=()=>PUP.localToWorld(V3(0,.009,0)),pCr=()=>CRG.localToWorld(V3(-.03,.05,.05)),sPl=SON.roce(pPl,{u:.30,g:.075,f:1050,q:.8});let nbA=0,fA=0;
function sonar(dt){sPl.pon(D.s,dt);
 if(cam('km',D.km>.5)&&D.km>.5)SON.golpe('clic',{v:.10,r:1.1,pos:pCr()});if(cam('kc',D.kc>.5)&&D.kc>.5)SON.golpe('clic',{v:.10,r:.95,pos:pCr()});
 if(D.f===1&&fA!==1)SON.golpe('rele',{v:.12,r:1.25,pos:pPl()});if(D.f===0&&fA===2)SON.golpe('metal',{v:.10,r:1.35,pos:pPl()});fA=D.f;
 const n=D.f===1?(D.nb<0?99:D.nb):0;if(n>nbA&&n<99){const v=Math.min(1,D.vi/4);SON.golpe('plastico',{v:.05+.16*v,r:.95,pos:pBo()});SON.golpe('metal',{v:.02+.10*v,r:1.55,pos:pBo(),t:.002})}nbA=n}
