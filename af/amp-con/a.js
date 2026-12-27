paredLab();/* la pared de azulejo, la del motor */ /* ================= el montaje ================= */
// (en la comprobación física, las piezas de estos aparatos cuentan por separado: ,banco( ,portaplaca( ,bancoMM( )
// Dos placas enfrentadas en el banco: la de la derecha no se mueve de su sitio y la de la izquierda va en un jinete que corre por los carriles. El polímetro de sobremesa mide la capacidad entre ellas
const XI=.160; // cara interior de la placa fija, en el banco (frente a la marca de 46 cm)
const BNC=banco({k:'ban'}),MG=new THREE.Group();BNC.g.add(MG);const MB=new Cuerpo(MG);
const cF=portaplaca(BNC.g,BNC.B,XI+BO.HOLD,-1,'b',-62),cM=portaplaca(MG,MB,0,1,'b',62,{a:[-.6,.5]});MB.done();BNC.B.done();
const MM=bancoMM({k:'mm',cl:{V:['b',-52],COM:['b',-94]}});
/* ================= las planchas ================= */
// Siete planchas blancas del mismo lado que las placas. Grosor de cada una (m), medido con el calibre: nominalmente iguales, con su variación real. En su marco, el grosor va en x
const SHT=[.00300,.00295,.00305,.00300,.00310,.00295,.00305],SL=BO.PL,PLM=mat('#e9e7de',.42,0,{grain:.0000015,gs:.030,cloud:.16,scr:.30,dust:.02,id:'pln'}),
 PLA=SHT.map((t,i)=>{const g=new THREE.Group();SC.add(g);const B=new Cuerpo(g);B.add(rbox(t,SL,SL,.00035,.0135),PLM);rotulo(B,.014,.016,16,(x,w,h)=>{x.fillStyle='#6d737b';x.textBaseline='alphabetic';tx(x,String(i+1),w/2,h-2.2,13,'center',600)},'pn'+i,MX(t/2+.00010,SL/2-.0150,SL/2-.0140,0,Math.PI/2));B.done();return {g,B,t,q:0}});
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
