/* ================= la ayuda de lo que se repite ================= */
// Para los ayu.js de Acústica y Fluidos. Qué se explica (el profesor, 25 de diciembre de 2026): el papel que tiene cada cosa en la práctica, qué se mide o se cambia con ella y para qué, con los símbolos de la ficha; cómo está hecha, solo si ayuda y al final. Un aparato de medida, una sola explicación. Lo que se ve a simple vista (un chorro, una manguera, un soporte, un cable) no se explica
// cinta graduada pegada a un depósito. x: su eje; R, radio de fuera; y0, el cero de la cinta; m, hasta dónde llega; w, la mitad de su ancho (m)
// huso: lo que barre un hilo que vibra, en n cajas seguidas. f(u), con u de 0 a 1: [x, altura del centro, lo que se aparta arriba y abajo]; r, a mayores. Da las zonas, z, y si(), que las pone al día
const AYT={cinta:(x,R,y0,m,w)=>zCaja(-w,w,y0-.004,y0+m+.002,R-.004,R+.0015,SC,MX(x,0,0)),
 huso(n,r,en,f){const z=Array.from({length:n},()=>zCaja(0,1,0,1,-r,r,en));return {z,si(){let a=f(0);for(let i=0;i<n;i++){const b=f((i+1)/n),q=z[i].q;q[0]=a[0];q[1]=b[0];q[2]=Math.min(a[1]-a[2],b[1]-b[2])-r;q[3]=Math.max(a[1]+a[2],b[1]+b[2])+r;z[i].K=null;a=b}return true}}}};
// Un aparato entero también puede tener varios textos (i), y el aro se rehace al encender o apagar el botón naranja, que cambia la forma de algunas cosas
{const f=ayuda;ayuda=o=>{f(o);for(const a in o.AP)if(o.AP[a].i&&AYU.I[a])AYU.I[a].i=o.AP[a].i;const b=$('#augBtn');if(b)b.addEventListener('click',()=>setTimeout(()=>{const q=AYU.on&&AYU.I[AYU.act];if(q){if(q.si)q.si();AYU.rehaz()}},60));return AYU}}
