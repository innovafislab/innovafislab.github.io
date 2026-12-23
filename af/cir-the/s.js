/* ================= los sonidos de la práctica ================= */
// La fuente zumba muy flojo, al doble de la frecuencia de la red, como cualquier transformador. Lo demás suena cuando se toca: el selector del polímetro, las clavijas, las pinzas y las patillas que entran en la placa
const pFu=()=>SRC.g.position,sFu=SON.zumba(pFu,[.25,1,.12,.42,.06,.22,.03,.12],{fc:900,s:.08});
function sonar(){sFu.set(50,.0075)}
