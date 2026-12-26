/* ================= la escena: mesa y luz ================= */
// En el móvil, donde el montaje va en vertical, la mesa es más honda
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth||box.clientHeight>box.clientWidth;
const SCN={tbl:{x0:-.74,x1:.74,z0:HONDA?-.72:-.64,z1:HONDA?.94:.60},ty:.08,piv:()=>[BOB?BOB.g.position.x:0,BOB?BOB.g.position.z:0,.02,.40],lab:{az:[-104,-45]}};
