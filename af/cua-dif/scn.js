/* ================= la escena: mesa y luz ================= */
//@@FILE cua_luz.js
// HOX, HOZ, HOA: sitio y giro del soporte del tubo (la pantalla mira a quien mide, para verla de frente); FUX, FUZ, FUA: los de la fuente; CAQ: el calibre, tumbado en la mesa ([x, z, giro]; en el móvil de pie, delante del soporte, para que lo demás quepa más grande)
const HOX=-.1050,HOZ=.0300,HOA=-.17,FUX=.1880,FUZ=-.0700,FUA=-.16,CAQ=()=>TALL?[-.1920,.1850,-.56]:[.0300,.1050,-.10];
const SCN={get mesa(){return CULUZ.pon('madera')},tbl:{x0:-.330,x1:.420,z0:-.340,z1:.420},ty:.10,tres:1280,piv:()=>[HOX,.145,HOZ,.30],panel:{t:[[-.72,.196]]}};
