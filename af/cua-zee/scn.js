/* ================= la escena: mesa y luz ================= */
//@@FILE cua_luz.js
// Eje x: el banco. La luz va hacia −x, como en el laboratorio: la lámpara y el imán, a la derecha de quien mira. XS: de milímetros contados desde el extremo de la lámpara a la x de la escena
const XS=s=>(500-s)/1000,XIM=XS(106),XL1=XS(227),XFP=XS(410),XL2=XS(579),XPO=XS(700),XL3=XS(927),XCA=XS(971); // imán, lente 1, interferómetro, lente 2, polarizador, lente 3 y cámara
// Delante, a todo lo ancho, el banco; detrás, por encima de él, el monitor; y, al fondo, la fuente de la lámpara y el miniordenador, que no hay que tocar. psu, mon, pc y pot: la fuente, el monitor, el ordenador y el polarizador cuando está en la mesa. [x, z, giro]
const LAY={S:{psu:[.372,-.470,.30],mon:[-.170,-.420,.26],pc:[-.480,-.270,.30],pot:[.055,.135,2.147]},T:{psu:[.150,-.350,.50],mon:[-.285,-.370,.40],pc:[-.500,-.215,.55],pot:[.055,.135,2.147]}},LY=()=>LAY[TALL?'T':'S'];
const SCN={get mesa(){return CULUZ.pon()},tbl:{x0:-.700,x1:.880,z0:-.830,z1:matchMedia('(pointer:coarse)').matches?.84:.225},ty:.16,tres:1280,fn0:.004,fr0:.022,piv:()=>[0,0,.12,.32],pared:{t:[[.085,.196]]}};
