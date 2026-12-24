/* ================= la escena: mesa y luz ================= */
//@@FILE cua_luz.js
// HOX, HOZ, HOA: sitio y giro del soporte del tubo (la pantalla mira hacia delante y un poco a la izquierda); FUX, FUZ, FUA: los de la fuente; CAX, CAZ: el calibre, tumbado en la mesa
const HOX=-.1050,HOZ=.0300,HOA=-.42,FUX=.1880,FUZ=-.0700,FUA=-.16,CAX=.0300,CAZ=.1050;
const SCN={az:.80,get mesa(){return CULUZ.pon()},tbl:{x0:-.330,x1:.420,z0:-.340,z1:.420},ty:.10,tres:1280,piv:()=>[HOX,.145,HOZ,.30]};
