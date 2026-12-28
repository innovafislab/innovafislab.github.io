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
let SKB=null;const saltaUi=(v,esp)=>{if(!SKB){if(!v)return;const b=SKB=document.createElement('button');b.id='skpBtn';b.type='button';b.className='fbtn';b.innerHTML='Saltar<svg width="13" height="10" viewBox="0 0 13 10" aria-hidden="true"><path d="M1 1 L6 5 L1 9 Z M6.500 1 L11.500 5 L6.500 9 Z" fill="currentColor"/></svg>';b.title='Terminar el cambio sin esperar a la mano';b.hidden=true;b.onclick=()=>{monta();invalidate()};box.appendChild(b)}if(SKB.hidden===v){SKB.hidden=!v;if(v)ponSaltar()}SKB.classList.toggle('esp',!!esp)},
 // a continuación del último botón de la fila o, si no cabe, debajo de ella: no mueve ningún otro
 ponSaltar=()=>{const b=SKB,o=box.getBoundingClientRect(),L=[...document.querySelectorAll('.ctls .ctl>*')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);if(!L.length)return;const u=L[L.length-1],m=document.getElementById('mctl'),q=m&&m.getBoundingClientRect(),w=b.offsetWidth,hb=b.offsetHeight,fin=q&&q.width&&q.top<u.bottom&&q.bottom>u.top&&q.left>u.right?q.left:o.right;let x=u.right+7,y=u.top+(u.height-hb)/2;if(x+w>fin-6){x=L[0].left;y=Math.max(...L.map(r=>r.bottom))+7}b.style.left=(x-o.left)+'px';b.style.top=(y-o.top)+'px'};
addEventListener('resize',()=>{if(SKB&&!SKB.hidden)setTimeout(ponSaltar,60)});
// Espera a que el mechero esté quieto, para no pasar por él
let QMO=-1,ESPE=0,TSO=0;function mueveMano(dt){const z=S.p===2?TMO.f:0;if(D.mo===z&&QMO===z){ESPE=0;return false}if(AN&&!(D.mo>0&&D.mo<TMO.f))return true;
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
