/* ================= la vista: siempre nítida ================= */
// Aquí no hay profundidad de campo, ni mezcla de fotogramas, ni cambios de resolución: lo que se ve moviéndose es lo mismo que se ve quieto. (AFI y RF: nombres que usan otras partes del motor)
const AFI={on:false,ok:true,k:-1,w:false,sinT:true,reset(){},step(){return false},anda(){drawView(CAM,null)}},RF={v:0,hide:[]};
function enfoca(){}
// antes de dibujar la escena, la sombra se pone al día si algo se ha movido; si es algo grande, la luz del ambiente se rehará cuando no se esté tocando nada
function reflejo(){if(SOM.mira()===2&&BAKE.done&&!BAKE.sin)BAKE.request(520)}
// el fondo se pinta el último, solo donde no hay nada delante
FON.renderOrder=100;FON.material.depthTest=true;
