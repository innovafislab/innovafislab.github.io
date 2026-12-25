/* ================= la escena: mesa y luz ================= */
// en el móvil, la mesa llega más adelante: la escena es alta
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth;
const SCN={tbl:{x0:-.66,x1:.66,z0:-.66,z1:HONDA?.80:.66},ty:.05,piv:()=>TALL?[0,.02,.03,.20]:[.01,.10,.05,.18]};
