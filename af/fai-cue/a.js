/* ================= el montaje: el de Modos normales, de Acústica y Fluidos (af/mod) ================= */
// El profesor prefiere aquella práctica (27 dic 2026). Aquí es la misma, con la ficha, la notación y los códigos de Física Aplicada a la Ingeniería: todo sale de af/mod, menos la guía (guia.html), la ayuda (ayu.js) y los valores de la cuerda (LAF), que salen del código y son los de la simulación con código
// mu: masa por unidad de longitud (kg/m); w: anchura de las resonancias (Hz), un cuarentavo de la frecuencia del primer modo; p: la polea no roza; x: sitio del vibrador al abrir, que con código deja la longitud que da ese código, y sin él, el de af/mod
const HP=COD.ini('cuerda'),LAF={g:9.81,lab:{mu:HP.mu,p:1,w:Math.sqrt(HP.M*9.81/HP.mu)/(80*HP.L),c:COD.c||''},x:COD.c?.300-HP.L:0};
//@@FILE ../mod/a.js
