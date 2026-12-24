/* ================= los sonidos de la práctica ================= */
// Un péndulo apenas suena: la esfera corta el aire al pasar por abajo, más cuanto mayor es la amplitud; el hilo cruje un poco entre las placas en cada extremo; la mano la suelta y la para; la nuez de la puerta roza la varilla al correrla y se oye cuando se vuelve a apretar
const pB=()=>V3(0,PY-largo()*Math.cos(D.th),largo()*Math.sin(D.th)),pN=()=>V3(RX,PUE.position.y+YV,RZ),sAi=SON.soplo(pB,{f:420,q:.7}),sVa=SON.roce(pN,{u:.55,g:.090,f:1900,q:1.0});
function sonar(dt){const L=largo(),on=D.f===2&&!S.pa,v=on?Math.min(1,Math.abs(D.w)*L/1.15):0;sAi.set(.170*Math.pow(v,1.5),250+480*v);sVa.pon(D.l,dt);
 if(cam('sentido',on?Math.sign(D.w):0)&&on&&D.t>.2)SON.golpe('corcho',{v:.012+.045*Math.min(1,xef()/S.l/.5),r:2.3,pos:V3(0,PY,0)});
 const f=D.f;if(cam('fase',f)){if(f===2)SON.golpe('dedo',{v:.10,r:1.5,pos:pB()});else if(f===1)SON.golpe('dedo',{v:.14,r:1.1,pos:pB()})}
 if(cam('corre',D.l!==S.l)&&D.l===S.l)SON.golpe('metal',{v:.10,r:.95,pos:pN()})}
