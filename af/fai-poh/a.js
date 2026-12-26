/* ================= el montaje: el mismo péndulo que en Mecánica Clásica (af/mec-poh/a.js) ================= */
// Los valores salen del código de FAI: T0, periodo propio (s); g0, g4, g6 y g8, ritmo de amortiguamiento con cada tensión del freno (1/s); i4, i6, i8, corriente del freno (A). td y z0 colocan el disco del motor, que aquí no se usa: está girado hasta que la flecha en reposo marca cero
COD.q=()=>Object.assign({td:.64,z0:.325},COD.ini('pohl'));
//@@FILE ../mec-poh/a.js
// el motor no se conecta: sus dos cables, fuera
for(const k of['mr','ma']){SC.remove(CAB[k].c.B.g,CAB[k].A,CAB[k].Z);CAB[k]={pon(){}}}
// el mueble de la mesa, con sus cajones, gris cálido (mueble_mate.js)
muebleMate();
