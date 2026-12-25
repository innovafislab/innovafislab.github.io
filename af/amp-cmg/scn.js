/* ================= la escena: mesa y luz ================= */
// En el móvil, donde el montaje va en vertical, la mesa es más honda
const HONDA=matchMedia('(pointer:coarse)').matches||innerHeight>innerWidth;
const SCN={tbl:{x0:-.74,x1:.74,z0:HONDA?-.72:-.64,z1:HONDA?.94:.60},ty:.08,piv:()=>[BOB?BOB.g.position.x:0,BOB?BOB.g.position.z:0,.02,.40]};
// el aviso de que el navegador no puede dibujar, con las palabras de las demás prácticas: allí lo pone build.py en la cola, que sale de esta página (cierra.js, que deshace el cambio allí donde encuentra la frase entera)
new MutationObserver((L,o)=>{const p=box.querySelector('p[role=alert]');if(p){o.disconnect();p.textContent='Este navegador '+'no puede dibujar la práctica en 3D. Prueba con Chrome, Edge, Firefox o Safari actualizados, o desde otro ordenador.'}}).observe(box,{childList:true});
