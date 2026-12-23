/* ================= la escena: mesa y luz ================= */
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth;
const SCN={tbl:{x0:-.62,x1:.62,z0:HONDA?-.50:-.44,z1:HONDA?.50:.42},ty:.03,piv:()=>[OSC.g.position.x,OSC.g.position.z,.02,.14]};
