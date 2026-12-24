/* ================= la escena: mesa y luz ================= */
//@@FILE cua_luz.js
// Eje x: el banco. La luz va hacia −x, como en el laboratorio: la lámpara y el imán, a la derecha de quien mira. XS: de milímetros contados desde el extremo de la lámpara a la x de la escena
const XS=s=>(500-s)/1000,XIM=XS(106),XL1=XS(227),XFP=XS(410),XL2=XS(579),XPO=XS(700),XL3=XS(927),XCA=XS(971); // imán, lente 1, interferómetro, lente 2, polarizador, lente 3 y cámara
const PSX=.606,PSZ=-.092,PSA=.52,ORX=-.165,ORZ=-.205,ORA=.44,POT=[-.130,.206,.30]; // la fuente, el ordenador y el polarizador cuando está en la mesa: [x, z, giro]
const SCN={az:.80,get mesa(){return CULUZ.pon()},tbl:{x0:-.680,x1:.880,z0:-.660,z1:.330},ty:.16,tres:1280,fn0:.004,fr0:.022,piv:()=>[0,0,.12,.32]};
