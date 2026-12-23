/* ================= los sonidos de la práctica ================= */
// Un péndulo apenas suena: la esfera corta el aire al pasar por abajo, el hilo cruje un poco entre las placas en cada extremo, la mano la suelta y la para; la nuez de la puerta roza la varilla al correrla y se oye cuando se vuelve a apretar
const pB=()=>V3(0,PUE.position.y,D.f===2?largo()*Math.sin(D.th):0),pN=()=>V3(RX,PUE.position.y+YV,RZ),sAi=SON.soplo(pB,{f:420,q:.7}),sVa=SON.roce(pN,{u:.55,g:.090,f:1900,q:1.0});
function sonar(dt){const L=largo(),on=D.f===2&&!S.pa,v=on?Math.abs(D.w)*L:0;sAi.set(.120*Math.pow(Math.min(1,v/.36),2.2),260+420*Math.min(1,v/.36));sVa.pon(D.l,dt);
 if(cam('sentido',on?Math.sign(D.w):0)&&on&&D.t>.2)SON.golpe('corcho',{v:.018,r:2.3,pos:V3(0,PY,0)});
 const f=D.f;if(cam('fase',f)){if(f===2)SON.golpe('dedo',{v:.10,r:1.5,pos:pB()});else if(f===3)SON.golpe('dedo',{v:.14,r:1.1,pos:pB()});else if(f===1)SON.golpe('dedo',{v:.07,r:1.3,pos:pB()})}
 if(cam('corre',D.l!==S.l)&&D.l===S.l)SON.golpe('metal',{v:.10,r:.95,pos:pN()})}
