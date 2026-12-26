/* ================= la escena: mesa y luz ================= */
// En el móvil, donde el montaje va en vertical, la mesa es más honda
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth;
const SCN={bald:{k:[1,1,1]},tbl:{x0:-.72,x1:.72,z0:HONDA?-.66:-.52,z1:HONDA?.74:.52},ty:.05,piv:()=>[0,-.06,.13,.06]};
