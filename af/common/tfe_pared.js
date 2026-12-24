/* ================= la pared de azulejo, a la distancia que diga SCN.pared (m) del borde de atrás de la mesa ================= */
// El motor la pone a 11 cm, y ahí no cabe nada detrás de la mesa. Se mete con el env.js de la práctica, justo antes de que el motor decida el tamaño de la sala: la primera vez que pregunta dónde acaba la mesa se le contesta más atrás; las demás, lo que es. tfe_m2.js avisa en la consola si la pared no ha quedado en su sitio
{const z=SCN.tbl.z0;let n=0;Object.defineProperty(SCN.tbl,'z0',{configurable:true,enumerable:true,get(){return n++?z:z+.11-SCN.pared}})}
