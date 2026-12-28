/* ================= la ayuda de esta práctica ================= */
// Primero, qué papel tiene cada cosa en la práctica; cómo es por dentro, al final y solo si ayuda. El formato, en common/cir_ayt.js; osciloscopio, generador y sondas, en common/cir_ayo.js
{const V=ayV,VPP=V('V','pp'),VP=V('V','p'),T='<i>T</i>';
ayOsc(OS,()=>S.o,'Es el aparato que se aprende a manejar. Dibuja cómo cambia con el tiempo la tensión que da el generador, y en ese dibujo se miden el periodo, la frecuencia y la amplitud. Sus mandos no cambian la señal, solo cómo se ve.',{
 pan:'Aquí se mide contando cuadros: en horizontal, lo que dura una oscilación completa, el periodo; en vertical, la distancia entre la cresta de abajo y la de arriba, '+VPP+'. Los números del borde indican cuánto vale cada cuadro.',
 v0:'Elige cuántos voltios vale cada cuadro en vertical. En la parte 2 se ajusta para que la onda ocupe casi toda la altura sin salirse: así, el error al medir '+VPP+' pesa menos. La tensión de la señal no cambia.',
 y0:'Sube o baja la onda. En la parte 2 sirve para centrarla y que se vean las dos crestas. El 1 amarillo de la izquierda marca los cero voltios. Al pulsarla, vuelve al centro.',
 hs:'Elige cuánto tiempo vale cada cuadro. En la parte 1 se cambia con cada frecuencia: si cada cuadro vale más o menos la décima parte del periodo, un periodo entero ocupa unos diez cuadros y se mide bien.',
 'hp hor':'Corre la onda hacia los lados. En la parte 1 se lleva su comienzo a la izquierda, para que quepa un periodo entero. Al pulsar la rueda, o la tecla HOR, vuelve al centro.',
 tl:'Mantiene quieta la imagen: el osciloscopio empieza a dibujar cada vez que la onda cruza este nivel, y todos los dibujos coinciden. Si se sube por encima de la onda, la imagen corre y no se puede medir.',
 tme:'Elige si el dibujo empieza cuando la tensión sube o cuando baja. Cambia el punto de la onda por el que se empieza a dibujar; el periodo y la amplitud son los mismos.',
 for:'No hace falta en esta práctica. Obliga a dibujar aunque la onda no cruce el nivel de disparo, y solo se usa si en el menú del disparo está puesto el modo normal.',
 'm cur':['Cursores','Con ellos se mide. La tecla enciende dos líneas y la rueda las mueve: en la parte 1, una al principio y otra al final de un periodo; en la parte 2, una en cada cresta. Debajo sale la diferencia, Δ'+T+' o Δ<i>V</i>.'],
 med:'El osciloscopio calcula automáticamente el periodo, la frecuencia, '+VPP+' y el valor eficaz. En esta práctica sirve para comprobar lo que se ha medido antes con los cursores.',
 auto:'Elige automáticamente las escalas y el disparo. Sirve para recuperar la onda cuando se pierde; después hay que afinar las escalas a mano para medir bien.',
 run:'En rojo, la imagen se queda fija y los cursores se colocan con calma. En verde vuelve a medir. Si se cambia algo en el generador, tiene que estar en verde para verlo.',
 adq:'Elige cómo toma los datos. Con el promedio de varias pasadas se limpia el ruido, y las crestas se miden mejor.',
 c0:'Enciende y apaga el canal en el que está la señal, y abre su menú. Se deja en CC, para ver la tensión entera: en CA se pierde la parte que no cambia con el tiempo.',
 'v1 y1 c1 ch2':{t:'Canal 2',v:null,d:'No se usa en esta práctica: sirve para ver una segunda señal a la vez, y aquí solo hay una, la del canal 1.'},
 sk:'Cada una cambia la casilla que tiene al lado en la pantalla. Con ellas se elige, por ejemplo, si los cursores miden tiempo o tensión, o qué medidas hace automáticamente el aparato.',
 ch1:'Aquí llega la señal que se mide, por la sonda. Su resistencia es de 1 MΩ: por ella pasa tan poca corriente que la tensión no cambia al medirla.',
 cal:'No se usa en esta práctica. Da una onda cuadrada conocida, de 5 V, para comprobar que la sonda funciona bien.'},{li2:1});
ayGen(GE,()=>S.g,'Da la señal que se mide, con una frecuencia y una amplitud conocidas. Así se puede comparar lo que se mide en el osciloscopio con lo que se ha puesto aquí.',{
 pan:'Muestra la frecuencia y la amplitud elegidas. Con esa frecuencia se compara la que se mide en la parte 1. La amplitud es de pico a pico, '+VPP+': el doble de '+VP+'.',
 'k fle':['Rueda y flechas','Cambian el valor elegido. En la parte 1 se ponen seis frecuencias, de 50 Hz a 10 kHz, y en la parte 2, cinco amplitudes. Las flechas eligen la cifra que mueve la rueda.'],
 sk:'Eligen qué cambia la rueda. En esta práctica hacen falta dos: FREC, para la parte 1, y AMPL, para la parte 2.',
 onda:'Cambia entre seno, cuadrada y triangular. Las medidas se hacen con el seno; al final se prueba con las otras, porque en ellas el valor eficaz ya no es '+VP+'/√2.',
 'ch1 c0':'De aquí sale la señal que se mide. La tecla CH1 la da o la corta, y la luz verde del conector dice si está puesta.'});
/* ----- los cables: del generador a las dos pinzas, y de ellas, por la sonda, al osciloscopio ----- */
const cab=['Cable del generador','Lleva la señal del generador a las dos pinzas, que es donde la toma la sonda.'],
 son=['Sonda del canal 1','Lleva la señal al osciloscopio. Mide la tensión entre su gancho, que está en la pinza roja, y su pinza de masa, que está en la negra: por eso hacen falta las dos conexiones.'],
 mas=['Pinza de masa','Une los cero voltios del osciloscopio con los del generador. Sin ella, el osciloscopio no tiene respecto a qué medir, y en la pantalla solo sale ruido.'],
 roj=ayAu(['Pinza roja','Por ella sale la señal: su tensión sube y baja respecto a la negra, y eso es lo que se ve dibujado en la pantalla.'],'El signo indica cuál de las dos es la positiva en cada momento.',()=>VIS),
 neg=ayAu(['Pinza negra','Es la masa del generador, los cero voltios. La tensión de la señal se mide respecto a ella.'],'El signo indica cuál de las dos es la positiva en cada momento.',()=>VIS);
AYP.bif=Object.assign({m:()=>BIF.W,B:()=>[BIF.B]},ayTx(cab));ayCab('wg',HG,'G',cab);
aySon('so',SUE,EXI.s,son,{x:'Se deja en × 1: así, lo que se lee en la pantalla es la tensión de la señal. En × 10 llegaría diez veces menor, y habría que indicarlo en el menú del canal.'});ayCab('ws',HS,'S0',son);
ayPi('pm',SUE,EXI.n,.62,mas);ayCab('wm',HM,'M0',mas);ayPi('pr',SUE,EXI.r,1,roj);ayCab('wr',HP,'R',roj);ayPi('pk',SUE,EXI.k,1,neg);ayCab('wk',HP,'K',neg);
ayCir(Object.assign({gen:'gen.k'},...DO.K.map(([k])=>({[k]:AYL['osc.'+k]?'osc.'+k:k==='cur'?'osc.m':'osc.v1'}))),'las teclas de los aparatos')}
