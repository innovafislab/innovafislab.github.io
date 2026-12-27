/* ================= la luz del laboratorio, que se apaga y se enciende (prácticas de Cuántica) ================= */
// SALA(q): q, de 0 (apagada: solo entra algo de luz por las rendijas de las persianas) a 1. Baja a la vez la luz de las piezas, la de los vidrios y la del fondo. SALA.engancha() la prepara, con todas las piezas ya hechas
const SALA=(()=>{let V=null;const L0=.15,T=q=>{SALA.q=q;const e=L0+(1-L0)*q*q*(3-2*q);uL.uRoom.value=e;LAB3.u.uFo.value=.13+.87*q;if(V)for(const m of V){m.uniforms.uVa.value.w=m._w*e;m.uniforms.uVt.value.copy(m._t).multiplyScalar(e)}};
 T.q=1;T.engancha=()=>{V=[];SC.traverse(o=>{const m=o.isMesh&&o.material;if(m&&m.uniforms&&m.uniforms.uVa&&!V.includes(m)){m._w=m.uniforms.uVa.value.w;m._t=m.uniforms.uVt.value.clone();V.push(m)}});};
 // f() con al menos la luz u: para leer una escala con el laboratorio a oscuras
 T.en=(q,f)=>{const a=T.q;T(q);f();T(a)}; // f() con la luz q
 T.con=(u,f)=>{const v=uL.uRoom.value;uL.uRoom.value=Math.max(v,u);f();uL.uRoom.value=v};return T})();
