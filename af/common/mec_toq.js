/* ================= toques blandos (prácticas de Mecánica Clásica) ================= */
// Los clics de antes («pestillo», en mec_mues.js) tenían el grueso del sonido en torno a 2700 Hz y sonaban a bolígrafo: el profesor los rechazó en los demás bloques el 25 dic 2026. Estos son los del péndulo de Pohl de FAI (fai-poh/mue.js, de dominio público), sordos y sin agudos: boton, una tecla o un pulsador; bascula, un interruptor; entra y sale, una clavija. Va en mods detrás de mec_son.js
//@@FILE ../fai-poh/mue.js
SNM.tecla=(k=1)=>SNM.toma('boton',.068*k);
