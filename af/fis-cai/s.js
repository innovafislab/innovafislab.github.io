/* ================= los sonidos de la práctica ================= */
// Solo lo que se oye: las teclas del cronómetro, muy flojas, menos la que suelta la bola, que sale en silencio; el golpe seco y apagado de la bola en la plataforma de abajo, más fuerte cuanto más alto cae, y el toque con el que vuelve a quedarse pegada al electroimán. La plataforma se mueve sin ruido
//@@FILE m.js
//@@FILE fis_son.js
muestras(MUESTRAS);
const pBo=()=>BOL.getWorldPosition(V3()),pCr=()=>CRG.localToWorld(V3(-.03,.05,.05));let fA=0;
TEC.toca=(f=>q=>{f(q);if(q!==CRN.T.mar)SON.golpe('tecla',{v:.07,r:.92+.05*(TEC.L.indexOf(q)%4),pos:pCr()})})(TEC.toca);
function sonar(){
 if(cam('nb',D.nb<0)&&D.nb<0&&D.f===1){const v=Math.min(1,D.vi/4);SON.golpe('pa',{v:.07+.23*v,r:1.06-.10*v,pos:pBo()})}
 if(D.f===0&&fA===2)SON.golpe('pesa',{v:.026,r:1.25,pos:pBo()});fA=D.f}
