/* ================= el montaje ================= */
// (en la comprobación física, las piezas de estos aparatos cuentan por separado: ,polimetro( ,reostato( ,petaca( ,pila9( )
// La pila alimenta en serie el reóstato de 100 Ω, el de 10 Ω y el amperímetro; el voltímetro va pinzado a los bornes de la pila. Las dos pilas, con sus cuatro pinzas puestas: solo se ve la que está en el circuito
const VM=polimetro({k:'vm',col:'az',pos:'DCV20',cl:{V:['r',-62],COM:['k',-112]}}),AM=polimetro({k:'am',col:'am',pos:'DCA10',cl:{'10A':['y',-118],COM:['b',-70]}});
const RA=reostato({k:'ra',mod:'F',cl:{c:['r',-55],e:['y',-60]}}),RB=reostato({k:'rb',mod:'P',cl:{c:['y',-120],e:['y',-60]}});
// pinzas: c, las del circuito, por delante; v, las del voltímetro, por detrás
const PT=petaca({cp:[1,.0132,[-.62,.06,-.90],'r'],vp:[1,.0066,[-.10,.10,1],'r'],cn:[-1,.0310,[.62,.16,-.90],'b'],vn:[-1,.0160,[.06,.12,1],'k']});
const P9V=pila9({cp:[1,.0018,.0008,[-.42,.06,-.90],'r'],vp:[1,.0018,-.0008,[-.42,-.10,.90],'r'],cn:[-1,.0018,.0008,[.42,.06,-.90],'b'],vn:[-1,.0018,-.0008,[.42,-.10,.90],'k']}),PIL=[PT,P9V];
/* ================= los cables ================= */
const HZ=haz(SC,{C1:['r',120],C2:['y',90],C3:['y',120],C4:['b',170],V1:['r',90],V2:['k',90]}),COR=corrientes(HZ,['C1','C2','C3','C4']);
/* ================= rótulos en la mesa ================= */
const RT={vm:mesaT(0,0,0,'TENSIÓN ΔV','en bornes de la pila'),am:mesaT(0,0,0,'INTENSIDAD I','del circuito')};
/* ================= lo que se mueve ================= */
mueven(PT.g,P9V.g);
