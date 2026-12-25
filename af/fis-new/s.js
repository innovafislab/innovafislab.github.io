/* ================= los sonidos de la práctica ================= */
// Solo lo que se oye: el pestillo, que sube al apretar el émbolo y baja al soltarlo; las pesas, que dan en el suelo, y el carrito, que llega al tope, corcho contra corcho. El carrito rueda sin ruido y el cronómetro no pita: solo se oye, muy flojo, el clic de sus pulsadores
//@@FILE m.js
//@@FILE fis_son.js
muestras(MUESTRAS);
clicT=()=>SON.golpe('tecla',{v:.06,pos:TMG.getWorldPosition(V3())});
const pDi=()=>DIS.g.getWorldPosition(V3()),pPe=()=>MAS.getWorldPosition(V3()),pTo=()=>MO.localToWorld(V3(mm(TPN.x-TBO),mm(NEW.yc+22),0));
function sonar(){
 if(cam('pasa',D.pn>.5)&&D.pn>.5)SON.golpe('pestillo',{v:.10,r:.95,pos:pDi()});
 if(cam('baja',D.pn<.1)&&D.pn<.1)SON.golpe('pestillo',{v:.05,r:.78,pos:pDi()});
 {const o=D.f===1&&D.d>=PM_.Ds;if(cam('suelo',o)&&o){const p=pPe();SON.golpe('pesa',{v:.10,r:1,pos:p});SON.golpe('suelo',{v:.09,pos:p});SON.golpe('pesa',{v:.030,r:1.22,pos:p,t:.075});SON.golpe('pesa',{v:.012,r:1.35,pos:p,t:.13})}}
 {const o=D.f===1&&D.d>=PM_.Dt;if(cam('tope',o)&&o){const q=Math.min(1,D.L.vf/1.2),p=pTo();SON.golpe('madera',{v:.15*q,r:.62,pos:p});SON.golpe('goma',{v:.09*q,r:1.15,pos:p})}}}
