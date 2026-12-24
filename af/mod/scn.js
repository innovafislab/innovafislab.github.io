/* ================= la escena: mesa y luz ================= */
// XP: eje de la polea. El canto derecho del tablero queda donde lo pide la mordaza que la sujeta: la varilla, a 19,2 mm del canto; el eje de la rueda, a 28 mm de la varilla
const XP=.300,XE=XP-.0280-.0192,TH=.030;
const SCN={tbl:{x0:-.66,x1:XE,z0:-.36,z1:.36},edge:{z:.36,t:TH,x:XE},ty:.08,cen:1,piv:[0,0,.02,.15]};
