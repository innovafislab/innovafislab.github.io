/* ================= los sonidos de la práctica ================= */
const pCr=()=>CRG.position,pPe=()=>POR.g.position;
function sonar(){const c=cam('con',D.con);if(c)SON.crono(pCr);
 const m=cam('mo',D.mo?D.mo.j+'|'+D.mo.s:'');if(m&&m[0]){const [j,s]=m[0].split('|');if(+s>0){SON.golpe('metal',{v:.16,r:+j===2?1.55:1.30,pos:pPe})}else{SON.golpe('metal',{v:.07,r:1.7,pos:PES[+j].s});SON.golpe('mesa',{v:.16,r:1.25,pos:PES[+j].s})}}
 const e=cam('e',D.e);if(e&&D.e===1)SON.golpe('dedo',{v:.10,pos:()=>ORO[0].g.position})}
