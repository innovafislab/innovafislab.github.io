/* ================= la escena: mesa y luz ================= */
const SCN={tbl:{x0:-.58,x1:.58,z0:-.47,z1:.33},edge:{z:.33,t:.036},ty:.12,piv:[.02,0,.03,.34],tall:0};
// con la pantalla de pie, la fuente va detrás del péndulo, a la derecha: la mesa es 13 cm más honda para que quepa entera
if(innerHeight>innerWidth)SCN.tbl.z0=-.60;
