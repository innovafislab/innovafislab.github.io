/* ================= el esquema, en la hoja de la mesa ================= */
// p: el componente que mide el canal 2 y que está unido a la masa: 0, el condensador; 1, la resistencia
let ESP=0;const HOJ=hojaC('hoj',{pinta(q){const r=[['R'],[' = 1 kΩ',0,1]],c=[['C'],[' = 1 µF',0,1]];esqSerie(q,ESP?{o:1,ca:'con',cb:'res',ta:c,tb:r,m:[0,[['V','R']]]}:{o:1,ca:'res',cb:'con',ta:r,tb:c,m:[0,[['V','C']]]})}});
