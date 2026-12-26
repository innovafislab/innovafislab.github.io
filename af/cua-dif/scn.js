/* ================= la escena: mesa y luz ================= */
//@@FILE cua_luz.js
// Dónde va cada cosa: la fuente, a la izquierda; el soporte del tubo, a la derecha, con la pantalla hacia quien mide; el calibre, tumbado en la mesa, delante. S: pantalla grande; T: móvil de pie. [x, z, giro]
const LAD={S:{hol:[.1950,.0480,-.17],fue:[-.0980,-.0700,.16],cal:[-.1500,.1200,.07]},T:{hol:[.1800,.0420,.34],fue:[-.0900,-.0760,.20],cal:[.1180,.2300,.56]}},LD=()=>LAD[TALL?'T':'S'];
const SCN={get mesa(){return CULUZ.pon()},tbl:{x0:-.330,x1:.420,z0:-.340,z1:.420},ty:.10,tres:1280,fm:[72,220],piv:()=>[LD().hol[0],.145,LD().hol[1],.30],pared:{t:[[-.72,.196]]}};
