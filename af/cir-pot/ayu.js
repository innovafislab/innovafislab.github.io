/* ================= la ayuda de esta práctica ================= */
// El formato, en common/cir_ayt.js
{const RE=ayV('R','e'),VAB=ayV('V','AB'),Rn=n=>ayV('R',n);
ayFue(SRC,{d:'Empuja la corriente por el circuito: mantiene una tensión fija entre su borne rojo y su borne azul. Toma la energía del enchufe, donde la tensión es alterna, y la convierte en continua.'});
ayPol('am',AM,{n:'Polímetro naranja',t:'Amperímetro',d:'Mide la corriente <i>I</i> que entra en la caja. Va en serie: el circuito se corta y se cierra a través de él, y así toda la corriente lo atraviesa. Por dentro es casi un cable, 1 Ω, para no frenarla.',
 b:{mA:'Por aquí entra la corriente que se mide, de hasta 200 mA. Por dentro atraviesa una resistencia muy pequeña, y el polímetro mide la tensión que cae en ella. Lo protege un fusible.',COM:'Por aquí sale la corriente que ha entrado por mA, camino de la caja. Sale la misma que entra: un amperímetro no gasta corriente.',V:'Para medir tensiones y resistencias. En este polímetro queda libre, porque aquí mide la corriente.'}});
ayPol('vm',VM,{n:'Polímetro azul',t:'Voltímetro',d:'Mide la tensión '+VAB+' entre los dos bornes de la caja. Va en paralelo: los toca sin cortar nada. Por dentro tiene 10 MΩ, tanta resistencia que casi toda la corriente sigue por la caja.',
 b:{mA:'Para medir corrientes. En este polímetro queda libre: con el cable aquí, el polímetro sería casi un cable entre los dos bornes de la caja, y la dejaría en cortocircuito.'}});
const fue=()=>S.m===0?1:0;
ayCaj(CAJ,{i:fue,d:['Es la carga, '+RE+': la que recibe la potencia. Dentro hay 28 resistencias en fila, cada una con su interruptor. Cada columna es una década, y con 1, 2, 3 y 4 se forma cualquier cifra: 7 es 3 + 4.','Es la carga, '+RE+'. Ahora está fuera del circuito, y no le llega corriente. Dentro hay 28 resistencias en fila, cada una con su interruptor: con 1, 2, 3 y 4 de cada década se forma cualquier cifra.'],
 bn:'Está unido al punto B. Por aquí sale la corriente que ha atravesado la caja y vuelve a la fuente.',br:['Por aquí entra en la caja la corriente que viene del punto A, después de pasar por el amperímetro.','Por aquí entraba la corriente del punto A. Ahora está libre: el circuito está abierto, y no pasa corriente.'],ir:fue});
ayPla(PLA,{V:{c:[34],h:'f',t:'Entrada, punto '+ayV('V','0'),d:'Aquí llega la corriente de la fuente. La lámina de dentro une la pinza roja con '+Rn(1)+' y '+Rn(4)+', y la corriente se reparte entre las dos.'},
 M:{c:[41],h:'f',t:'Punto central',d:'Aquí se juntan '+Rn(1)+', '+Rn(2)+' y '+Rn(3)+'. La carga no se acumula en ningún punto: toda la corriente que llega por unas sale por las otras.'},
 A:{c:[48,54],h:'f',t:'Punto A',d:'Las dos medias columnas que une el puente amarillo son un mismo punto. Aquí llegan '+Rn(3)+', '+Rn(4)+', '+Rn(5)+' y '+Rn(6)+', y de aquí sale la corriente hacia la carga.'},
 B:{ti:[1,0],t:'Punto B',d:'Todos los agujeros de esta fila están unidos: es el hilo de abajo del dibujo. Aquí llegan '+Rn(2)+', '+Rn(5)+', '+Rn(6)+' y la vuelta de la carga, y por la pinza azul la corriente regresa a la fuente.'}},{d:'La fuente y las seis resistencias montadas aquí son, para la caja, como una sola fuente con su resistencia interna. Los agujeros llevan debajo láminas de metal: todo lo que toca la misma lámina queda unido.'});
ayPue('Un cable corto que une dos columnas para que las dos sean el mismo punto, el A. Así '+Rn(5)+' y '+Rn(6)+' caben una al lado de la otra, como en el dibujo.');
/* ----- las resistencias, las pinzas y las clavijas ----- */
['Lleva la corriente de la fuente al punto central.','Va del punto central a B: por ella vuelve a la fuente una parte de la corriente, sin pasar por la carga.','Une el punto central con A.','Une directamente la entrada de la fuente con A.','Va de A a B, igual que la carga: se reparten la corriente que llega a A.','Va de A a B, igual que la carga y que '+Rn(5)+': se reparten la corriente que llega a A.'].forEach((d,i)=>{AYP['r'+(i+1)]={n:'Resistencia de carbón',B:()=>[RR[i].B],t:'Resistencia '+Rn(i+1),v:()=>ayOh(RNO[i])+' ± 5 %',d:d+' '+ayTa(RNO[i])}});
const pz=(k,t,d)=>{AYP['p'+k]={n:'Pinza de cocodrilo',B:()=>[PZ[k].B],t,d}};
pz('r','Pinza roja','Trae a la placa la corriente que sale del borne positivo de la fuente. Muerde un hilo corto metido en un agujero: es como si tocara toda su columna.');
pz('b','Pinza azul','Por ella vuelve la corriente a la fuente. Sin este camino de vuelta no pasaría nada: para que haya corriente, el circuito tiene que ser un camino cerrado.');
pz('y','Pinza amarilla','Saca del punto A la corriente que va a la carga y la lleva primero al amperímetro.');
pz('k','Pinza negra','Devuelve al punto B la corriente que ha pasado por la caja.');
Object.assign(AYP,{cy:{n:'Borne rojo de la caja',B:()=>[TOR.B],t:'Clavija amarilla',v:()=>S.m===0?'fuera':'dentro',d:'Mete en la caja la corriente que viene del amperímetro. Con «Abierto» se saca: el circuito queda cortado, no pasa corriente, y el voltímetro mide la tensión que hay entre A y B sin carga.'},
 cg:{n:'Borne rojo de la caja',B:()=>[TOR.G.B],t:'Clavija del voltímetro',d:'Va enchufada en la parte de atrás de la amarilla. Así, el voltímetro mide justo en el borne de la caja, y no cuenta lo que se pierda en los cables.'},
 cn:{n:'Borne negro de la caja',B:()=>[GN.B],t:'Clavija del voltímetro',d:'Es la del borne COM. Va enchufada en la parte de atrás de la negra, justo en el otro borne de la caja.'},
 ck:{n:'Borne negro de la caja',B:()=>[EX.B],t:'Clavija negra',d:'Saca de la caja la corriente que la ha atravesado y la lleva de vuelta al punto B.'}});
/* ----- los cables ----- */
const ca=(id,H,k,t,d)=>{AYP[id]={n:'Cable',H:()=>H,c:()=>H.c[k],t,d}};
ca('wr',HF,'R','De la fuente a la placa','Lleva la corriente al circuito. Dentro, los electrones del cobre avanzan muy despacio, menos de una centésima de milímetro por segundo; pero todos arrancan a la vez, y por eso el efecto es inmediato.');
ca('wb',HF,'B','De la placa a la fuente','Cierra el circuito. Por él vuelve exactamente la misma corriente que sale por el cable rojo.');
ca('w1',HM,'Y1','Del punto A al amperímetro','Lleva al amperímetro la corriente que sale del punto A. Como no hay desvíos, es la misma que pasa después por la caja.');
ca('w2',HM,'Y2','Del amperímetro a la caja','La corriente llega a la caja después de atravesar el amperímetro. La caja tampoco la gasta: si se midiera a la salida, sería la misma.');
ca('wk',HM,'K','De la caja al punto B','Lleva de vuelta la corriente que ha atravesado la caja.');
for(const k of['G1','G2'])ca('w'+k,HM,k,'Cable del voltímetro','Casi no lleva corriente, menos de una millonésima de amperio: solo hace llegar al voltímetro la tensión de uno de los bornes de la caja.');
ca('wn',HN,'N','Cable de red','Trae la energía del enchufe. Toda la que reciben las resistencias, y se pierde en calor, ha entrado por aquí.');AYP.wn.red=1;
ayCir({sv:'src.v',re:'caj'})}
