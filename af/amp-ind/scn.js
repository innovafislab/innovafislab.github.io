/* ================= la escena: mesa y luz ================= */
// detrás, el banco elevado (amp_ban.js); en el móvil, la mesa llega más adelante: la escena es alta
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth;
const SCN={bald:{k:[1,1,1]},tbl:{x0:-.66,x1:.66,z0:-.66,z1:HONDA?1.06:.50},ty:.05,piv:()=>TALL?[0,.33,.03,.20]:[.01,.025,.05,.18]};
