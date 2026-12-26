/* ================= la escena: mesa y luz ================= */
// En el móvil, donde el montaje va en vertical, la mesa es más honda
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth;
const SCN={bald:{k:[1,1,1]},tbl:{x0:-.76,x1:.76,z0:HONDA?-.82:-.50,z1:HONDA?.86:.70},ty:.05,piv:()=>[BOB?BOB.g.position.x:0,BOB?BOB.g.position.z:0,.02,.26]};
