/* ================= la mesa mate, con la luz de Física ================= */
// Con la luz de fis_env.js y la película de fis_sala2.js el tablero salía de un azul claro y con brillo, que molestaba a la vista. mate() le da en la pantalla el azul y el poco brillo que tiene en Vibración de cuerdas y en Electromagnetismo, y al mueble de debajo, su gris cálido. Los aparatos, la luz y el fondo se quedan como están.
// Se llama una vez en a.js, justo después de salaH(), sala() o pared(). Va en mods detrás de fis_sala2.js (y de salah.js o fis_pared.js).
// El color va en luz y se corrige con la exposición de la película (PELI.ex), para que en todas salga el mismo. o.mu: el del mueble. Las mesas del laboratorio que se ven detrás ya van a juego en la foto (fis_fondo2.js)
const mate=(o={})=>{const K=1.02/PELI.ex,f=v=>v.toFixed(4),C=new THREE.Color(.1060*K,.1770*K,.2698*K),v0=lin(MESA.col).toArray().map(f).join(','),A=[.105,.169,.249].map(v=>v*K);
 // lo que la mesa manda a los metales, al vidrio y al agua, de su color nuevo. La luz que devuelve a los aparatos ya está contada, con el de antes, y se queda así: con menos, sus caras de abajo se oscurecían
 MESA.alb=A;MESA.esp=[.157,.118,.075];MESA.col='#'+C.clone().convertLinearToSRGB().getHexString();uEN.uBn.value.set(...A.map((a,i)=>a*E0V[i]/Math.PI));
 SC.traverse(q=>{const m=q.isMesh&&q.material,c=m&&m.userData.o;if(!c)return;
  if(c.plane==='t'||c.id==='orilla'){m.color.copy(C);m.roughness=.50;c.after='radiance*='+f(.40*K)+';'}
  else if(c.id==='canto')c.frag=c.frag.replace(v0,C.toArray().map(f).join(','));
  else if(c.id==='mueble'){const w=TBL.x1-TBL.x0-(SCN.edge?.150:.068),n=Math.max(1,Math.round(w/.45)),h=f(w/n); // un número entero de cajones a lo ancho: si no, el último queda cortado en la esquina, a veces con medio tirador
   for(const [a,b] of[['vec3(.55,.515,.445)','vec3('+(o.mu||'.545,.506,.424')+')'],['/.45+.5,c=(fract(X)-.5)*.45,g=.225-abs(c)','/'+h+'+'+f(n/2)+',c=(fract(X)-.5)*'+h+',g='+h+'*.5-abs(c)'],['if(y<.052)j=1.;','if(y<.048)j=1.;']]){if(!c.frag.includes(a))console.warn('fis_mate: tablero() ha cambiado');c.frag=c.frag.replace(a,b)}}}); // y la rendija de arriba, entera: a medias salía a trozos
};
