/* ================= el montaje de la ficha ================= */
// Circuito inductor (cables rojos): el generador y la bobina de excitación, de 1200 espiras. Circuito inducido (amarillos): el solenoide que se mide, en paralelo con los dos condensadores de la caja. Los azules llevan la señal al osciloscopio
const OSC=osciloscopio2({k:'osc',trazo:(x,X,Y,s,u)=>senal(x,X,Y,s,u),cl:{s:['b',-104],m:['b',-76]}}),GEN=generador({k:'gen',cl:{s:['r',-108],m:['r',-72]}}),EXC=excitadora('exc',{cl:{i:['r',122],d:['r',46]}});
const CAJ=cajaC('caj',{cl:{oa:[2,-1,-1,'b',108],ob:[2,-1,1,'b',128],ba:[2,1,-1,'y',18],bb:[2,1,1,'y',-18]},cond:[[2,-1,'1 nF',1],[2,1,'470 pF',0,1]]}),SOS=SOL.map((q,i)=>solenoide('so'+i,i));
// las dos clavijas amarillas que se cambian de un solenoide a otro: cada una en su grupo, con la salida del cable hacia +x
const PLG=[-1,1].map(s=>{const O=apa('plg');O.B=new Cuerpo(O.g);O.e=clav(O.B,MX(0,0,0),'y',0);espiga(O.B,MX());O.B.done();O.s=s;O.cab=()=>O.sal(O.e);return O});
/* ================= los cables ================= */
// R1 y R2, del generador a la bobina de excitación; Y1 e Y2, del solenoide a la caja (1, el nudo de atrás); B1 y B2, de la caja al osciloscopio; M1 y M2, los de la red
const HZ=haz(SC,{R1:['r'],R2:['r'],Y1:['y'],Y2:['y'],B1:['b'],B2:['b']}),HR=haz(SC,{M1:['n',110],M2:['n',110]},{r:.0032}),COR=corrientes(HZ,['R1','R2','Y1','Y2']);
/* ================= rótulos en la mesa ================= */
// el profesor, 29 dic 2026, 01:08: «lo que escribes abajo en la mesa que pone 300 espiras, pues […] tienes que poner si esa es la segunda bobina, y la que sea el solenoide, poner el solenoide también en la mesa»
const RT={so:mesaT(0,0,0,'SOLENOIDE, 300 ESPIRAS','Ø 40 mm,  l = 160 mm',.150),exc:mesaT(0,0,0,'BOBINA DE','EXCITACIÓN',.150),caj:mesaT(0,0,0,'CONDENSADORES, 1,47 nF','1 nF y 470 pF en paralelo',.140)};
/* ================= la hoja con el esquema (lo que lleva impreso, en esq.js) ================= */
let ESQ=null;const HOJA=hoja('ho',{w:.2970,h:.2100,K:5.2,pinta:(x,W)=>{if(ESQ){x.scale(W/210,W/210);ESQ(x)}}});HOJA.g.userData.noFit=true; // no cuenta para el encuadre: ocupa el hueco que dejan los demás
/* ================= lo que no se ve: corriente por los cables y campos de las dos bobinas ================= */
const AUG=new THREE.Group();EXC.g.add(AUG);AUG.visible=false;
/* ================= lo que se mueve ================= */
mueven();const FIJA=()=>[...SOS,...PLG].map(o=>o.g); // lo que se lleva de un sitio a otro (emo_des.js)
