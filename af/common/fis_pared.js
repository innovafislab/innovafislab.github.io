/* ================= pared de baldosa blanca detrás de la mesa, y el laboratorio en lo demás ================= */
// pared({kb}): se usa en vez de sala(), con lab3d.js y fis_sala2.js delante. Es la baldosa blanca del motor (azulejo, en eng.js), con la sombra del montaje, y el laboratorio a los lados y por detrás. La mesa está contra la pared y el montaje, en el borde de delante: entre los dos queda casi un metro. kb: brillo de la baldosa
// La junta, algo más marcada que en el motor: con esta luz, la baldosa casi llega al blanco y la junta se perdía
const pared=(o={})=>{LAB3.baldosa({k:((o.kb??1)*1.72).toFixed(4),tono:PEL,liso:'tonS(vec3(.632))',cam:[['+.0009*t','+.0012*t'],['(1.-.38*k)','(1.-.62*k)']]});tablero(o)};
