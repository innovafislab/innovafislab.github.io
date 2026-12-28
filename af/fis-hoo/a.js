/* ================= parámetros del montaje ================= */
// Los valores que cambian con el código: los mismos que daba la versión anterior con cada código
const HP=COD.q('hooke',2075528252,'Q9SCID3g1VZf2/DhiE95+4VfszH2HNSzOxFjD1zq38/i2rtvQuU/iLhGH4BinTxd0H+NehOrzbACBbLZNAt5ynWZHio08fGT4Wmn0MAvi5/TY/ViqtnMfdg6jzB/NAlykXO01ghRoi0v5SyaGOkVIdO82OYmr2g79LLrAo+dfGcAm2g+9hDkQtj2NrfiplJWr3LIYVBQ1l83WQWJ6bUghfaCyj7yRG+w');
pared();mate();mesaSuave();
/* ================= soporte: pie negro de tres brazos, varilla y nuez con gancho ================= */
// Del fondo de la V de la nuez, en el eje vertical del origen, cuelga el tubo. HA: altura de ese punto
const HA=.5320,YRT=.5960,RX=-.0540,RZ=-.0265,AB=Math.atan2(RZ,-RX),SOP=new Body(SC);tripodeN(SOP,RX,RZ,AB+Math.PI);rodV(SOP,RX,RZ,.0100,YRT,.0050,MP.cro);nuezG(SOP,MX(RX,HA-NZG.y,RZ,0,AB));SOP.done();
/* ================= los dos tubos: el del muelle rojo, blando, y el del azul, duro ================= */
const TUB=['rojo','azul'].map(col=>tuboH(SC,{col,ga:AB+Math.PI/2}));
/* ================= portapesas y pesas de 10 g y de 20 g ================= */
// La altura de cada pesa sale de su masa y de la densidad del metal, con la ranura descontada
const NP=8,HPE=[.010,.020].map(m=>m/8550/(Math.PI*PES.R*PES.R-PES.w*(PES.R+PES.w*.2))),POS=new THREE.Group();SC.add(POS);const PB=new Body(POS);portaP(PB,MX(0,0,0),1.15);PB.done();
const GIR=[.5,2.9,-1.2,1.9,-2.6,.1,2.2,-.6],PEW=[0,1].map(k=>Array.from({length:NP},()=>{const g=new THREE.Group();SC.add(g);const B=new Body(g);pesaR(B,MX(0,0,0),HPE[k],k?'20 g':'10 g');B.done();return {g,B}}));
/* ================= cronómetro ================= */
const CRG=new THREE.Group();SC.add(CRG);const CRO=cronoM(MX(),[[4,36],[11,43],[26,47],[46,41],[60,27],[73,20],[86,26],[88,40],[75,52],[52,60],[26,62],[5,56],[-5,46],[-4,36]]);CRG.add(CRO.B.g);
/* ================= balanza: en ella se pesa todo lo que se cuelga ================= */
// No cuenta en el encuadre: el montaje no se achica por ella
const BAL=balL(SC);BAL.g.userData.noFit=true;
/* ================= dónde espera cada cosa ================= */
// tubos tumbados, con la escala hacia arriba y algo hacia delante, apoyados en las alas de sus tapones: centro (x, z) y giro; pesas, en pilas de cuatro algo descolocadas; portapesas, de pie mientras se cambia de tubo. coloca() lo reparte por la mesa según la pantalla
const REP=[{p:V3(),q:new THREE.Quaternion()},{p:V3(),q:new THREE.Quaternion()}],SPE=[0,1].map(()=>Array.from({length:NP},()=>({p:V3(),a:0}))),SPO=V3();
function tumba(k,x,z,a){const d=V3(Math.cos(a),0,-Math.sin(a)),Y=d.clone().negate(),Z=V3(Math.sin(a)*.62,.785,Math.cos(a)*.62).normalize(),X=Y.clone().cross(Z),r=REP[k];r.q.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,Y,Z));r.p.set(x,HT.rf+.0002,z).addScaledVector(d,-(HT.T0+HT.yb)/2)}
const DES=[[0,0,.4],[.0007,-.0005,2.3],[-.0004,.0006,-1.1],[.0005,.0004,1.5],[0,0,-2.4],[-.0006,.0003,.9],[.0005,-.0006,2.9],[-.0002,.0005,-.5]];
// S4: [pila de 10 g, pila de 10 g, pila de 20 g, pila de 20 g], cada una [x, z]
function pilas(S4){for(let k=0;k<2;k++)for(let i=0;i<NP;i++){const j=NP-1-i,c=S4[2*k+(j>>2)],n=j&3,q=DES[j],o=SPE[k][i];o.p.set(c[0]+q[0],.0002+n*(HPE[k]+.00002),c[1]+q[1]);o.a=q[2]+k}}
function coloca(t){if(t){tumba(0,.012,.230,.05);tumba(1,.020,.264,-.03);pilas([[.024,.112],[.058,.098],[.048,.142],[.086,.128]]);SPO.set(.070,.0002,.060);CRG.position.set(.142,0,.150);CRG.rotation.y=-.10;BAL.g.position.set(-.122,0,.143);BAL.g.rotation.y=.10}
 else{tumba(0,.262,-.105,.03);tumba(1,.270,-.058,-.05);pilas([[.112,.052],[.148,.064],[.132,.010],[.172,.018]]);SPO.set(.085,.0002,.085);CRG.position.set(.252,0,.058);CRG.rotation.y=-.12;BAL.g.position.set(-.246,0,-.020);BAL.g.rotation.y=.14}}
coloca(false);
/* ================= la mano que baja las pesas y las suelta ================= */
// Las coge por abajo, el pulgar delante y el índice y el corazón detrás, y llega desde arriba y por la derecha: con todas las pesas, el portapesas queda a pocos centímetros de la mesa. Al irse sigue la dirección a la que apuntan los dedos: la varilla sale entre ellos. Postura, de af/mano_fis (todas.py)
const MSA=V3(.925,0,.381),MAN=mano(SC,MANO_HOO).ejes(V3(0,1,0),MSA.clone().applyAxisAngle(V3(0,1,0),MANO_HOO.az));aparta([MAN]);
// lo que se mueve: su sombra se calcula en cada fotograma
movil(MAN.g,POS,CRG,...CRO.t.map(q=>q.g),...TUB.map(t=>t.g),...PEW.flat().map(p=>p.g));
// la pizarra de la pared (fis_muro.js)
const PIZA=pizarraG(muroG(),dibHooke);
// se mueven juntos, y por aquí: con eso no hay que rehacer nada a mitad de camino (fis_luz.js)
BAKE.grupo=new Set([PB,MAN.B]); // y el tubo que cuelga y las pesas que lleva, que cambian (wSync)
BAKE.zona={c:V3(.10,.225,.125),r:.43};
