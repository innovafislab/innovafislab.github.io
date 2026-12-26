/* ================= la escena: mesa y luz ================= */
// En el móvil, donde el montaje puede ir en vertical, la mesa es más honda
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth||box.clientHeight>box.clientWidth;
const SCN={lab:{az:[-60,-45]},tomas:1,tbl:{x0:-.70,x1:.70,z0:HONDA?-.60:-.38,z1:.46},ty:.05,piv:()=>[CRB.g.position.x,CRB.g.position.z-.05,.03,.14]};
