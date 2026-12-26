/* ================= la escena: mesa y luz ================= */
// En el móvil, donde el montaje puede ir en vertical, la mesa es más honda
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth||box.clientHeight>box.clientWidth;
const SCN={tomas:1,tbl:{x0:-.86,x1:.86,z0:HONDA?-.72:-.42,z1:HONDA?.72:.86},ty:.04,piv:()=>{const p=hacia(CUR.W,0,0,0);return [p.x,p.z,.02,.10]}};
