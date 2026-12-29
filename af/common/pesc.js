/* ================= pesar en la propia escena, con la balanza de bolsillo (bal_lab.js) ================= */
// pesAqui(o): lo que se pesa deja su sitio y va al plato de la balanza, y la cámara se acerca a ella; al cerrar, vuelve. Como calAqui (medc.js): se cierra con su botón, con «atrás», con Escape o con «Vista inicial»
// o.b: la balanza (balL); o.vista(): [punto, distancia, giro, altura]; o.W(): la masa de lo que hay en el plato (g); o.dur: segundos del camino (1,3); o.d: cifras de más (1, si aprecia 0,01 g); o.listo(): si ya puede salir; o.open(), o.close(): lo que cambia en el montaje; o.llega(q): al dejarlo en el plato (1) o en su sitio (0); o.tecla(): el ruido de una tecla, si no es el de siempre; o.cual(): cuál toca, si se pesan varias cosas (al cambiar, la de antes vuelve a su sitio y sale la otra); o.espera: a qué altura del camino (0 a 1) empieza a seguirlo la cámara, si no es desde el principio
// Devuelve P: on; u: por dónde va, de 0 (en su sitio) a 1 (en el plato); c: cuál es, de o.cual(); paso(dt): true mientras algo se mueva; show(), hide(); fuera(): lo lleva todo a su sitio de una vez; keys: las de la balanza (bal) y sus teclas (blt0…3)
// Mientras se pesa, los recuadros de lectura se retiran, como al medir con el calibre
{const e=document.createElement('style');e.textContent='.card.medp .pin.fix,.card.medp .pin.on{display:none}';document.head.append(e)}
const pesAqui=o=>{const E=balE(),M=balM(o.b,()=>E,o.d||0),P={on:false,u:0,c:0,e:E,M},card=$('.left .card');let w=0,ES=false;
 const ME=P.ME=medirAqui({vista:()=>ES?fly?[fly.b.tg,fly.b.dist,fly.b.az,fly.b.el]:[TG.clone(),dist,az,el]:o.vista(),open(){if(o.open)o.open();P.on=true;ES=!!o.espera},close(){P.on=ES=false;card.classList.remove('medp');if(o.close)o.close()}});
 P.show=()=>{if(ME.on)return;card.classList.add('medp');ME.show();card.classList.add('medp')};P.hide=q=>ME.hide(q);P.fuera=()=>{if(P.on)ME.hide(false);P.u=w=0;M.pon(0)};
 P.paso=dt=>{let mv=false;const c=o.cual?o.cual():0;if(P.u===0)P.c=c;const t=P.on&&P.c===c?1:0;if(ES&&P.u>o.espera){ES=false;ME.va()}if(P.u!==t){mv=true;if(P.u>0||!t||!o.listo||o.listo()){P.u=cl(P.u+(t?dt:-dt)/(o.dur||1.3),0,1);if(P.u===t&&o.llega)o.llega(t)}}
  const W=P.u===1?o.W():0;if(w!==W){w+=(W-w)*Math.min(1,dt*9);if(Math.abs(w-W)<.004)w=W;mv=true}if(M.pon(w))mv=true;return mv};
 tag(o.b.B,'bal');o.b.pl.userData={k:'bal',pick:true,noFit:true};P.keys={bal:{tap(){P.on?P.hide():P.show()},des:1,dbl:o.vista}};
 o.b.T.forEach((q,i)=>{tag(q.B,'blt'+i);P.keys['blt'+i]={tap(){if(o.tecla)o.tecla();else if(typeof SNM==='object')SNM.tecla();else if(typeof SON==='object')SON.golpe('tecla',{v:.05,r:1.3,pos:o.b.g.position});M.tecla(i);sig()},des:1,dbl:o.vista}});
 M.pon(0);return P};
