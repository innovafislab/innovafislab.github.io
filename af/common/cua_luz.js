/* ================= la luz de las prácticas de Cuántica: una mañana despejada ================= */
// La misma ventana y el mismo laboratorio que el resto, pero con sol: la ventana manda más y es cálida, el lado contrario recibe algo más de luz y la mesa es clara. Se ajusta una sola vez, al leer SCN.mesa, antes de que se calcule nada
const CULUZ={hecho:false,mesa:{col:'#c6ae89',alb:[.565,.423,.250]},sol:[1.09,1.01,.91],kf:1.10,kd:2.1,
 pon(){if(this.hecho)return this.mesa;this.hecho=true;for(const k of['g','m'])for(const q of ENVD[k]){const s=q[8]===1,w=s?this.kf:q[0]>.05?this.kd:1.0;for(let i=0;i<3;i++)q[3+i]*=w*(s?this.sol[i]:1)}return this.mesa}};
