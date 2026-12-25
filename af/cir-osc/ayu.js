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
const ca=(id,H,k,t,d)=>{AYP[id]={n:'Cable',H:()=>H,c:()=>H.c[k],t,d}};
ca('wg',HG,'G','Cable del generador','Es coaxial: el hilo que lleva la señal va por dentro, y alrededor hay una malla unida a la masa. La malla lo protege del ruido eléctrico de la sala.');
ca('ws',HS,'S0','Cable de la sonda','Lleva la señal al osciloscopio. También es coaxial: la malla que rodea al hilo es la masa, y no deja entrar el ruido eléctrico de la sala.');
ca('wr',HP,'R','Hilo rojo','Es el hilo central del cable coaxial: el que lleva la señal.');
ca('wk',HP,'K','Hilo negro','Es la malla del cable coaxial: la masa del generador, los 0 V.');
ca('wm',HM,'M0','Cable de masa','Une la malla de la sonda con su pinza pequeña. Cuanto más corto es, menos ruido recoge.');
ca('wo',HR,'O','Cable de red','Trae la corriente del enchufe. Su tercer hilo une la masa del osciloscopio a la tierra del edificio.');
ca('wn',HN,'N','Alimentación del generador','Viene de un adaptador, que baja a 5 V la tensión del enchufe.');AYP.wo.red=AYP.wn.red=1;
ayCir(Object.assign({gen:'gen.k'},...DO.K.map(([k])=>({[k]:'osc.'+k}))),'las teclas de los aparatos')}
