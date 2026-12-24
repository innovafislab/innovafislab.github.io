/* ================= parámetros del montaje ================= */
// Los valores que cambian con el código: los mismos que daba la versión anterior con cada código
const HP=COD.q('maxwell',985094330,'Y14Wpgi+jxlt5MMTO/qbh71goCD25Nr3mULZThQx5eWphr0SaLBvtASjxkmEvtIwUx4eDfNixQ6Ir0Bzdni80d4=');
sala({az:2.8,k:.90});
mesaSuave();
/* ================= dónde va cada cosa ================= */
// MO: todo el montaje, algo girado sobre la mesa: la rueda se ve entre las dos varillas, casi de canto, con el eje a lo ancho, sus dos topes y los dos hilos a la vista. En él, la barra y el eje de la rueda van según x, la rueda baja en z = 0 y lo de atrás queda en z < 0
const BET=.20,MOX=.010,MOZ=.108,MO=new THREE.Group();MO.position.set(MOX,0,MOZ);MO.rotation.y=BET;SC.add(MO);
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
const PVG=puertaV(PUE,PB,LED,MP_,{k:'pue'});PVG.modo(1);PB.push(MP_);clavR(PB,pfSock(PFS.mas),M.red);clavR(PB,pfSock(PFS.men),M.pla);PB.pop();
varilla(PB,SX,SZ,.0121,.0760,.0050);PB.add(ring(.0051,.0072,.0124,.0130,.0002,34),M.blk2,MX(SX,0,SZ));nuezLP(PB,[XR,ZV],[SX,SZ],.0480,{a:.5,b:.4,c:.35,d:.8});PB.done();
/* ================= el cronómetro y el calibre, en la mesa ================= */
// El cronómetro, a la derecha de la base, derecho para quien mira; el calibre, a la izquierda y, en el móvil en vertical, delante
const CRG=new THREE.Group();SC.add(CRG);const CRO=cronoM(new THREE.Matrix4(),[[-8,32],[-11,47],[1,59],[30,62],[62,53],[88,31],[97,3],[86,-17],[66,-14],[55,7],[48,28],[32,43],[15,45],[8,32]]);{const g=CRO.B.g;SC.remove(g);CRG.add(g)}
/* ================= la alimentación de la puerta ================= */
const zR=TBL.z0,ALI=aliP([{ad:MX(.430,0,-.300,0,-2.05),c:[.318,-.070],v:2.15,s:1,gi:.45,L:1.55,red:a=>{const u=[a.acd[0]-a.ac[0],a.acd[2]-a.ac[2]],l=Math.hypot(...u),q=k=>[a.acd[0]+u[0]/l*k,.0031,a.acd[2]+u[1]/l*k];return [q(.045),[.610,.0031,-.480],[.590,.0031,-.690],...porBorde(.560,zR,.0029)]}}]);
/* ================= las dos manos que enrollan la rueda ================= */
// Cogen los topes del eje, cada una entre el pulgar y el índice, y los hacen rodar. Los antebrazos vienen de delante y de abajo
const PMA={"c":[-0.01721,-0.0488,0.12193],"u":[-0.7969,0.2692,0.5408],"e":[-0.5836,-0.0275,-0.8116],"ce":{"f1-1":[-26.8,-3.3,38.4],"f1-2":[-1.1,0.0,0.0],"f1-3":[19.5,0.0,0.0],"f2-1":[29.0,-0.6,0.0],"f2-2":[30.3,0.0,0.0],"f2-3":[11.1,0.0,0.0],"f3-1":[60.0,-1.0,0.0],"f3-2":[56.0,0.0,0.0],"f3-3":[32.0,0.0,0.0],"f4-1":[65.0,-2.0,0.0],"f4-2":[62.0,0.0,0.0],"f4-3":[34.0,0.0,0.0],"f5-1":[67.0,-6.0,0.0],"f5-2":[60.0,0.0,0.0],"f5-3":[34.0,0.0,0.0],"w":[-20.0,-4.0,0.0]},"ga":{"f1-1":[-15.7,-13.4,45.9],"f1-2":[-5.9,0.0,0.0],"f1-3":[-14.2,0.0,0.0],"f2-1":[35.8,14.5,0.0],"f2-2":[21.6,0.0,0.0],"f2-3":[5.2,0.0,0.0],"f3-1":[60.0,-1.0,0.0],"f3-2":[56.0,0.0,0.0],"f3-3":[32.0,0.0,0.0],"f4-1":[65.0,-2.0,0.0],"f4-2":[62.0,0.0,0.0],"f4-3":[34.0,0.0,0.0],"f5-1":[67.0,-6.0,0.0],"f5-2":[60.0,0.0,0.0],"f5-3":[34.0,0.0,0.0],"w":[-20.0,-4.0,0.0]},"gb":{"f1-1":[-31.3,-6.6,41.7],"f1-2":[4.4,0.0,0.0],"f1-3":[16.1,0.0,0.0],"f2-1":[19.2,-17.3,0.0],"f2-2":[49.5,0.0,0.0],"f2-3":[-0.2,0.0,0.0],"f3-1":[60.0,-1.0,0.0],"f3-2":[56.0,0.0,0.0],"f3-3":[32.0,0.0,0.0],"f4-1":[65.0,-2.0,0.0],"f4-2":[62.0,0.0,0.0],"f4-3":[34.0,0.0,0.0],"f5-1":[67.0,-6.0,0.0],"f5-2":[60.0,0.0,0.0],"f5-3":[34.0,0.0,0.0],"w":[-20.0,-4.0,0.0]},"ab":{"f1-1":[-26.9,-0.5,45.2],"f1-2":[-2.1,0.0,0.0],"f1-3":[17.8,0.0,0.0],"f2-1":[21.0,6.2,0.0],"f2-2":[29.4,0.0,0.0],"f2-3":[12.0,0.0,0.0],"f3-1":[60.0,-1.0,0.0],"f3-2":[56.0,0.0,0.0],"f3-3":[32.0,0.0,0.0],"f4-1":[65.0,-2.0,0.0],"f4-2":[62.0,0.0,0.0],"f4-3":[34.0,0.0,0.0],"f5-1":[67.0,-6.0,0.0],"f5-2":[60.0,0.0,0.0],"f5-3":[34.0,0.0,0.0],"w":[-20.0,-4.0,0.0]}},MIZ=mano(MO,PMA,1),MDE=mano(MO,PMA);
// lo que se mueve: su luz y su sombra se calculan en cada fotograma
movil(PUE,CU2,WR,CAL,MIZ.g,MDE.g,...CRO.t.map(q=>q.g),...ALI.todo);
