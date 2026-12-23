/* ================= las prácticas de Mecánica Clásica en el motor 2 ================= */
// Las piezas que se mueven se declaran con LUZ.movil(grupo o cuerpo); LUZ.todo() rehace la luz de lo fijo cuando cambia la disposición
const LUZ={mv:[],movil(o){const g=o.isObject3D?o:o.g;LUZ.mv.push(g);movil(g)},todo(){BAKE.request()},
 // la sombra de una pieza grande que se mueve a medio metro de la pared sale a manchas: con pared(), la pared se queda con la luz de lo que no se mueve
 pared(){const v=uPA.tPA.value;Object.defineProperty(uPA.tPA,'value',{get:()=>BAKE.done?LM.pe.texture:LM.p?LM.p.texture:v,set(){}})}};
// piezas que se deforman en la tarjeta gráfica o que se dibujan por trozos: siempre con todos sus triángulos
const sinLod=B=>{for(const q of B.casters){const l=q.geometry.userData.lod;l.fill(l[0])}};
