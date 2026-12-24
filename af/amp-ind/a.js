/* ================= el montaje ================= */
// (en la comprobación física, las piezas de estos aparatos cuentan por separado: ,sobremesa( ,generador( ,primaria( ,polimetro( ,solenoide( )
// Circuito de la primaria (rojo y azul): el generador, el amperímetro y la bobina de campo. En la salida del generador, el polímetro de sobremesa mide la frecuencia. La bobina de inducción (amarillo y negro) va dentro de la de campo, y el voltímetro mide la tensión que aparece en ella
// Las siete bobinas de inducción, en el orden de siempre: espiras, diámetro y longitud del devanado, grueso del hilo y corriente máxima
SOL.splice(0,7,{n:300,d:.041,l:.160,w:.00050,i:'1,2 A'},{n:200,d:.041,l:.105,w:.00050,i:'1,2 A'},{n:100,d:.041,l:.053,w:.00050,i:'1,2 A'},{n:300,d:.033,l:.160,w:.00050,i:'1,2 A'},{n:300,d:.026,l:.160,w:.00050,i:'1,2 A'},{n:150,d:.026,l:.160,w:.00100,i:'4 A'},{n:75,d:.026,l:.160,w:.00100,i:'4 A'});
const BMU=sobremesa({k:'bmu',cl:{Hz:['r',-58],COM:['b',-40]}}),GEN=generador({k:'gen',a:-143.7*DEG,cl:{s:['r',-50],m:['b',-24]}}),PRI=primaria('pri',{cl:{i:['r',-40],d:['b',215]}});
const AMM=polimetro({k:'amm',col:'am',pos:'ACA200m',cl:{mA:['r',-112],COM:['r',-62]}}),VOL=polimetro({k:'vol',col:'az',pos:'ACV2',cl:{V:['y',-122],COM:['k',-136]}});
const SEC=SOL.map((_,i)=>solenoide('so'+i,i));
// las clavijas del polímetro de sobremesa, enchufadas en la espalda de las del circuito
{const B=new Cuerpo(GEN.g);GEN.cl.s2=clav(B,GEN.cl.s.m,'r',-96);GEN.cl.m2=clav(B,GEN.cl.m.m,'b',-84);GEN.B2=B;B.done()}
// las dos clavijas que se cambian de una bobina de inducción a otra, cada una en su grupo: la amarilla va al borne V del voltímetro y la negra, al COM
const PLG=[['y',-1],['k',1]].map(([c,s])=>{const O=apa('plg');O.B=new Cuerpo(O.g);O.e=clav(O.B,MX(0,0,0),c,0);O.B.done();O.s=s;O.cab=()=>O.sal(O.e);return O});
/* ================= los cables ================= */
// P1, del generador al amperímetro; P2, del amperímetro a la primaria; P3, de la primaria al generador; F1 y F2, del generador al polímetro de sobremesa; S1 y S2, de la bobina de inducción al voltímetro; M1 y M2, los de la red
const HZ=haz(SC,{P1:['r',150],P2:['r',110],P3:['b',170],F1:['r',80],F2:['b',80]}),HS=haz(SC,{S1:['y',150],S2:['k',150]},{mov:true}),HR=haz(SC,{M1:['n',110],M2:['n',110]},{r:.0032});
/* ================= rótulos en la mesa ================= */
const RT={amm:mesaT(0,0,0,'INTENSIDAD I_e_f','en la bobina primaria',.150),vol:mesaT(0,0,0,'TENSIÓN V_e_f','en la bobina secundaria',.150),sec:mesaT(0,0,0,'SECUNDARIA: 300 ESPIRAS, Ø 41 mm','toca otra bobina para cambiarla',.240,2400)};
/* ================= lo que se mueve ================= */
mueven(...SEC.map(o=>o.g),...PLG.map(o=>o.g));
