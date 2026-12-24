/* ================= los mandos de los aparatos responden (prácticas del Laboratorio de Física) ================= */
// Las teclas, el contador de la puerta y el cronómetro son los de Mecánica (mec_viv.js, que va detrás de este archivo). Aquel pide un sonido de tecla a SNM: aquí es el de la práctica, si lo tiene
let clicT=()=>{};
const SNM={abre(){},tecla(){clicT()}};
// doble clic en una tecla: acerca el aparato, no la tecla
const teclaV=(k,f,de)=>{KEYS[k]={tap(){f();invalidate()},des:1,dbl:()=>{const d=KEYS[de].dbl;return typeof d==='function'?d():d}}};
