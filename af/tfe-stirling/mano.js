//@@FILE tfe_mano.js
/* ================= la mano que pone y quita el medidor de par ================= */
// Al pasar a «con carga», una mano trae la escala, cogida por su poste, la apoya en la placa por detrás de los dos tornillos y tira de ella hacia nosotros hasta que entran en las ranuras de su base; aprieta los tornillos, primero el de la derecha y luego el de la izquierda, y vuelve con el freno, cogido por la pesa, para meter la pinza en el buje. Al volver a «sin carga» hace lo mismo al revés: es el mismo recorrido, andado hacia atrás, así que se puede cambiar de parte a mitad de camino.
// Todo depende de D.mo, los segundos que lleva puesto el montaje: 0, sin medidor; TMO.f, con él. El recorrido, fotograma a fotograma, viene en img/mano/stirling.bin; se ha hecho y comprobado con af/mano-bata/stirling: ni la mano ni las piezas tocan nada que no tengan que tocar
const TMO={b:1.90,d:6.88,e:6.90,g:8.43,f:569/60}; // b: suelta la escala; d a e: la mano, fuera; g: suelta el freno; f: se ha ido
const HPI=new THREE.Matrix4(),HPS=new THREE.Matrix4(),FR0=new THREE.Matrix4().setPosition(AX,AY,ZC+ZB),_mm=new THREE.Matrix4(),_mp=V3();GFR.position.set(AX,AY,ZC+ZB);
// lo que hay que girar para poner cada pieza en la mano, como si fuera parte de ella: se sabe por la postura en la que la deja
const fijaMano=()=>{const m=(q,o)=>o.compose(V3(...q.o),new THREE.Quaternion(q.q[1],q.q[2],q.q[3],q.q[0]),V3(1,1,1)).invert();m(MBA.cab.pie,HPI);m(MBA.cab.pes,HPS)},
 lleva=(g,inv,m0)=>{_mm.multiplyMatrices(MBA.mano,inv);if(m0)_mm.multiply(m0);_mm.decompose(g.position,g.quaternion,_mp)},
 // lo apretado que está un tornillo en el instante t: tres vueltas de dedos, cada una de poco más de un cuarto de giro
 aprieta=(L,t)=>{let a=0;L.forEach(([p,q],i)=>{if(t>=q)a=(i+1)/L.length;else if(t>p){const s=(t-p)/(q-p);a=(i+s*s*s*(10-15*s+6*s*s))/L.length}});return a};
const TTD=[[2.86,3.11],[3.27,3.52],[3.68,3.97]],TTI=[[4.80,5.05],[5.21,5.46],[5.62,5.91]]; // cuándo gira cada tornillo: el de la derecha y el de la izquierda
// coloca las piezas, los tornillos y la mano en el instante mo
function ponMano(mo){const T=TMO,hay=MBA.lista&&mo>0&&mo<T.f;GSO.visible=mo>0;GFR.visible=mo>T.e;
 if(hay&&!(mo>T.d&&mo<T.e)){MBA.en(mo*60);MBA.ve(1)}else MBA.ve(0);
 if(hay&&mo<T.b)lleva(GSO,HPI);else{GSO.position.set(0,0,0);GSO.quaternion.identity()}
 if(hay&&mo>T.e&&mo<T.g)lleva(GFR,HPS,FR0);else{GFR.position.set(AX,AY,ZC+ZB);GFR.rotation.set(0,0,mo<T.g?0:GFR.rotation.z)}
 ponTor(1,aprieta(TTD,mo));ponTor(0,aprieta(TTI,mo))}
// el freno solo actúa cuando ya está en el buje y la mano lo ha soltado; fSue(): de 0, sujeto, a 1, suelto
const PUESTO=()=>D.mo>=TMO.g,fSue=()=>sst(TMO.g,TMO.g+.22,D.mo);
// ¿se ve la mano, su brazo o lo que lleva, desde donde está la cámara? Cuando no, el tiempo corre más deprisa: no hay por qué esperar a que llegue
const seVeMano=mo=>{camSet();CAM.updateMatrixWorld();const L=MBA.bolas(),e=CAM.projectionMatrix.elements,v=_mp,ve=(x,y,z,r)=>{v.set(x,y,z).applyMatrix4(GM.matrixWorld).applyMatrix4(CAM.matrixWorldInverse);const d=-v.z;if(d<=r)return d>-r;return Math.abs(e[0]*v.x-e[8]*d)<d+1.06*r*e[0]&&Math.abs(e[5]*v.y-e[9]*d)<d+1.06*r*e[5]};if(!CAM.isPerspectiveCamera||e[15])return true;
 for(const b of L)if(ve(b.c.x,b.c.y,b.c.z,b.r))return true;const c=mo<TMO.b?V3(PAX-.040,HB+.080,PAZ).applyMatrix4(GSO.matrix.compose(GSO.position,GSO.quaternion,GSO.scale)):mo>TMO.e&&mo<TMO.g?GFR.position.clone():null;return !!c&&ve(c.x,c.y,c.z,mo<TMO.b?.112:.100)};
// botón para no esperar: solo está mientras la mano trabaja
let SKB=null;const saltaUi=(v,esp)=>{if(!SKB){if(!v)return;const b=SKB=document.createElement('button');b.id='skpBtn';b.type='button';b.className='fbtn';b.innerHTML='Saltar<svg width="13" height="10" viewBox="0 0 13 10" aria-hidden="true"><path d="M1 1 L6 5 L1 9 Z M6.500 1 L11.500 5 L6.500 9 Z" fill="currentColor"/></svg>';b.title='Terminar sin esperar a la mano';b.hidden=true;b.onclick=()=>{if(AN&&AN.salta)AN.salta();else monta();invalidate()};box.appendChild(b)}if(SKB.hidden===v){SKB.hidden=!v;if(v)ponSaltar()}SKB.classList.toggle('esp',!!esp)},
 // a continuación del último botón de la fila o, si no cabe, debajo de ella, a la derecha del de pantalla completa: no mueve ningún otro
 ponSaltar=()=>{const b=SKB,o=box.getBoundingClientRect(),L=[...document.querySelectorAll('.ctls .ctl>*')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);if(!L.length)return;const u=L[L.length-1],m=document.getElementById('mctl'),q=m&&m.getBoundingClientRect(),w=b.offsetWidth,hb=b.offsetHeight,fin=q&&q.width&&q.top<u.bottom&&q.bottom>u.top&&q.left>u.right?q.left:o.right;let x=u.right+7,y=u.top+(u.height-hb)/2;if(x+w>fin-6){const z=document.querySelector('.ctls .pcb'),r=z&&z.offsetWidth?z.getBoundingClientRect():null;x=r?r.right+7:L[0].left;y=r?r.top+(r.height-hb)/2:Math.max(...L.map(r=>r.bottom))+7}b.style.left=(x-o.left)+'px';b.style.top=(y-o.top)+'px'};
addEventListener('resize',()=>{if(SKB&&!SKB.hidden)setTimeout(ponSaltar,60)});
// Espera a que el mechero esté quieto, para no pasar por él, y a que la mano deje la tuerca del freno
let QMO=-1,ESPE=0,TSO=0;function mueveMano(dt){const z=S.p===2?TMO.f:0;if(D.mo===z&&QMO===z){ESPE=0;return false}if((AN||MEH.tue())&&!(D.mo>0&&D.mo<TMO.f))return true;
 // si aún está llegando (acaba de abrirse la práctica), se la espera un poco; si no va a venir, las piezas aparecen en su sitio
 if(!MBA.lista){if(MBA.viene&&(ESPE+=dt)<6){saltaUi(true,true);return true}yaMano();return true}
 const v=(z?1:-1.12)*dt;let m=cl(D.mo+v,0,TMO.f);ponMano(m);for(let k=0;k<7&&m!==z&&!(MBA.G.visible&&seVeMano(m));k++){m=cl(m+Math.max(-.045,Math.min(.045,v*1.5)),0,TMO.f);ponMano(m)}
 D.mo=QMO=m;saltaUi(m!==z);if(m===z)mcSync();
 // el roce de la rosca, mientras los dedos giran un tornillo
 if(typeof SON==='object')[[TTD,1],[TTI,-1]].forEach(([L,x])=>{if(L.some(([p,q])=>m>p&&m<q)&&(TSO+=dt)>.075){TSO=0;SON.roce({f:[['bandpass',900+300*Math.random(),1.1]],v:.040,a:.012,d:.055,p:enG(PAX+x*XTR,HB+.008,PAZ+ZTR)})}});
 return true}
// sin la mano: el montaje, ya como tiene que estar
function yaMano(){D.mo=S.p===2?TMO.f:0;QMO=D.mo;ESPE=0;ponMano(D.mo);saltaUi(false);mcSync()}
movil(GSO,GFR,GDS,TNG[0].g,TNG[1].g);
// se pide cuando la práctica ya está a la vista y no hay otra cosa que hacer
{const f=()=>{if(!cv.classList.contains('ya')||document.hidden||window.__draw===false){setTimeout(f,700);return}setTimeout(()=>MBA.carga().then(b=>{if(b)fijaMano()}),500)};setTimeout(f,700)}
/* ================= la mano que maneja el mechero y el volante ================= */
// El profesor, 29 dic 2026: «hay que encender el mechero y cuando se le da a impulsar hay que darle un poco al volante con la mano […] para que vean cómo se hace, dónde hay que tocar […] que cogen el mechero por la parte de abajo plateada, no por el cristal ese cortado en oblicuo, porque ese cristal va a estar caliente». La chimenea solo la toca antes de encender, cuando está fría. Y después: «cuando haya que calibrar […] con la mano, mueves el volante de metacrilato para que la posición del émbolo sea la adecuada […] y cómo la propia mano pulsa los botones de calibración»; «no hay que bajar la mecha, sino soplar […] se retira primero el quemador hacia afuera, cogiéndolo por la base»; «los deditos de la mano girando la rosca del freno». Sin la mano (si aún no ha llegado), los mismos pasos se hacen solos (pro.js).
// AGM: cómo coge cada cosa, en los ejes de la pieza (metros y grados). x y xa: los 21 ángulos de los dedos, con la pieza cogida y abiertos; q, o y oa: giro y sitio de la muñeca; e: hacia dónde va el brazo, de la muñeca al codo. can (el canto del volante, en las partes 1 y 2) y tor (la tuerca del freno, al principio, a la mitad y al final de una pasada de dedos) son tablas, porque lo que se coge se mueve: en cada fila, por dónde se coge (grados, desde la derecha hacia arriba) o lo que está inclinado el freno (grados), los 21 ángulos, el giro y el sitio de la muñeca (mm). Salen de af/mano-bata/mechero, que busca la postura en la que las yemas tocan donde deben y el resto de la mano no toca nada
const AGM={bas:{x:[41.6,-11,-6,0,48,26.4,-17.3,1.1,-22,12.7,8,55,0,22.4,-1.3,73.7,6.7,21,-3,71.5,4.1],xa:[33.3,-11,-6,0,44.7,32.2,-20.4,-2,-22,1.2,1.9,77.7,0.2,3.9,0,86.8,3,3.8,0,83.8,2.2],q:[0.7218,-0.3153,0.2299,-0.5716],o:[0.0821,0.0973,0.0798],oa:[0.0845,0.0984,0.0802],e:[0.551,0.421,0.721]},
 chi:{x:[26.4,-11,23.7,8.1,40.5,16.9,-28.3,1.2,-10.6,34.2,8,20.8,0,40.2,-3,35.8,5,42.2,-7,40.8,7],xa:[19.6,-11,20.8,7.7,37.6,21.3,-30.1,-1.3,-11.6,24.8,7.8,25.2,1.6,30.8,-3,40.2,6.6,32.8,-7,45.2,8.6],q:[0.7431,-0.3731,0.0565,-0.5527],o:[0.0988,0.1378,0.0554],oa:[0.0992,0.1386,0.055],e:[0.623,0.342,0.704]},
 lig:{x:[22,-10.8,39.7,0.2,23.3,-10.3,-9.8,-5.2,-21.8,14.8,6.7,71.7,0.2,15.8,0,73.8,1.2,16.8,-0.1,74.8,2.2],xa:[14.9,-10.9,36.6,0.1,17.8,-9.9,-11.1,-6.3,-21.8,5.4,7.9,72,0,6.4,0,74,1,7.4,0,75,2],q:[-0.5284,0.849,0.003,0.002],o:[0.0886,-0.0133,-0.0673],oa:[0.0885,-0.0132,-0.0676],e:[0.877,-0.102,-0.469]},
 vol:{x:[-16,-11,-2.9,2.5,14,6,-8,12,14,58,-2,74,38,59,0,76,39,60,0,77,40],q:[-0.3449,-0.188,0.6185,0.6805],o:[0.0638,0.0585,0.1408],e:[0.499,0.12,0.858]},
 pul:{x:[-15,5.6,-6,0,22,8,-20,28,24,58,-2,74,38,59,0,76,39,60,0,77,40],q:[-0.5483,-0.0576,0.5446,0.632],o:[0.1154,0.0856,0.128],e:[0.48,0.63,0.61]},
 can:[[[128,58.6,-10.9,6.5,8.7,46.1,-5.7,-33.7,-2.9,-20,55,-8,30,10,61,-3,45,15,63,-7,50,17,0.7232,-0.0157,-0.3633,-0.5871,-13.4,142.6,71.2],
   [108,60.5,-10.9,5.4,5.5,47.2,-5.1,-33.6,-3.5,-21.5,54,-7,32,8,60,-3,47,13,62,-7,52,15,0.7405,-0.1372,-0.2524,-0.6075,31.2,145.6,63.9],
   [88,61.3,-11,4.4,0.1,47.9,-5.7,-34.1,-3.4,-21.9,51,-5,32,7,57,-3,47,12,59,-7,52,14,0.7544,-0.2264,-0.1275,-0.6028,69.3,138.6,60.7],
   [68,62,-11,2.7,0,48,-5.1,-33.4,-2.7,-22,49,-5,31,7,55,-3,46,12,57,-7,51,14,0.7652,-0.2859,-0.0232,-0.5764,99.7,126.4,57.5],
   [48,62,-11,2.7,0,48,-4.3,-33.3,-1.9,-22,48,-5,31,7,54,-3,46,12,56,-7,51,14,0.7618,-0.3157,0.0237,-0.5651,121.8,110.1,57]],
  [[152,61.9,-9.6,10.8,0,45.9,-2.9,-19.5,-9.4,-21.9,58,-9,32,18,64,-3,47,23,66,-7,52,25,0.6509,0.0046,-0.5025,-0.569,-37.4,124.1,70.8],
   [137,62,-11,11.5,0,48,-0.4,-17.6,-9.8,-22,57,-9,33,17,63,-3,48,22,65,-7,53,24,0.6736,-0.0734,-0.4079,-0.612,-12.5,133.2,67.5],
   [122,61.9,-11,11,0.1,47.7,0.9,-16.2,-7.7,-22,56,-9,33,16,61,-3,48,21,63,-7,53,23,0.6791,-0.1231,-0.3446,-0.6364,11.2,138.4,67.1]]],
 tor:[[[0,9.2,-11,77.5,0,41.8,-2.2,-36.4,4.1,-4.8,47,-2,60,28,50,-1,66,30,51,-2,68,31,-0.0444,-0.0878,0.8902,-0.4448,-95.8,34.7,70.2],
   [13,8.1,-11,78.9,0.9,41.3,-4.1,-37,2.1,-1.6,49,-2,60,28,51,-1,66,30,52,-2,68,31,-0.0599,-0.0869,0.8662,-0.4885,-102.2,24.3,65.9],
   [26,4.1,-11,82,0,40.9,-8.5,-41.5,-0.8,4.1,53,-2,60,28,55,-1,66,30,57,-2,68,31,-0.0588,-0.1185,0.8283,-0.5444,-105.2,6.7,64.1],
   [39,4.6,-11,82,0,42.4,-9.3,-44.8,-2.7,7,59,-2,61,27,61,-1,66,30,63,-2,69,31,-0.0963,-0.1382,0.8083,-0.5641,-107.8,-3.5,58.8],
   [52,6.4,-11,82,0,43.6,-7,-45,-1.7,10.4,65,-2,61,27,67,-1,67,29,68,-2,69,30,-0.181,-0.1973,0.7735,-0.5745,-110.1,-19.7,47.2],
   [65,5.4,-11,82,0,44.3,-7,-45,-0.7,9.3,70,-2,62,27,72,-1,67,29,73,-2,69,30,-0.2222,-0.2486,0.7328,-0.5931,-110.2,-34.7,40.5]],
  [[0,15.2,-11,66.7,0,38.4,2.5,-41.1,10.8,7,47,-2,60,28,50,-1,66,30,51,-2,68,31,-0.02,-0.1411,0.8827,-0.4479,-91,26.7,80.1],
   [13,10.2,-11,72.9,0,36.7,-0.7,-41.5,7.7,12.4,50,-2,60,28,52,-1,66,30,53,-2,68,31,-0.038,-0.1523,0.8559,-0.4927,-97.2,14.4,74.7],
   [26,3.5,-11,81.1,0,36.8,-4.7,-45,3,19,55,-2,61,27,57,-1,66,29,59,-2,69,31,-0.0949,-0.1871,0.8294,-0.5177,-103.8,0.6,64.7],
   [39,4.8,-11,82,0,37.1,-5,-45,0.3,22.6,62,-2,61,26,64,-1,66,28,65,-2,69,30,-0.1538,-0.2106,0.7983,-0.5428,-107.6,-12.6,53.9],
   [52,7,-11,82,0,38.7,-4.6,-45,-0.3,20.1,66,-2,61,26,69,-1,67,28,70,-2,69,29,-0.2136,-0.2161,0.7566,-0.579,-110.9,-25.6,41],
   [65,12.2,-11,76.4,0,40.3,-3,-45,0.7,16.2,70,-2,61,26,72,-1,67,28,74,-2,69,29,-0.2419,-0.2378,0.726,-0.5983,-109.9,-36.8,36.4]],
  [[0,27.5,-11,56.4,0,43.6,16.2,-45,19.2,21.1,49,-2,60,28,51,-1,66,30,52,-2,68,31,-0.113,-0.2243,0.8818,-0.3992,-89.8,16.3,75.8],
   [13,21,-11,65.2,0,40.6,10.6,-45,14.4,26.8,52,-2,61,27,55,-1,66,30,56,-2,68,31,-0.1554,-0.2171,0.8528,-0.4488,-100,7,63.1],
   [26,12.5,-11,79.9,0,34.3,1.9,-44.7,6.9,37,60,-2,61,26,63,-1,67,29,64,-2,69,30,-0.1856,-0.2081,0.8284,-0.4858,-104,0.5,48.5],
   [39,15.1,-11,77.4,0,35.3,0.9,-45,3.1,38.9,70,-2,61,25,72,-1,66,27,74,-2,69,29,-0.2026,-0.2308,0.8004,-0.5148,-104.8,-11.3,45.9],
   [52,24.9,-11,66.6,0,37.6,5.4,-45,4.1,35.5,70,-2,60,25,73,-1,66,27,74,-2,68,28,-0.2261,-0.2439,0.7749,-0.5375,-104.4,-22.4,43.5],
   [65,32.7,-11,58.8,0,41.7,8.5,-45,2.3,31,70,-2,59,25,73,-1,65,27,74,-2,68,29,-0.2767,-0.2537,0.7512,-0.543,-105.9,-30.5,38.4]]]};
const MEH=(()=>{let AC=0;const X_=V3(1,0,0),Z_=V3(0,0,1),E0=V3(-.079,-.998,-.046).normalize(),REL_=[16,2,16,6,2,2,-6,6,2,20,-1,20,8,26,-3,35,13,28,-7,40,15],MU0=[-12,0],qg=()=>new THREE.Quaternion(),
 // de: por dónde llega y por dónde se va, sin tocar lo que hay al lado (en la escena)
 DE={bas:[.060,.045,0],chi:[.130,.030,0],lig:[.010,.070,.020],vol:[.020,-.004,.060],pul:[.020,.012,.055]},ELM=V3(.516,.438,.736).normalize(),ELZ=V3(.766,.407,.498).normalize(), // hacia dónde va el brazo al coger el encendedor de la mesa y al prender
  ECA=V3(.51,.43,.74).normalize(),ETO=V3(-.90,.25,.35).normalize(); // y al coger el volante por el canto y la tuerca del freno, a la que llega por la izquierda, por debajo de las lecturas del medidor
 for(const k in DE){const g=AGM[k];g.q=qg().set(...g.q);g.oa=V3(...(g.oa||g.o));g.o=V3(...g.o);g.e=V3(...g.e).normalize();g.xa=g.xa||g.x;g.de=V3(...DE[k])}AGM.vol.oa.z+=.012;AGM.pul.oa.z+=.011;AGM.lig.al=.0030; // al: lo que sube la mano mientras cierra los dedos, para que las puntas no rocen la mesa
 const mj=u=>{u=cl(u,0,1);return u*u*u*(10+u*(6*u-15))},tr=(a,b,u)=>mj((u-a)/(b-a)),ls=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),cu=(P,t)=>{const w=1-t;return V3().addScaledVector(P[0],w*w*w).addScaledVector(P[1],3*w*w*t).addScaledVector(P[2],3*w*t*t).addScaledVector(P[3],t*t*t)},
  // hacia dónde mira el antebrazo, con la mano en q y la muñeca en m [doblar, ladear]; y al revés
  qmu=m=>qg().setFromAxisAngle(Z_,m[1]*DEG).multiply(qg().setFromAxisAngle(X_,m[0]*DEG)),ante=(q,m)=>q.clone().multiply(qmu(m)),manq=(F,m)=>F.clone().multiply(qmu(m).invert()),
  // la muñeca que hace falta para que el brazo vaya hacia e; si no da más de sí, el que se mueve es el codo
  mun=(q,e)=>{const v=e.clone().applyQuaternion(q.clone().invert()),d=cl(-Math.asin(cl(v.z,-.99,.99))/DEG-2.64,-52,45),y=E0.y*Math.cos(d*DEG)-E0.z*Math.sin(d*DEG);let l=(Math.atan2(v.y,v.x)-Math.atan2(y,E0.x))/DEG;l-=360*Math.round(l/360);return [d,cl(l,-26,30)]},
  // el brazo, por donde no esté la cámara: AC, hacia dónde queda (rad, desde el frente hacia la derecha) al empezar el trabajo. De frente no cambia nada
  lib=e=>{const a=Math.atan2(e.x,e.z);let s=a-AC;s-=DPI*Math.round(s/DPI);const k=.62-Math.abs(s);if(k<=0)return e;const d=(s<0?-1:1)*Math.min(k,.6),c=Math.cos(d),n=Math.sin(d);return V3(e.x*c+e.z*n,e.y,e.z*c-e.x*n)},
  // la mano en lo que coge: W, dónde está la pieza; ab: cuánto tiene abiertos los dedos
  en=(W,g,ab=0,e=g.e)=>{const q=qg().setFromRotationMatrix(W).multiply(g.q),o=g.o.clone().lerp(g.oa,ab).applyMatrix4(W);if(g.al)o.y+=g.al*Math.sin(Math.PI*ab);return {q,o,mu:mun(q,lib(e)),x:ls(g.x,g.xa,ab),de:g.de}},
  X=new Float64Array(24),Gi=new THREE.Matrix4(),Gq=qg(),
  dibuja=(H,al)=>{if(!H||al<.004){MBA.ve(0);return}Gi.copy(GM.matrixWorld).invert();Gq.setFromRotationMatrix(Gi).multiply(H.q);for(let i=0;i<21;i++)X[i]=H.x[i];X[21]=H.mu[0];X[22]=H.mu[1];MBA.fija(X,Gq,H.o.clone().applyMatrix4(Gi));MBA.ve(al)},
  // las tablas: cada fila, una postura; ent(T, v): la que toca en v, entre las dos filas que lo rodean
  fil=T=>T.map(r=>({v:r[0],x:r.slice(1,22),q:qg().set(...r.slice(22,26)),o:V3(...r.slice(26)).multiplyScalar(.001)})),CAN=AGM.can.map(fil),TOR=AGM.tor.map(fil),
  ent=(T,v)=>{const s=T[1].v>T[0].v?1:-1;let i=0;while(i<T.length-2&&(v-T[i+1].v)*s>0)i++;const a=T[i],b=T[i+1],t=cl((v-a.v)/(b.v-a.v),0,1);return {x:ls(a.x,b.x,t),q:a.q.clone().slerp(b.q,t),o:a.o.clone().lerp(b.o,t)}},
  // el canto del volante, cogido por th (grados): el pulgar por delante y los demás por detrás. Con el freno puesto, el pulgar se abre menos: tiene delante la tuerca
  canto=th=>{const g=ent(CAN[S.p-1],th),k=S.p===2?.35:1,d=[-6.4,0,-1.7,0,-4.5*k,3.8*k,-1.6*k,-1.6*k,0,-5,0,-2];return Object.assign(g,{xa:g.x.map((v,i)=>v+(d[i]??0)),oa:g.o,e:ECA,de:S.p===2?V3(-.085,.032,0):V3(.045*Math.cos(th*DEG),.018+.060*Math.sin(th*DEG),0)})},
  // la tuerca del freno, inclinado f grados. a: por dónde va la pasada, de −1 a 1; en una pasada entera, la tuerca gira 2·TAL rad
  TAL=1.06,tuer=(f,a)=>{const G=TOR.map(T=>ent(T,f)),k=[a*(a-1)/2,1-a*a,a*(a+1)/2],x=G[1].x.map((_,i)=>G[0].x[i]*k[0]+G[1].x[i]*k[1]+G[2].x[i]*k[2]),o=V3(),c=[0,0,0,0],d=[-9-.18*f,0,-2,0,-3,2,0,-1,-1];
   G.forEach((g,j)=>{o.addScaledVector(g.o,k[j]);const z=g.q.dot(G[1].q)<0?-k[j]:k[j];g.q.toArray().forEach((v,i)=>c[i]+=v*z)});return {x,xa:x.map((v,i)=>v+(d[i]??0)),q:qg().set(...c).normalize(),o,oa:o.clone().add(V3(0,0,.0028)),e:ETO,de:V3(-.060,.030,.045)}},
  // por dónde entra y sale: a lo largo del brazo, hasta que deja de verse. Da [cuánto se aparta, si así queda fuera de la imagen]
  lejos=(p,e)=>{camSet();CAM.updateMatrixWorld();const F=new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(CAM.projectionMatrix,CAM.matrixWorldInverse)),B=new THREE.Sphere(V3(),.12);let d=.28;for(;d<.90;d+=.04){B.center.copy(p).addScaledVector(e,d-.08);if(!F.intersectsSphere(B))break}return [e.clone().multiplyScalar(d),d<.90]};
 // Q: el de la tuerca del freno. No ocupa AN: mientras se ajusta, se puede hacer todo lo demás
 let Q=null;
 // un trabajo: k, su nombre (AN.k); va haciendo los tramos uno detrás de otro. p: lo que maneja, para saber desde dónde se mira. Si la mano estaba en la tuerca, sale de ahí
 function nuevo(k,p=enB(0,0,0)){const L=[];let H=null,al=0,fu=true;AC=Math.atan2(CAM.position.x-p.x,CAM.position.z-p.z);if(Q&&Q.H()){H=Q.H();al=Q.al();fu=false}Q=null;const o={k,H:()=>H,al:()=>al,
  pon(h){H=h},seg(T,f,ini,fi){const g={T,f,ini,fi};L.push(g);return g},
  // hasta donde diga Z(), por el aire: se aparta de lo que deja y llega por donde toca. La primera vez viene de fuera de la imagen. s: lo que sube a medio camino, para pasar por encima de algo
  va(Z,T,s=0){let a,b,P,Fa,Fb,vi,pr;const g={T:1,f:u=>{const t=mj(u),q=pr?tr(.08,.92,u):tr(.20,.82,u),mu=ls(a.mu,b.mu,q),F=Fa.clone().slerp(Fb,q);H={q:manq(F,mu),mu,o:cu(P,t),x:ls(a.x,b.x,tr(pr?.10:.24,pr?.85:.80,u)),de:b.de};H.o.y+=s*Math.sin(Math.PI*t);al=pr?vi?tr(0,.12,u):tr(0,.42,u):Math.max(al,tr(0,.4,u))},
   ini(){b=Z();Fb=ante(b.q,b.mu);pr=fu;fu=false;if(pr){const [v,f]=lejos(b.o,E0.clone().applyQuaternion(Fb));vi=f;a={o:b.o.clone().add(v),mu:MU0,x:ls(b.x,REL_,.6)};Fa=Fb;P=[a.o,a.o.clone().addScaledVector(v,-.42),b.o.clone().add(b.de),b.o]}else{a=H;Fa=ante(a.q,a.mu);P=[a.o,a.o.clone().add(a.de),b.o.clone().add(b.de),b.o]}const l=a.o.distanceTo(b.o);g.T=T||(pr?.30+.42*l:cl(.38+.75*l,.44,.72))}};L.push(g)},
  coge(W,g,e,T=.10){o.seg(T,u=>{H=en(W(),g,1-mj(u),e)})},suelta(W,g,e,T=.09){o.seg(T,u=>{H=en(W(),g,mj(u),e)})},
  // antes de mover nada, que la luz de lo que se queda quieto esté ya hecha sin ello
  espera(){let t=0;L.push({T:.01,f(){},hold:dt=>(BAKE.busy||BAKE.want)&&(t+=dt)<1.5})},
  // se va por donde vino
  sale(s=0){let a,F,P,vi;const g={T:1,f:u=>{const t=u*u*(2-u),mu=ls(a.mu,MU0,tr(.1,.8,u));H={q:manq(F,mu),mu,o:cu(P,t),x:ls(a.x,REL_,tr(.40,1,u)),de:a.de};H.o.y+=s*Math.sin(Math.PI*t);al=1-tr(vi?.90:.45,1,u)},ini(){a=H;F=ante(a.q,a.mu);const [v,f]=lejos(a.o,E0.clone().applyQuaternion(F));vi=f;P=[a.o,a.o.clone().add(a.de),a.o.clone().addScaledVector(v,.45).addScaledVector(a.de,.7),a.o.clone().add(v)];g.T=.28+.40*v.length()},fi(){al=0;H=null}};L.push(g)},
  paso(dt){let d=Math.min(dt,.05)*(k==='enc'?1.14:1),g;while((g=L[0])){if(!g.on){g.on=1;g.t=0;if(g.ini)g.ini()}if(g.hold&&g.hold(dt))break;g.t+=d;if(g.t<g.T){g.f(g.t/g.T,g.t);break}d=g.t-g.T;g.f(1,g.T);if(g.fi)g.fi();L.shift()}if(L.length){dibuja(H,al);if(k!=='tor'&&SKB.hidden)saltaUi(true)}else o.salta();return true}};if(k!=='tor'){AN=o;saltaUi(true)}return o}
 const B=()=>GBQ.matrixWorld,C=()=>GCH.matrixWorld,J=()=>GEN.matrixWorld,
  // la chimenea, de su sitio (0) a la mesa (1): sube hasta librar la mecha, va por el aire y baja
  ponC=u=>{const h=LY().h;GCH.position.set((h[0]-SIB.e.x)*sst(.20,.82,u),.064*sst(0,.36,u)-(.0640+HB+.0093+SIB.e.y-.0002)*sst(.60,1,u),(h[1]-SIB.e.z)*sst(.20,.82,u));GCH.updateMatrixWorld(true)},
  // el centro del volante; el centro de la tuerca, con el freno inclinado como esté; y el pulsador i del medidor, que se hunde
  WV=()=>new THREE.Matrix4().makeTranslation(AX,AY,ZC+.0345).premultiply(GM.matrixWorld),WT=()=>GM.matrixWorld.clone().multiply(new THREE.Matrix4().makeTranslation(AX,AY,ZC+ZB)).multiply(new THREE.Matrix4().makeRotationZ(GFR.rotation.z)).multiply(new THREE.Matrix4().makeTranslation(GTU.position.x,GTU.position.y,0)),
  WP=i=>GV.matrixWorld.clone().multiply(MX(pX(PUL[i][0]),pY(PUL[i][1]),-.0022-.0022*BOT[i].z));
 // coge el mechero por la base, lo lleva por donde diga f(u) y lo suelta
 function lleva(o,T,f,ini,fi){const g=AGM.bas;o.va(()=>en(B(),g,1));o.coge(B,g);o.espera();o.seg(T,(u,t)=>{f(u,t);o.pon(en(B(),g))},ini,fi);o.suelta(B,g)}
 const cri=(v,t)=>()=>SON.cristal(enB(0,HB,0),v,t);
 return {
  // encender: sin la chimenea, que está fría; después se vuelve a poner, y el mechero va a su hueco
  enc(){const b0=S.b,g=AGM.chi,l=AGM.lig,o=nuevo('enc');sueltas(true);if(!b0)lleva(o,.90,u=>{ponB(viaP(u));BALM.pon(u<.08?S.m:0)},cri(.10,.7),cri(.22,.62));
   o.va(()=>en(C(),g,1));o.coge(C,g);if(b0)o.espera();o.seg(.86,u=>{ponC(u);o.pon(en(C(),g))},cri(.08,1.1),cri(.16,1));o.suelta(C,g);
   o.va(()=>en(J(),l,1,ELM));o.coge(J,l,ELM);const eL=u=>ELM.clone().lerp(ELZ,u).normalize();o.seg(.74,u=>{ponE(mj(u));o.pon(en(J(),l,0,eL(mj(u))))});
   // la rueda del encendedor, con el pulgar; la mecha prende un momento después, y en ese instante arranca el cronómetro
   let c=0;o.seg(.66,(u,t)=>{const h=en(J(),l,0,ELZ),k=Math.sin(Math.PI*cl(t/.16,0,1));h.x[4]+=5*k;h.x[8]+=16*k;o.pon(h);if(c===0&&t>.09){c=1;D.le=1;SON.prende(LLE.position)}if(c===1&&t>.50){c=2;prende()}},null,()=>{D.le=0});
   o.seg(.72,u=>{ponE(1-mj(u));o.pon(en(J(),l,0,eL(1-mj(u))))});o.suelta(J,l,ELM);
   o.va(()=>en(C(),g,1));o.coge(C,g);o.seg(.86,u=>{ponC(1-u);o.pon(en(C(),g))},cri(.08,1.1),cri(.18,.9));o.suelta(C,g);
   lleva(o,1.05,u=>ponB(viaH(u)),null,()=>SON.metal(enB(0,HB,0),.16,.8));o.sale();o.salta=()=>{if(!S.fu)prende();S.b=1;pone();sig()}},
  // pesarlo: de la mesa a la balanza, lleno o después de apagarlo
  pesa(){const o=nuevo(GASTA()?'pes':'pe0');sueltas(true);lleva(o,.95,u=>{ponB(viaP(1-u));BALM.pon(0)},cri(.10,.7),cri(.20,.62));
   o.sale();const p=o.paso;let s=0;o.paso=dt=>{const r=p(dt);if(AN===o&&enP()){s+=dt;BALM.pon(s<.10?S.m*.63:s<.22?S.m+.9:s<.34?S.m-.3:S.m)}return r};o.salta=()=>{S.b=0;pone();sig()}},
  // apagarlo: sale de su hueco a la mesa, cogido por la base, y ahí se le sopla a la llama; la mano lo sujeta mientras tanto
  apa(){const o=nuevo('apa'),g=AGM.bas;sueltas(true);o.va(()=>en(B(),g,1));o.coge(B,g);o.espera();o.seg(1.05,u=>{ponB(viaH(1-u));o.pon(en(B(),g))},()=>SON.metal(enB(0,HB,0),.12,.8),cri(.18,.62));
   o.seg(.35+TSOP,(u,t)=>{soplo(t-.35);o.pon(en(B(),g))});o.suelta(B,g);o.sale();o.salta=()=>{soplo(-1);if(S.fu)extingue();S.b=2;pone();sig()}},
  // calibrar: aprieta ΔT, coge el volante por el canto y lo gira hasta que el émbolo queda en su punto más bajo, y aprieta V. Con el medidor de par puesto solo cabe a un lado, y lo lleva en varias pasadas
  cal(luego){const o=nuevo('cal',enG(AX,AY,ZC)),p=AGM.pul,[t1,t2]=S.p===2?[151,126]:[128,48];let r=0,th=0; // r: lo que falta por girar (grados; positivo, en el sentido de las agujas del reloj); th: por dónde lo tiene cogido
   const falta=()=>{r=(-D.tv/DEG%360+360)%360;if(r>180)r-=360},gira=(a,b)=>{D.tv=D.th=a;th=b;postura(a,a);o.pon(en(WV(),canto(th)))},
    aprieta=(i,f)=>{o.va(()=>en(WP(i),p,1),0,.045);o.seg(.13,u=>{o.pon(en(WP(i),p,1-mj(u)))},null,()=>{boton(i);f();D.tn=9;mcSync()});o.seg(.17,()=>{o.pon(en(WP(i),p))});o.suelta(()=>WP(i),p,p.e,.12)},
    pasada=()=>{const s=r<0?-1:1,h=Math.min(Math.abs(r),s>0?th-t2:t1-th),a=D.tv,b=th;o.seg(.34+h*.0085,u=>{const q=s*h*mj(u);gira(a+q*DEG,b-q)},null,()=>{r-=s*h;if(Math.abs(r)>.5){const c=th,d=s>0?Math.min(t1,t2+r):Math.max(t2,t1+r);o.seg(.24,u=>{th=c+(d-c)*mj(u);o.pon(en(WV(),canto(th),.8*Math.sin(Math.PI*u)**.5))},null,pasada)}
      // al llegar abajo se pasa un poco y vuelve, como quien busca el punto
      else{const c=th;o.seg(.34,u=>{const q=(S.p===2?1:3)*s*Math.sin(Math.PI*u);gira(q*DEG,c-q)},null,()=>{gira(0,c)});o.suelta(WV,canto(c));aprieta(2,()=>{S.cal=2});o.sale(.045)}})};
   if(!S.cal)aprieta(1,()=>{S.cal=1});
   o.va(()=>{falta();th=cl((t1+t2)/2+r/2,t2,t1);return en(WV(),canto(th),1)},0,.045);o.seg(.12,u=>{D.im=0;D.w*=.7;o.pon(en(WV(),canto(th),1-mj(u)))},null,()=>{D.w=0;falta();SON.goma(enG(AX,AY+.05,ZC),.25);pasada()});
   o.salta=()=>{D.w=D.im=0;D.tv=D.th=0;postura(0,0);S.cal=2;D.tn=9;AN=null;MBA.ve(0);saltaUi(false);sig();if(luego)enciende()}},
  // la tuerca del freno: los dedos la giran, en las pasadas que hagan falta, hasta dejarla como dice el mando (S.u); D.u es como está. Si el mando no se mueve durante un rato, la mano se va
  tor(dt){if(Q&&!(Q.fin&&S.u!==D.u&&S.p===2))return Q.paso(dt);if(S.u===D.u||AN||MANO_()||!PUESTO())return false;if(!MBA.lista){D.u=S.u;tuerca();return false}
   const r=()=>(S.u-D.u)*22,o=nuevo('tor',enG(AX,AY,ZC)),g=ab=>en(WT(),tuer(-GFR.rotation.z/DEG,a),ab),ini=()=>-Math.sign(r())*Math.min(1,Math.abs(r())/2/TAL);let a=ini(),a1=0,a2=0,v=0,t0=0,q=0,z=D.u;Q=o; // a: por dónde va la pasada; v: lo que le queda a la vuelta (s); q: lo que lleva quieta
   o.va(()=>g(1));o.seg(.10,u=>{o.pon(g(1-mj(u)))});
   const s=o.seg(1e9,(_,t)=>{const h=t-t0;t0=t;if(v>0){v-=h;const k=cl(1-v/.17,0,1);a=a1+(a2-a1)*mj(k);o.pon(g(.65*Math.sin(Math.PI*k)**.5));return}
    const R=r(),d=Math.sign(R);if(!d||S.p!==2){q+=h;if(q>.9||S.p!==2)s.T=t;o.pon(g(0));return}q=0;
    const m=Math.min(Math.abs(R),(2.2+5*Math.abs(R))*h,8.5*h,(1-a*d)*TAL);D.u=Math.abs(R)-m<1e-6?S.u:D.u+d*m/22;a+=d*m/TAL;tuerca();if(Math.abs(D.u-z)>=.010){z=D.u;SON.rosca(enG(AX-.03,AY+.015,ZC+ZB))}o.pon(g(0));
    if(a*d>.999&&D.u!==S.u){v=.17;a1=a;a2=ini()}},null,()=>{o.fin=true});
   o.seg(.10,u=>{o.pon(g(mj(u)))});o.sale();o.salta=()=>{Q=null;MBA.ve(0)};return true},
  // el trabajo de la tuerca, si la mano está en ella; y la deja, sin más
  tue:()=>Q,deja(){if(Q)Q.salta()},
  // dar el impulso: la punta del índice, en la cara del disco, cerca del borde, lo lleva en el sentido de las agujas del reloj. Con el medidor puesto, el recorrido es más corto, para no tocar la aguja
  imp(){const o=nuevo('imp'),g=AGM.vol,W=WV,r=.062,a0=62*DEG,a1=(S.p===2?33:9)*DEG,t1=Math.sqrt((a0-a1)/62.5),v=125*t1*r,c=a=>V3(-r*Math.sin(a),r*Math.cos(a),0),con=d=>{const h=en(W(),g);h.o.add(d);return h};
   o.va(()=>en(W(),g,1));o.coge(W,g,g.e,.12);o.seg(t1,u=>{o.pon(con(c(a0-(a0-a1)*u*u).sub(c(a0))))},()=>{D.im=.32;SON.empuja(enG(AX,AY,ZC))});
   const p1=c(a1).sub(c(a0)),d1=V3(Math.cos(a1),Math.sin(a1),0),Tf=.12;o.seg(.24,(u,t)=>{const q=Math.min(t,Tf);o.pon(con(p1.clone().addScaledVector(d1,v*(q-q*q/(2*Tf))).add(V3(0,0,.055*sst(0,.75,u)))))});o.sale();o.salta=()=>{AN=null;MBA.ve(0);saltaUi(false);sig()}},
  hay:()=>MBA.lista}})();
// ¿está el mechero posado en el plato de la balanza?
const enP=()=>GBQ.position.distanceTo(SIB.p)<1e-4;
