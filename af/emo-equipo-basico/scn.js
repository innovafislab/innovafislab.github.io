/* ================= la escena: mesa y luz ================= */
// En el móvil, donde el polímetro va delante de los otros aparatos, la mesa es más honda
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth||box.clientHeight>box.clientWidth;
const SCN={tomas:1,tbl:{x0:-.86,x1:.86,z0:HONDA?-.60:-.56,z1:HONDA?.60:.50},ty:.10,piv:()=>[OSC.g.position.x,OSC.g.position.z,.05,.21]};
