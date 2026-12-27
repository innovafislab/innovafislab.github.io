/* ================= la mano que pone y quita el medidor de par ================= */
// Al pasar a «con carga», una mano trae primero la escala, cogida por su pie (el pulgar delante y los dedos detrás), y la deja en la placa; se va, vuelve con el freno, cogido por la pesa, y mete la pinza en el buje. Al volver a «sin carga» hace lo mismo al revés: es el mismo recorrido, andado hacia atrás, así que se puede cambiar de parte a mitad de camino.
// Todo depende de D.mo, los segundos que lleva puesto el montaje: 0, sin medidor; TMO.f, con él. Posturas, de af/mano_fis (stirling.py); caminos, comprobados con ruta_st.py: ni los dedos ni las piezas tocan nada
const MPI=mano(GM,MANO_PIE),MPS=mano(GM,MANO_PES);brazo(MPI,[.72,.36,.59]);brazo(MPS,[.80,.24,.55]);
const OPI=V3(PAX,HB+.0418,PAZ-.0036),OPS=V3(AX,AY,ZC+ZB), // el centro de lo que se coge, con cada pieza en su sitio
 // a: la escala queda puesta; b y c: la mano la suelta y se va; d: llega con el freno; e: el freno queda puesto; g y f: lo suelta y se va
 TMO={a:1.75,b:1.90,c:2.75,d:2.70,e:4.15,g:4.32,f:5.15},DED=.22, // DED: lo que tardan los dedos en abrirse o cerrarse
 // un camino, en mm desde el sitio de la pieza; a partir del último punto sigue recto. (s): dónde está a s metros
 camino=P=>{const c=new THREE.CatmullRomCurve3(P.map(q=>V3(...q).multiplyScalar(.001)),false,'centripetal'),L=c.getLength(),d=c.getTangentAt(1),e=c.getPointAt(1);return s=>s<L?c.getPointAt(Math.max(0,s/L)):e.clone().addScaledVector(d,s-L)},
 // la escala: su base tiene las ranuras abiertas por delante, así que se deja detrás de los dos tornillos y se tira de ella hacia nosotros (DRA m) hasta que entran en ellas, por debajo de los pomos. Para quitarla, al revés: un poco hacia atrás, arriba y hacia nosotros
 DRA=.0105,CPI=(g=>s=>s<DRA?V3(0,0,-s):g(s-DRA))(camino([[0,0,-10.5],[0,5,-10.7],[0,12.6,-9.8],[0,17.4,-4],[2,21,10],[13,28,42],[42,40,100],[120,64,215]])),CPS=camino([[0,0,0],[0,0,14],[0,0,24],[2,2,36],[14,12,60],[45,30,110],[120,62,220]]), // por donde llegan la escala y el freno
 SPI=camino([[0,0,0],[4,0,2],[12,0,3.6],[17,0,5.2],[22,0,9],[30,1,18],[44,3,36],[75,9,60],[150,23,118]]),SPS=camino([[0,0,0],[4,0,10],[10,1,22],[20,6,40],[45,22,85]]), // por donde se va la mano
 LMO=[.6,.6,.6,.6],PMO=V3(),SMX=.90;
// lo lejos que hay que ir por un camino para que ni la pieza ni la mano se vean desde donde está la cámara. c0: centro de lo que se lleva (m), r: su radio
function fueraV(f,c0,r){camSet();CAM.updateMatrixWorld();const t=Math.tan(CAM.fov*Math.PI/360),v=PMO;for(let s=.12;s<SMX;s+=.02){v.copy(f(s)).add(c0).applyMatrix4(GM.matrixWorld).applyMatrix4(CAM.matrixWorldInverse);const z=-v.z;if(z<-r)return s;const h=Math.max(z,.01)*t,k=r*Math.sqrt(1+t*t);if(Math.abs(v.x)-k*1.15>h*CAM.aspect||Math.abs(v.y)-k*1.05>h)return s}return SMX}
const C0P=V3(PAX-.040,HB+.080,PAZ),R0P=.112,C0F=V3(AX,AY+.022,ZC+ZB),R0F=.088,C0M=V3(PAX+.020,HB+.045,PAZ+.030),C0N=V3(AX+.020,AY-.050,ZC+ZB+.040),R0M=.075;
const midMO=i=>LMO[i]=fueraV(...[[CPI,C0P,R0P],[SPI,C0M,R0M],[CPS,C0F,R0F],[SPS,C0N,R0M]][i]);
// coloca las piezas y las manos en el instante mo
function ponMano(mo){const T=TMO,q=x=>Math.pow(cl(x,0,1),2.2),qe=x=>x<.36?DRA*sst(0,.36,x):0,u=(a,b)=>cl((mo-a)/(b-a),0,1),y=S.p===2;
 // el final de cada camino se mide mientras aún no se ve lo que va por él
 if(!(mo>0&&mo<T.a))midMO(0);if(!(mo>T.b&&mo<T.c))midMO(1);if(!(mo>T.d&&mo<T.e))midMO(2);if(!(mo>T.g&&mo<T.f))midMO(3);
 const e1=1-u(0,T.a),s1=e1<.36?qe(e1):DRA+(LMO[0]-DRA)*Math.pow((e1-.36)/.64,2.2),s2=LMO[1]*q(u(T.b,T.c)),s3=LMO[2]*q(1-u(T.d,T.e)),s4=LMO[3]*q(u(T.g,T.f)),ve=(s,m)=>m>=SMX-.01?1-sst(.72*m,m,s):1;
 GSO.visible=mo>0;GFR.visible=mo>T.d;GSO.position.copy(CPI(s1));
 if(mo<T.e)GFR.position.copy(CPS(s3)).add(OPS);else GFR.position.copy(OPS);
 const a1=mo<T.b,a2=mo<T.g;MPI.pon(PMO.copy(a1?GSO.position:SPI(s2)).add(OPI),1-sst(T.a+.02,T.a+.02+DED,mo),mo>0&&mo<T.c?(a1?ve(s1,LMO[0]):ve(s2,LMO[1])):0);
 MPS.pon(PMO.copy(a2?CPS(mo<T.e?s3:0):SPS(s4)).add(OPS),1-sst(T.e+.02,T.e+.02+DED,mo),mo>T.d&&mo<T.f?(a2?ve(s3,LMO[2]):ve(s4,LMO[3])):0)}
// el freno solo actúa cuando ya está en el buje y la mano lo ha soltado; fSue(): de 0, sujeto, a 1, suelto
const PUESTO=()=>D.mo>=TMO.e+.10,fSue=()=>sst(TMO.e+.04,TMO.e+.24,D.mo);
let QMO=-1;function mueveMano(dt){const z=S.p===2?TMO.f:0;if(D.mo===z&&QMO===z)return false;if(D.mo===0||D.mo===TMO.f)for(let i=0;i<4;i++)midMO(i);D.mo=z?Math.min(z,D.mo+dt):Math.max(0,D.mo-dt*1.12);QMO=D.mo;ponMano(D.mo);return true}
// sin la mano: el montaje, ya como tiene que estar
function yaMano(){D.mo=S.p===2?TMO.f:0;QMO=D.mo;ponMano(D.mo)}
movil(GSO,GFR,GDS,MPI.g,MPS.g);
