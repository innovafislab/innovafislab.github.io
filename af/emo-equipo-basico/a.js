/* ================= el montaje de la ficha ================= */
// El osciloscopio va encima del bastidor en el que están el generador de funciones y la fuente. Un cable rojo y otro negro llevan la señal del generador al canal I. El polímetro se conecta en paralelo: en las dos primeras partes, con el generador, sobre las clavijas del osciloscopio; en la tercera, con la fuente B
const YOS=.0890,BAS=bastidorH({k:'bas',cl:{s:['r',76],m:['k',58]}}),OSC=osciloscopioH({k:'osc',y:YOS,trazo:(x,X,Y,s,u)=>senal(x,X,Y,s,u),cl:{s:['r',-96],m:['k',-84]}}),MUL=polimetro({k:'mul',col:'az',pos:'ACV20',cl:{V:['r',-60],COM:['k',-120]}});
// las dos clavijas del polímetro que cambian de sitio, cada una en su grupo, con su espiga
const VCL=['r','k'].map((c,i)=>{const O=apa('vc'+i);O.B=new Cuerpo(O.g);O.e=clav(O.B,MX(),c,0);espiga(O.B,MX());O.B.done();O.cab=()=>O.sal(O.e);return O});
/* ================= los cables ================= */
// S1 y S2, del generador al osciloscopio; V1 y V2, del polímetro; M1 y M2, los de la red
const HZ=haz(SC,{S1:['r',110],S2:['k',110]}),HV=haz(SC,{V1:['r',130],V2:['k',130]}),HR=haz(SC,{M1:['n',110],M2:['n',110]},{r:.0032});
/* ================= rótulos en la mesa ================= */
const RT={mul:mesaT(0,0,0,'TENSIÓN EFICAZ','salida del generador',.140)};
/* ================= lo que se mueve ================= */
mueven();
const FIJA=()=>VCL.map(o=>o.g); // lo que se lleva de un sitio a otro (emo_des.js)
