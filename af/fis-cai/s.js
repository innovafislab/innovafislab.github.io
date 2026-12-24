/* ================= los sonidos de la práctica ================= */
// Solo lo que se oye: la tecla del cronómetro, muy floja; el golpe seco y apagado de la bola en la plataforma de abajo, más fuerte cuanto más alto cae, y el toque con el que vuelve a quedarse pegada al electroimán. La plataforma se mueve sin ruido
//@@FILE m.js
//@@FILE fis_son.js
muestras(MUESTRAS);
const pBo=()=>BOL.getWorldPosition(V3()),pCr=()=>CRG.localToWorld(V3(-.03,.05,.05));let fA=0;
function sonar(){for(const [k,r] of[['km',1.05],['kc',.92]]){const o=D[k]>.5;if(cam(k,o)&&o)SON.golpe('tecla',{v:.07,r,pos:pCr()})}
 if(cam('nb',D.nb<0)&&D.nb<0&&D.f===1){const v=Math.min(1,D.vi/4);SON.golpe('pa',{v:.07+.23*v,r:1.06-.10*v,pos:pBo()})}
 if(D.f===0&&fA===2)SON.golpe('pesa',{v:.026,r:1.25,pos:pBo()});fA=D.f}
