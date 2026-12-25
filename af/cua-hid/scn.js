/* ================= la escena: mesa y luz ================= */
//@@FILE cua_luz.js
// Eje z: el camino de la luz, del tubo a la red y al ojo. ZS: la cara graduada de la regla; ZV: la varilla del soporte, por delante de ella; ZT: el tubo; YT: centro de su rendija, a la altura de la red; XV: la varilla, respecto del tubo
const ZS=-.262,ZV=ZS+.0202,ZT=ZV+.0262,YT=.335,XV=.283,YU=YT+.1115,YL=YT-.1975,YR=YT-.0220; // YU, YL: ejes de los dos brazos; YR: canto de abajo de la regla
const SCN={get mesa(){return CULUZ.pon('madera')},tbl:{x0:-.470,x1:.800,z0:-.470,z1:.400},ty:.20,tres:1280,piv:()=>[0,ZT,.10,.48],panel:{x:0,y:.055,t:[]}};
