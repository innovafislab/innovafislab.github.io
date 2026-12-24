/* ================= parámetros del montaje ================= */
// Los valores que cambian con el código: los mismos que daba la versión anterior con cada código
const HP=COD.q('maxwell',985094330,'Y14Wpgi+jxlt5MMTO/qbh71goCD25Nr3mULZThQx5eWphr0SaLBvtASjxkmEvtIwUx4eDfNixQ6Ir0Bzdni80d4=');
paredF();mesaSuave();
/* ================= dónde va cada cosa ================= */
// MO: todo el montaje, algo girado sobre la mesa, como se ve de frente en el laboratorio: la rueda entre las dos varillas, con el eje a lo ancho y sus brazos a la vista. En él, la barra y el eje de la rueda van según x, la rueda baja en z = 0 y lo de atrás queda en z < 0
const BET=-.40,MOX=.030,MOZ=-.040,MO=new THREE.Group();MO.position.set(MOX,0,MOZ);MO.rotation.y=BET;SC.add(MO);
const r=HP.r,YS=.8600,TOP=.9850,LMAX=.6600,ZT=r+HRR,ZB=.0028,ZV=ZB-NLZ,XR=.1621,XL=XR-2*BA.l,XM=(XL+XR)/2; // YS: altura del eje arriba del todo; TOP: altura de la barra; LMAX: hilo que se enrolla; ZT: del eje a su hilo; ZB, ZV: la barra y las varillas
/* ================= soporte: base en A, dos varillas y la barra con sus nueces ================= */
const SOP=new Body(MO);baseA(SOP,MX(XM,0,ZV));varilla(SOP,XL,ZV,.0290,1.0050,.0060);varilla(SOP,XR,ZV,.0290,1.0050,.0060);SOP.done();
const BAR=new Body(MO);BAR.add(lathe([[0,XL-.0420],[.0050,XL-.0420],[.0050,XR+.0400],[0,XR+.0400]],.0009,30,{cell:.02}),MP.cro,MX(0,TOP,ZB,0,0,-Math.PI/2));
nuezL(BAR,MX(XL,TOP,ZV),{a:.45,b:.35,c:2.7,d:.9});nuezL(BAR,MX(XR,TOP,ZV),{a:-.5,b:.45,c:.5,d:-1.0});tensorM(BAR,MX(.0450,TOP,ZB));
const HIV=hiloT({vuelta:1}),HI1=hiloT(),HI2=hiloT();lazoM(BAR,MX(-.0450,TOP,ZB),.0050,MF.hir);BAR.done();
/* ================= la regla y sus dos cursores ================= */
// El cero, a 10 mm de la base: el eje, arriba, queda a la altura de los 800 mm. El cursor de abajo baja con la puerta
const RX=.1195,RZ=-.1360,YR0=.0600,REA=reglaA(MO,RX,YR0,RZ),REG=new Body(MO);pieRegla(REG,MX(RX,YR0,RZ),BA.h-YR0,XM+BA.mx-RX,ZV-BA.mz-RZ);cursorA(REG,MX(RX,YS,RZ));REG.done();
const CU2=new THREE.Group();MO.add(CU2);const CUB=new Body(CU2);cursorA(CUB,MX(RX,0,RZ),true);CUB.done();
/* ================= la rueda y su hilo ================= */
// W baja con el eje; WR gira con la rueda; WH, las vueltas de hilo, que giran con el eje
const W=new THREE.Group(),WR=new THREE.Group(),WH=new THREE.Group();MO.add(W);W.add(WR);W.add(WH);const RUB=ruedaM(WR,r);
const NVT=LMAX/(2*Math.PI*r),NVE=Math.ceil(NVT),XIN=.0450-NVE*HPS,VUE=[-1,1].map(s=>vueltasM(WH,r,s,XIN,NVE,HIV)),HL1=hiloL(MO,HI1,HRR),HL2=hiloL(MO,HI2,HRR);
/* ================= la puerta fotoeléctrica, tumbada, con su varilla y su nuez ================= */
// PUE se corre por la varilla de la derecha. El haz va según z y cruza el eje entre el hilo y el tope. La cara de la pantalla mira hacia arriba
const XH=.0560,PUE=new THREE.Group();MO.add(PUE);const SX=XH+.0856,SZ=ZV+Math.sqrt(NLP*NLP-(XR-SX)**2),ZP=SZ+.0030,LED=ledDisp(),PB=new Body(PUE),MP_=mul(MX(XH,0,ZP),new THREE.Matrix4().makeBasis(V3(0,0,-1),V3(-1,0,0),V3(0,1,0)));
PB.push(MP_);puertaF(PB,LED,{k:'pue',modo:1});PB.pop();
varilla(PB,SX,SZ,.0121,.0760,.0050);PB.add(ring(.0051,.0072,.0124,.0130,.0002,34),M.blk2,MX(SX,0,SZ));nuezLP(PB,[XR,ZV],[SX,SZ],.0480,{a:.5,b:.4,c:.35,d:.8});PB.done();
/* ================= el cronómetro y el calibre, en la mesa ================= */
// Tienen dos sitios: a la izquierda y, en el móvil en vertical, delante
const CRG=new THREE.Group();SC.add(CRG);const CRO=cronoM(new THREE.Matrix4(),[[-9,30],[-20,44],[-44,40],[-52,14],[-40,-4],[-46,-34],[-30,-52]]);{const g=CRO.B.g;SC.remove(g);CRG.add(g)}
// lo que se mueve: su luz y su sombra se calculan en cada fotograma
movil(PUE,CU2,WR,CAL);
