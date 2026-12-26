/* ================= la escena: mesa y luz ================= */
// En el móvil, donde el montaje puede ir en vertical, la mesa es más honda
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth||box.clientHeight>box.clientWidth;
const SCN={tomas:1,tbl:{x0:-.90,x1:.90,z0:HONDA?-.80:-.66,z1:HONDA?.66:.54},ty:.10,piv:()=>[IMA.g.position.x,IMA.g.position.z,.06,.24]};

