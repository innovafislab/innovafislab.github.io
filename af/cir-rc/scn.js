/* ================= la escena: mesa y luz ================= */
// En el móvil, donde el montaje va en vertical, la mesa es más honda
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth;
const SCN={tall:400,tbl:{x0:-.66,x1:.66,z0:HONDA?-.46:-.36,z1:HONDA?.70:.46},ty:.05,piv:()=>[OS.g.position.x,OS.g.position.z,.02,.14]};
