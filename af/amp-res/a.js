//@@FILE ada.js
/* ================= el montaje ================= */
// (en la comprobación física, las piezas de estos aparatos cuentan por separado: ,polimetro( ,reostato( ,petaca( ,adaptador( ,horquilla( )
// La pila alimenta en serie el reóstato de 100 Ω, el de 10 Ω y el amperímetro; el voltímetro va pinzado a los bornes de la pila. Es la parte 1. En la parte 2, en su sitio está el adaptador de 5 V, con sus dos clavijas en el voltímetro; en las espaldas de esas clavijas se enchufan los cables del circuito
const VM=polimetro({k:'vm',col:'az',pos:'DCV20',cl:{V:['r',-62],COM:['k',-112]}}),AM=polimetro({k:'am',col:'am',pos:'DCA10',cl:{'10A':['y',-118],COM:['b',-70]}});
const RA=reostato({k:'ra',mod:'F',cl:{c:['r',-55],e:['y',-60]}}),RB=reostato({k:'rb',mod:'P',cl:{c:['y',-120],e:['y',-60]}});
// pinzas: c, las del circuito, por delante; v, las del voltímetro, por detrás
const PT=petaca({cp:[1,.0132,[-.62,.06,-.90],'r'],vp:[1,.0066,[-.10,.10,1],'r'],cn:[-1,.0310,[.62,.16,-.90],'b'],vn:[-1,.0160,[.06,.12,1],'k']});
const ADA=adaptador(),HOR=horquilla(),GAP=new THREE.Group();VM.g.add(GAP);const BAP=new Cuerpo(GAP),APV=clav(BAP,mul(VM.cl.V.m,MX(0,0,.0001)),'r',-20),APC=clav(BAP,mul(VM.cl.COM.m,MX(0,0,.0001)),'b',-72);BAP.done(); // APV y APC: las clavijas apiladas
/* ================= los cables ================= */
const HZ=haz(SC,{C1:['r',120],C2:['y',90],C3:['y',120],C4:['b',170],V1:['r',90],V2:['k',90]}),COR=corrientes(HZ,['C1','C2','C3','C4','V1','V2']);
// V1 y V2: en la parte 1, los cables del voltímetro; en la 2, las dos puntas en las que se abre el cable del adaptador. A: ese cable, hasta donde se abre; R: el de la red
const HA=haz(SC,{A:['k',150]},{r:.0021}),HR=haz(SC,{R:['k',150]},{r:.0032});
/* ================= rótulos en la mesa ================= */
const RT={vm:mesaT(0,0,0,'TENSIÓN V','en bornes de la pila'),am:mesaT(0,0,0,'INTENSIDAD I','del circuito')};
/* ================= lo que se mueve ================= */
mueven(PT.g,ADA.g,HOR.g,GAP);
