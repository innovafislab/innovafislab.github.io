/* ================= la vista: siempre nítida ================= */
// Aquí no hay profundidad de campo, ni mezcla de fotogramas, ni cambios de resolución: lo que se ve moviéndose es lo mismo que se ve quieto. (AFI y RF: nombres que usan otras partes del motor)
const AFI={on:false,ok:true,k:-1,w:false,sinT:true,reset(){},step(){return false},anda(){drawView(CAM,null)}},RF={v:0,hide:[]};
function enfoca(){}
// antes de dibujar la escena, la sombra se pone al día si algo se ha movido; si es algo grande, la luz del ambiente se rehará cuando no se esté tocando nada
function reflejo(){if(SOM.mira()===2&&BAKE.done&&!BAKE.sin)BAKE.request(520)}
// el fondo se pinta el último, solo donde no hay nada delante
FON.renderOrder=100;FON.material.depthTest=true;
// tornillos: de lejos, una cabeza lisa
{const q=lathe([[1,0],[1,.10],[.86,.38],[0,.46]],.0001,9);for(const k in G_TOR)G_TOR[k].lo=q.lo.clone()}
// una vista de la escena: elige la malla de cada cuerpo, pone la sombra al día y dibuja (en wet.js, lo mismo para el motor común)
drawView=(f=>function(cam,q,mk=1,wk=64,seg=false){const H=(q?q.h:box.clientHeight)*R3.getPixelRatio();cam.updateMatrixWorld();if(cam.isOrthographicCamera){const s=(cam.top-cam.bottom)/H;lodea(cam.position,()=>s)}else{const k=2*Math.tan(cam.fov*Math.PI/360)/H;lodea(cam.position,d=>k*d)}return f(cam,q,mk,wk,seg)})(drawView);
