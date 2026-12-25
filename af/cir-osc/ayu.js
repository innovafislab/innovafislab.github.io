/* ================= la ayuda de esta práctica ================= */
// El formato, en common/cir_ayt.js; osciloscopio, generador y sondas, en common/cir_ayo.js
{ayOsc(OS,()=>S.o,{li2:1,ch2:'Para una segunda señal, que se vería a la vez que la primera. Aquí no hay nada enchufado.'});
ayGen(GE,()=>S.g,{d:'Da la señal que se va a medir: una tensión que sube y baja y se repite siempre igual. Se eligen su forma, su frecuencia y su amplitud.'});
ayBif(BIF);
aySon('so',SUE,EXI.s,0,{g:'Toca el punto que se mide: aquí, el metal de la pinza roja. Al tirar de la funda hacia atrás asoma un ganchito, que lo abraza al soltarla.'});
ayPi('pr',SUE,EXI.r,1,'Pinza roja','Lleva la señal del generador. Su tensión sube y baja respecto a la pinza negra: unas veces es positiva y otras, negativa.','Cable del generador');
ayPi('pk',SUE,EXI.k,1,'Pinza negra','Es la masa del generador: el punto que se toma como 0 V. Una tensión se mide siempre entre dos puntos, y este es el segundo.','Cable del generador');
ayPi('pm',SUE,EXI.n,.62,'Pinza de masa','Une la masa del osciloscopio con la del generador, para que los dos partan del mismo 0 V. Por aquí vuelve la poca corriente que entra por la punta: sin ella, la pantalla se llena de ruido.','Sonda del canal 1');
/* ----- los cables ----- */
const ayCa=(id,H,k,n,t,d)=>{AYP[id]={n,H:()=>H,c:()=>H.c[k],k,t,d}};
ayCa('wg',HG,'G','Cable','Cable del generador','Es coaxial: el hilo que lleva la señal va por dentro, y alrededor hay una malla unida a la masa. La malla lo protege del ruido eléctrico de la sala.');
ayCa('ws',HS,'S0','Cable','Cable de la sonda','Lleva la señal al osciloscopio. También es coaxial: la malla que rodea al hilo es la masa, y no deja entrar el ruido eléctrico de la sala.');
ayCa('wr',HP,'R','Cable','Hilo rojo','Es el hilo central del cable coaxial: el que lleva la señal.');
ayCa('wk',HP,'K','Cable','Hilo negro','Es la malla del cable coaxial: la masa del generador, los 0 V.');
ayCa('wm',HM,'M0','Cable','Cable de masa','Une la malla de la sonda con su pinza pequeña. Cuanto más corto es, menos ruido recoge.');
ayCa('wo',HR,'O','Cable','Cable de red','Trae la corriente del enchufe. Su tercer hilo une la masa del osciloscopio a la tierra del edificio.');
ayCa('wn',HN,'N','Cable','Alimentación del generador','Viene de un adaptador, que baja a 5 V la tensión del enchufe.');
 ayuda({ini:['Pon el ratón encima de un aparato, de uno de sus mandos, de una pieza o de un cable, y aquí se explica qué es y qué papel tiene en el experimento. De cerca se distinguen también las partes más pequeñas. Si este recuadro tapa algo, púlsalo y se aparta.','Toca un aparato, uno de sus mandos, una pieza o un cable, y aquí se explica qué es y qué papel tiene en el experimento. De cerca se distinguen también las partes más pequeñas. Si este recuadro tapa algo, tócalo y se aparta.'],hl:Object.assign({gen:'gen.k'},...DO.K.map(([k])=>({[k]:'osc.'+k}))),toca:[]})}// ayuda
