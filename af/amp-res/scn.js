/* ================= la escena: mesa y luz ================= */
// En el móvil, donde el montaje va en vertical, la mesa es más honda
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth;
const SCN={tbl:{x0:-.66,x1:.66,z0:HONDA?-.62:-.50,z1:HONDA?.70:.46},ty:.05,piv:()=>[0,-.06,.03,.15],lab:{az:-150}};
