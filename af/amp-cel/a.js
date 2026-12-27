paredLab();/* la pared de azulejo, la del motor */ /* ================= el montaje ================= */
// (en la comprobación física, las piezas de estos aparatos cuentan por separado: ,banco( ,portaplaca( ,campimetro( ,fuente3( ,polimetro( ,resisT( )
// Condensador de dos placas en el banco: la de la derecha, a tierra, va atornillada al medidor de campo y no se mueve; la de la izquierda, la que tiene tensión, va en un jinete que corre por los carriles, con su vástago por detrás del poste, como en el laboratorio
const XI=.060; // cara interior de la placa fija, en el banco: ahí está el cero de la regla
const BNC=banco({k:'ban',regla:false}),MG=new THREE.Group();BNC.g.add(MG);const MB=new Cuerpo(MG);cintaI(BNC.B,XI,30);
const CMP=campimetro(BNC,XI+EM.hx,{cl:{pp:['y',-125],pn:['k',-125],op:['r',-32],on:['b',-66],t:['b',-75,.70]}});
const cM=portaplaca(MG,MB,0,1,'r',90,{nz:BOM.na,a:[.55,.30],atras:1,fi:1.15,mt:ALU(-BO.da,'balm')});MB.done();BNC.B.done();
// fuente: la primera salida alimenta el medidor de campo; la tercera da la tensión entre las placas
const FTE=fuente3({k:'fa',cl:{p1:['y',-150],n1:['k',-120],p3:['r',-150],n3:['b',-120]}});
const DV=polimetro({k:'dv',col:'az',pos:'DCV200',cl:{V:['r',-52],COM:['b',-100]}}),DE=polimetro({k:'de',col:'ve',pos:'DCV20',cl:{V:['r',-60],COM:['b',-30]}});
// resistencia de 10 MΩ, en la espalda de la clavija del borne V; encima, la clavija del cable que va a la placa
const RB=new Cuerpo(DV.g),cR=clav(RB,resisT(RB,mul(DV.cl.V.m,MX(0,0,.0001))),'r',-15);
// y en la del borne COM, la clavija que pone a tierra el medidor de campo y, con él, la placa fija
DV.cl.g=clav(RB,mul(DV.cl.COM.m,MX(0,0,.0001)),'b',-62);RB.done();
/* ================= los cables ================= */
// A y B, de la fuente al polímetro ΔV; C, de la resistencia a la placa móvil, aparte porque es el único que se mueve; G, tierra; E1 y E2, alimentación del medidor; F1 y F2, su salida
const HG=new THREE.Group();SC.add(HG);const HZ=haz(HG,{A:['r',110],B:['b',110],G:['b',130],E1:['y',130],E2:['k',130],F1:['r',130],F2:['b',130]}),HC=haz(HG,{C:['r',130]}),HR=haz(HG,{R:['s',110]},{r:.0031});
/* ================= lo que no se ve: cargas en las placas y campo entre ellas ================= */
// Las placas no quedan justo enfrentadas: la móvil está DZP más atrás. El campo se dibuja donde se solapan
const DZP=BO.da,CEG=new THREE.Group();BNC.g.add(CEG);CEG.position.set(0,BO.yc,-DZP/2);const CEL=campoPlacas(CEG,{L:BO.PL,Lz:BO.PL-DZP,n:9,cel:1}),NQ=130,
 QP=cargas(MG,reparto(NQ,BO.PL*.94,BO.HOLD+.0004,BO.yc,-DZP),1,.0085,[1,0,0]),QN=cargas(BNC.g,reparto(NQ+6,BO.PL*.94,XI-.0004,BO.yc,0).filter(p=>Math.hypot(p[1]-BO.yc,p[2])>.034),-1,.0085,[-1,0,0]);
/* ================= rótulos en la mesa ================= */
const RT={dv:mesaT(0,0,0,'TENSIÓN ΔV','entre las placas'),de:mesaT(0,0,0,'SALIDA E','del medidor de campo')};
/* ================= lo que se mueve ================= */
mueven(MG);
