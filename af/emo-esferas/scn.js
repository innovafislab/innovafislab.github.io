/* ================= la escena: mesa y luz ================= */
// Mesa larga: lo que no se usa en una parte espera a los lados. En el móvil, donde el montaje puede ir en vertical, es más honda
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth||box.clientHeight>box.clientWidth;
const SCN={lab:{az:[-30,-45]},tomas:1,tbl:{x0:-1.30,x1:1.40,z0:HONDA?-.74:-.50,z1:.60},ty:.12,piv:()=>{const e=S.part?CAV:ESM[S.sel];return [e.g.position.x,e.g.position.z,.06,.30]}};
