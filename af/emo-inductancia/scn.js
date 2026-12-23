/* ================= la escena: mesa y luz ================= */
// En el móvil, donde el montaje puede ir en vertical, la mesa es más honda
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth;
const SCN={tbl:{x0:-.74,x1:.74,z0:HONDA?-.58:-.46,z1:HONDA?.50:.46},ty:.05,piv:()=>[EXC.g.position.x-.09,EXC.g.position.z,.03,.16]};
