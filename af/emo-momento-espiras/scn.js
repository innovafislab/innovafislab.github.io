/* ================= la escena: mesa y luz ================= */
// En el móvil, donde el montaje puede ir en vertical, la mesa es más honda
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth;
const SCN={tbl:{x0:-.86,x1:.86,z0:HONDA?-.62:-.44,z1:.62},ty:.12,piv:()=>[HEL.g.position.x,HEL.g.position.z,.08,.52]};
