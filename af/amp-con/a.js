paredLab();/* la pared de azulejo, la del motor */ /* ================= el montaje ================= */
// (en la comprobación física, las piezas de estos aparatos cuentan por separado: ,banco( ,portaplaca( ,bancoMM( )
// Dos placas enfrentadas en el banco: la de la derecha no se mueve de su sitio y la de la izquierda va en un jinete que corre por los carriles. El polímetro de sobremesa mide la capacidad entre ellas
const XI=.160; // cara interior de la placa fija, en el banco (frente a la marca de 46 cm)
const BNC=banco({k:'ban'}),MG=new THREE.Group();BNC.g.add(MG);const MB=new Cuerpo(MG);
const cF=portaplaca(BNC.g,BNC.B,XI+BO.HOLD,-1,'b',-62),cM=portaplaca(MG,MB,0,1,'b',62,{a:[-.6,.5]});MB.done();BNC.B.done();
const MM=bancoMM({k:'mm',cl:{V:['b',-52],COM:['b',-94]}});
/* ================= las planchas ================= */
// Siete planchas blancas del mismo lado que las placas. Grosor de cada una (m), medido con el calibre: nominalmente iguales, con su variación real. En su marco, el grosor va en x
const SHT=[.00300,.00295,.00305,.00300,.00310,.00295,.00305],SL=BO.PL,
 LAM=laminas(SHT,SL,{A:i=>!i&&PLA[0].q>=1,B:i=>PLA[i].q>=1&&DN-grosor(S.n)<.0006}),PLA=LAM.P; // apretadas entre las placas, las de los extremos tienen al lado una placa
/* ================= los cables ================= */
// el de la placa móvil (V) va aparte, porque es el único que se mueve
const HV=haz(SC,{V:['b',130]}),HZ=haz(SC,{G:['b',110]}),HR=haz(SC,{R:['s',110]},{r:.0031});
/* ================= regla y calibre, para medir las planchas ================= */
const RGG=new THREE.Group(),RGL=regla(RGG,300,28,{H:5.4,big:1.1,col:'#ecd9a2'});SC.add(RGG);
/* ================= lo que no se ve: cargas en las placas y campo entre ellas ================= */
const CEG=new THREE.Group();BNC.g.add(CEG);CEG.position.set(0,BO.yc,BO.dz);const CEL=campoPlacas(CEG,{L:SL}),QP=cargas(CEG,reparto(130,SL*.94,.0004,0,0),1,.0085,[1,0,0]),QN=cargas(BNC.g,reparto(130,SL*.94,XI-.0004,BO.yc,BO.dz),-1,.0085,[-1,0,0]);
/* ================= rótulo en la mesa ================= */
const RT=mesaT(0,0,0,'CAPACIDAD','C_m, en nanofaradios');
SOM.grupo(RGG);SOM.grupo(CAL,.0026);
/* ================= lo que se mueve ================= */
mueven(MG,...PLA.map(p=>p.g),MM.gp,RGG,CMV);
/* ================= en la pared, una pizarra ================= */
// Lo pidió el profesor el 27 dic 2026: a la derecha, la pared se veía sosa. Por qué una plancha entre las placas aumenta la capacidad (amp_piz.js)
const PIZA=pizarraM(muroG(),dibCond);
