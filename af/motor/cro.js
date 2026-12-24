/* ================= los tres pulsadores del cronómetro ================= */
// El cronómetro amarillo del laboratorio (cronoM, de mec_piezas.js, con mec_viv.js delante), con sus tres pulsadores vivos. MARCHA/PARO hace lo que mande la práctica, marcha(). PARCIAL/A CERO: contando, congela la cifra; con la cifra congelada, la suelta; parado, llama a cero(). MODO enseña la hora. run(): si está contando; el tiempo es S.t. Lo demás va en D.cr, y así el doble clic lo puede deshacer
const cronoP=(O,o)=>{
 // cada pulsador se puede tocar también en su rótulo, que está a su lado en la caja
 O.d.updateMatrix();const m=O.d.matrix.clone().multiply(MX(0,.01792,-.0072,-Math.PI/2).invert());[[.0232,-.0232,-.886,.025],[-.0232,-.0232,.886,.025],[0,-.0335,0,.015]].forEach(([x,z,a,w],i)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,.0150,.0130),new THREE.MeshBasicMaterial({visible:false}));q.applyMatrix4(mul(m,MX(x,.0120,z,0,a)));q.userData={k:'cr'+i,pick:true,noFit:true,noFis:true};O.B.g.add(q)});
 const e=()=>D.cr||(D.cr={p:-1,h:0}),C={
 // al empezar una medida desde el panel, la pantalla vuelve a enseñar lo que cuenta
 libre(){const c=e();c.p=-1;c.h=0},
 toca(i){const c=e();if(O.t)TEC.toca(O.t[i]);if(!i){C.libre();o.marcha();return}if(i===2)c.h=c.h?0:1;else if(c.h)c.h=0;else if(c.p>=0)c.p=-1;else if(o.run())c.p=S.t;else o.cero();SON.crono(o.pos);mcSync();invalidate()},
 // true si hay que volver a dibujar: un pulsador se mueve o cambia la hora
 paso(dt){const m=TEC.paso(dt);return e().h&&HORA.tic()||m},
 get txt(){const c=e();return c.h?HORA.txt:chrTxt(c.p>=0?c.p:S.t)},
 keys(dbl){const k=i=>({tap(){C.toca(i)},des:1,dbl});return {chr:k(0),cr0:k(0),cr1:k(1),cr2:k(2)}}};return C};
