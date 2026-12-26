/* ================= la escena: mesa y luz ================= */
// En el móvil, donde el montaje puede ir en vertical, la mesa es más honda
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth||box.clientHeight>box.clientWidth;
const SCN={tomas:1,tbl:{x0:-.86,x1:.86,z0:HONDA?-.64:-.44,z1:.52},ty:.06,piv:()=>[PIE.g.position.x,PIE.g.position.z,.04,.20]};
