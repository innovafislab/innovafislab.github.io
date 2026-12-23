//@@FILE tfe_sol.js
// Como en el laboratorio: la mesa acaba por delante justo detrás del cilindro y, por la derecha, junto al cojinete; el cilindro, la manivela y la pesa quedan fuera de ella
const ZF=-.0790,TH=.034,X1=.1015;
const SCN={tbl:{x0:-.90,x1:X1,z0:-.50,z1:ZF},edge:{z:ZF,t:TH},ty:.10,piv:[-.01,.0,-.06,.40],tall:470,get mesa(){SOL();return MHAYA},haya:{},suelo:['.62','.60','.58']};
