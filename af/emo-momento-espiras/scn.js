/* ================= la escena: mesa y luz ================= */
// En el móvil, donde el montaje puede ir en vertical, la mesa es más honda
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth||box.clientHeight>box.clientWidth;
const SCN={tomas:1,tbl:{x0:-1.16,x1:1.06,z0:HONDA?-.66:-.56,z1:.68},ty:.12,piv:()=>[HEL.g.position.x,HEL.g.position.z,.08,.52]};
