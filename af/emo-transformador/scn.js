/* ================= la escena: mesa y luz ================= */
// En el móvil, donde el montaje puede ir en vertical, la mesa es más honda
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth||box.clientHeight>box.clientWidth;
const SCN={tomas:1,tall:400,tbl:{x0:-.66,x1:.66,z0:HONDA?-.56:-.50,z1:HONDA?.66:.46},ty:.05,piv:()=>[NUC.g.position.x,NUC.g.position.z,.03,.18]};
