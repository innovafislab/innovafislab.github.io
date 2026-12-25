/* ================= el cronómetro amarillo, con sus tres pulsadores vivos (prácticas de FAI) ================= */
// Como cro.js, del motor, para las prácticas que llevan el tiempo en D y no en S. Va detrás de mec_viv.js y de mec_piezas.js. O: el cronómetro (cronoM). o: t(), el tiempo que lleva (s); run(), si está contando; marcha(), lo pone en marcha o lo para; cero(), lo pone a cero
// MARCHA/PARO, siempre. PARCIAL/A CERO: contando, congela la cifra y, con la cifra congelada, la suelta; parado, lo pone a cero. MODO enseña la hora. Eso va en D.cr (h: la hora; p: el tiempo parcial o, si no hay, −1), para que el doble clic lo pueda deshacer
const cronoF=(O,o)=>{D.cr={h:0,p:-1};
 // cada pulsador se puede tocar también en su rótulo, que está a su lado en la caja
 O.d.updateMatrix();const m=O.d.matrix.clone().multiply(MX(0,.01792,-.0072,-Math.PI/2).invert());[[.0232,-.0232,-.886,.025],[-.0232,-.0232,.886,.025],[0,-.0335,0,.015]].forEach(([x,z,a,w],i)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,.0150,.0130),new THREE.MeshBasicMaterial({visible:false}));q.applyMatrix4(mul(m,MX(x,.0120,z,0,a)));q.userData={k:'cr'+i,pick:true,noFit:true,noFis:true};O.B.g.add(q)});
 const son=i=>{SNM.abre();SNM.tecla();TEC.toca(O.t[i])},C={
 // al empezar otra medida, la pantalla vuelve a enseñar lo que cuenta
 libre(){D.cr={h:0,p:-1}},
 toca(i){son(i);const c=D.cr;if(!i){C.libre();o.marcha()}else if(i===2)c.h=c.h?0:1;else if(c.h)c.h=0;else if(c.p>=0)c.p=-1;else if(o.run())c.p=o.t();else o.cero();sig()},
 // el botón «A cero» del panel: a cero aunque esté contando
 cero(){son(1);C.libre();o.cero();sig()},
 // true si hay que volver a dibujar: un pulsador se mueve o cambia la hora
 paso(dt){const v=TEC.paso(dt);return !!D.cr.h&&HORA.tic()||v},
 get txt(){const c=D.cr;return c.h?HORA.txt:chrTxt(c.p>=0?c.p:o.t())},
 // detrás de KEYS: lo que hace cada pulsador al tocarlo; el doble clic acerca el cronómetro entero
 teclas(){for(let i=0;i<3;i++)KEYS['cr'+i]={tap(){C.toca(i)},des:1,dbl:()=>KEYS.chr.dbl()}}};return C};
