/* ================= la escena: mesa y luz ================= */
//@@FILE tfe_sol.js
// La mesa acaba por la derecha en X1: el cilindro, la manivela y la pesa quedan fuera de ella, como en la figura del guion
const ZF=.052,TH=.034,X1=-.062;
const SCN={tbl:{x0:-.60,x1:X1,z0:-.36,z1:ZF},edge:{z:ZF,t:TH},ty:.10,piv:[-.06,.02,-.06,.40],tall:470,get mesa(){SOL();return MHAYA},haya:{},suelo:['.62','.60','.58']};
