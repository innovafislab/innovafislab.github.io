/* ================= las prácticas de Mecánica Clásica en el motor 2 ================= */
// Las piezas que se mueven se declaran con LUZ.movil(grupo o cuerpo); LUZ.todo() rehace la luz de lo fijo cuando cambia la disposición
const LUZ={mv:[],movil(o){const g=o.isObject3D?o:o.g;LUZ.mv.push(g);movil(g)},todo(){BAKE.request()}};
// piezas que se deforman en la tarjeta gráfica o que se dibujan por trozos: siempre con todos sus triángulos
const sinLod=B=>{for(const q of B.casters){const l=q.geometry.userData.lod;l.fill(l[0])}};
