/* ================= la escena: mesa y luz ================= */
// En el móvil, donde el montaje puede ir en vertical, la mesa es más honda
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth||box.clientHeight>box.clientWidth;
const SCN={tomas:1,tbl:{x0:-.74,x1:.74,z0:HONDA?-1.04:-.58,z1:HONDA?.80:.48},ty:.05,piv:()=>[HEL.g.position.x,HEL.g.position.z,.04,.26]};
