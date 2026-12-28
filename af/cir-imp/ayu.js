/* ================= la ayuda de esta práctica ================= */
// Primero, qué papel tiene cada cosa en la práctica; cómo es por dentro, al final y solo si ayuda. El formato, en common/cir_ayt.js; osciloscopio, generador y sondas, en common/cir_ayo.js
{const V=ayV,VG=V('V','g'),VR=V('V','R'),Z=V('Z','eq'),D1='Δ'+V('V',1),D2='Δ'+V('V',2),DT='Δ<i>t</i>',R='<i>R</i>',L='<i>L</i>',pp=()=>S.p; // pp: 0, los dos componentes en el circuito; 1, la resistencia en el polímetro; 2, la bobina
ayOsc(OS,()=>S.o,{i:()=>S.p?1:0,d:['Muestra a la vez dos tensiones: en amarillo, la del generador, '+VG+'; en azul, la de la resistencia, '+VR+', que está en fase con la corriente. Con sus amplitudes se calcula el módulo de '+Z+', y con el retraso de la azul, el argumento.','Ahora falta un componente y el circuito está abierto: lo que dibuja no es la medida. Al volver a «Circuito» muestra la tensión del generador, '+VG+', y la de la resistencia, '+VR+'.']},{
 pan:'Aquí se ve el efecto de la bobina: la onda azul, que está en fase con la corriente, va retrasada respecto a la amarilla. Arriba, a la derecha, está la frecuencia <i>f</i> que hay que anotar.',
 v0:'Elige cuántos voltios vale cada cuadro para la onda amarilla, '+VG+'. Conviene que ocupe casi toda la altura sin salirse, para medirla mejor.',
 v1:'Elige cuántos voltios vale cada cuadro para la onda azul, '+VR+'. Es más baja que la amarilla y admite una escala que la agrande más.',
 'y0 y1':['Posiciones verticales','Suben y bajan cada onda. Para medir '+DT+' las dos tienen que estar centradas en el eje: si no, los cruces con él no son los pasos por cero voltios. Al pulsarlas, vuelven al centro.'],
 hs:'Elige cuánto tiempo vale cada cuadro. Con poco más de un periodo en la pantalla, '+DT+' ocupa más cuadros y se mide mejor.',
 'hp hor':'Corre las dos ondas a la vez hacia los lados. El retraso entre ellas no cambia: solo sirve para ver mejor los dos cruces que se miden.',
 tl:'Mantiene quieta la imagen: el osciloscopio empieza a dibujar cada vez que la onda del generador cruza este nivel, y todos los dibujos coinciden. Con las ondas quietas se puede medir el retraso entre ellas.',
 'm cur':['Cursores','Miden lo que va a la tabla. Dos líneas horizontales, en las dos crestas de una onda, dan '+D1+' o '+D2+'. Dos verticales, donde cada onda cruza el eje al subir, dan '+DT+'.'],
 sk:'Cada una cambia la casilla que tiene al lado en la pantalla. En el menú de los cursores, por ejemplo, se elige si miden tiempo o tensión, y en qué canal.',
 med:'El osciloscopio calcula automáticamente el periodo y las alturas de las ondas. Sirve para comprobar lo que se ha medido con los cursores.',
 auto:'Elige automáticamente las escalas. Sirve para recuperar las ondas si se pierden; después hay que volver a agrandarlas a mano, para que el error pese menos.',
 run:'Deja la imagen fija, para colocar los cursores con calma y para la captura de las dos ondas que pide la práctica. En verde vuelve a medir.',
 adq:'Con el promedio de varias pasadas el trazo sale más fino, y se ve mejor dónde está el centro de la línea al medir '+D1+' y '+D2+'.',
 'c0 c1':['Teclas de los canales','Encienden y apagan cada onda, y abren su menú: la 1 es la del generador, y la 2, la de la resistencia.'],
 ch1:'Aquí llega '+VG+', la tensión del generador. Es la que hay en la bobina y la resistencia juntas: la que se divide entre la corriente para obtener |'+Z+'|.',
 ch2:'Aquí llega '+VR+', la tensión de la resistencia, que dividida entre '+R+' da la corriente. El osciloscopio solo mide tensiones, y siempre respecto a la masa: por eso la resistencia, y no la bobina, tiene un extremo unido a ella.'});
ayGen(GE,()=>S.g,'Alimenta el circuito con una tensión senoidal de 50 kHz. El valor de '+Z+' depende de esa frecuencia: cuanto más deprisa cambia la corriente, más se opone a ella la bobina.',{
 pan:'Muestra la frecuencia y la amplitud elegidas. La práctica pide 50 kHz y 4 Vpp, de pico a pico. Con el circuito conectado la tensión baja un poco, y por eso '+VG+' se mide con el osciloscopio.',
 'k fle sk':['Rueda, flechas y teclas','Cambian la frecuencia y la amplitud. Con más frecuencia, la onda azul sale más baja y cambia el desfase. Con más amplitud crecen las dos ondas a la vez, y '+Z+' no cambia.'],
 onda:'Tiene que ser un seno. La impedancia relaciona una tensión y una corriente senoidales de la misma frecuencia; con una onda cuadrada, la azul tendría otra forma y no habría un desfase que medir.',
 'ch1 c0':'De aquí sale la señal. Dentro hay una resistencia de 50 Ω que no forma parte de '+Z+': el canal 1 mide la tensión que llega al circuito, ya descontada la que cae en ella.'});
/* ----- el polímetro ----- */
ayPol('pol',PM_,{n:'Polímetro',i:pp,t:['Medida de '+R+' y '+L,'Óhmetro','Medidor de bobinas'],d:['Mide cada componente solo, fuera del circuito: '+R+' y '+L+'. Con esos dos valores y la frecuencia se calcula '+Z+', para compararla con la que sale del osciloscopio. Ahora no hay nada entre sus pinzas.','Mide el valor real de '+R+'. Hace falta dos veces: para pasar de la tensión '+VR+' a la corriente y para calcular '+Z+'. El marcado puede fallar un 5 %.','Mide el valor real de '+L+', con el que se calcula '+Z+'. El marcado puede fallar un 10 %. Con el selector en Ω mide la resistencia de su hilo.']},{
 lcd:(q=>({i:()=>S.p?q.i():2,d:[...q.d,'Aquí se leen '+R+' y '+L+'. Ahora solo tiene un 1 a la izquierda, porque no hay nada entre las dos pinzas.']}))(ayLcd(PM_,'Aquí se leen '+R+' y '+L+'.',AYNO)),
 sel:'Elige lo que se mide: Ω para la resistencia y L para la bobina. En cada una, el alcance más pequeño en el que quepa la medida es el que da más cifras.',
 sOHM:['Ω, resistencias','Con esta función se mide '+R+', y también la resistencia del hilo de la bobina, unos 30 Ω, que la fórmula de '+Z+' no incluye porque casi no la cambia.'],
 sIND:['L, autoinducción','Con esta función se mide '+L+', la autoinducción de la bobina. Multiplicada por ω da la parte imaginaria de '+Z+'.'],
 'bV bC':['Bornes de las dos pinzas','El componente que se mide se conecta entre los dos. El polímetro hace pasar por él su propia corriente para medirlo: por eso hay que sacarlo antes del circuito.']});
/* ----- la placa ----- */
ayPla(PLA,{t:'Placa con el circuito',i:pp,d:['Aquí están en serie la bobina y la resistencia. Las dos juntas equivalen a una sola impedancia, '+Z+', que es lo que se quiere medir.','El circuito está abierto: la resistencia se está midiendo sola, entre las dos pinzas verdes del polímetro.','El circuito está abierto: la bobina se está midiendo sola, entre las dos pinzas verdes del polímetro.']},{e:{c:[NUD[0]],h:'f'},u:{c:[NUD[1]],h:'f'},m:{c:[NUD[2]],h:'f'}},{
 e:['Entrada del circuito','Aquí entra la corriente del generador. La tensión entre este punto y la masa es la de la bobina y la resistencia juntas, '+VG+': la que mide el canal 1.'],
 u:['Unión de la bobina y la resistencia','Aquí toca la sonda azul. La tensión entre este punto y la masa es la de la resistencia, '+VR+', que está en fase con la corriente.'],
 m:['Masa','Son los 0 V: las dos tensiones se miden respecto a este punto. Aquí se juntan la vuelta del generador y las dos pinzas de masa de las sondas.'],
 col:'Sus cinco agujeros están unidos por dentro: lo que se enchufa en una misma columna es el mismo punto del circuito. Este circuito solo necesita tres.'});
/* ----- la hoja ----- */
AYP.hoj={gr:1,t:'Esquema del circuito',m:()=>HOJ.W,B:()=>[HOJ.B],i:pp,d:['Es el circuito de la placa: sirve para comprobar dónde va cada pinza y cada sonda. El canal 1 mide '+VG+', la tensión de la bobina y la resistencia juntas, y el canal 2, '+VR+', la de la resistencia. Con las dos se obtiene '+Z+'.','Es el circuito completo. Ahora le falta la resistencia, que se está midiendo sola en el polímetro. Con «Circuito» vuelve a su sitio.','Es el circuito completo. Ahora le falta la bobina, que se está midiendo sola en el polímetro. Con «Circuito» vuelve a su sitio.']};
/* ----- los dos componentes ----- */
aySue('res',()=>[CR.B],{t:'Resistencia',v:()=>'1 kΩ ± 5 %',i:()=>S.p===1?1:0,d:['Se opone al paso de la corriente, y su valor, '+R+', es la parte real de '+Z+'. También permite conocer la corriente: como el osciloscopio solo mide tensiones, se mide la de la resistencia, '+VR+', y se divide entre '+R+'. '+ayTa(1000),'Está fuera del circuito para medir su valor real, '+R+'. En la placa, el polímetro mediría a la vez todo lo que está unido a ella. '+ayTa(1000)]});
AYP.bob=Object.assign({m:()=>CL_.g.matrixWorld,B:()=>[CL_.B]},ayAu({t:'Bobina',v:()=>'10 mH ± 10 %',i:()=>S.p===2?1:0,d:['Se opone a los cambios de la corriente, y por eso la corriente va retrasada respecto a la tensión del generador. Su parte en '+Z+' es la imaginaria, '+L+'ω, que crece con la frecuencia.','Está fuera del circuito para medir su valor real, '+L+', y también la resistencia de su hilo, con el selector en Ω.']},'Las líneas son su campo magnético, que cambia con la corriente.',()=>VIS&&!S.p));
ayPon('bob',{cod:{b:[-3.9,PI.H*1000+13.2,-3.9,3.9,PI.H*1000+14.4,3.9],mi:2.4},pat:{b:[-SEP*1000-1.2,PI.H*1000+.2,-1.6,SEP*1000+1.2,PI.H*1000+2.9,1.6]}},{
 cod:['El código 103','Indica el valor de '+L+' que da el fabricante: 10 y tres ceros, en microhenrios, es decir, 10 mH.'],
 pat:['El hilo de la bobina','Las patillas son los extremos de un hilo de cobre muy largo y muy fino, enrollado bajo la funda. Tiene unos 30 Ω: al lado de los 1000 Ω de la resistencia, casi no cambian '+Z+', y la fórmula no los cuenta.']});
/* ----- los cables: del generador a las dos pinzas, y de la placa, por las sondas, al osciloscopio ----- */
const cab=['Cable del generador','Une el generador con el circuito: la pinza roja, con su entrada, y la negra, con la masa.'],
 roj=ayAu(['Pinza roja','Une la salida del generador con la bobina. La corriente es alterna: a 50 kHz, cincuenta mil veces por segundo va en un sentido y vuelve en el contrario.'],AYCOR,()=>VIS&&!S.p),
 neg=ayAu(['Pinza negra','Cierra el circuito: generador, bobina, resistencia y otra vez el generador. La corriente es la misma en los tres, y por eso basta medirla en la resistencia. Es la masa, los 0 V.'],AYCOR,()=>VIS&&!S.p),
 son=[['Sonda del canal 1','Lleva al osciloscopio la tensión del generador, '+VG+', que en la pantalla es la onda amarilla. En ella se miden '+D1+' y el instante desde el que se cuenta el retraso.'],['Sonda del canal 2','Lleva al osciloscopio la tensión de la resistencia, '+VR+', que en la pantalla es la onda azul. Con ella se obtienen la corriente, dividiendo entre <i>R</i>, y el retraso, '+DT+'.']],
 mas=['Pinza de masa de la sonda','Fija los 0 V respecto a los que mide el osciloscopio. Las de las dos sondas van al mismo punto que la pinza negra: las masas de los aparatos están unidas entre sí, y en otro punto dejarían un componente en cortocircuito.'],
 x='Se deja en × 1: así, lo que se lee en la pantalla es la tensión del circuito. En × 10 llegaría diez veces menor, y habría que indicarlo en el menú del canal.',
 rin=['Pinzas del polímetro','Entre ellas se pone, con «Medir <i>R</i>» o «Medir <i>L</i>», el componente que se mide. Sus dos columnas no están unidas a nada más: así el polímetro mide ese componente y no el circuito entero.'];
AYP.bif=Object.assign({m:()=>BIF.W,B:()=>[BIF.B]},ayTx(cab));ayCab('wg',HG,'G',cab);
for(const i of[0,1]){aySon('s'+i,PLA,EXI['s'+i],son[i],{x});ayCab('ws'+i,HS,'S'+i,son[i]);ayPi('n'+i,PLA,EXI['n'+i],.62,mas);ayCab('wm'+i,HM,'M'+i,mas)}
ayPi('pr',PLA,EXI.r,1,roj);ayCab('wr',HP,'R',roj);ayPi('pk',PLA,EXI.k,1,neg);ayCab('wk',HP,'K',neg);
aySue('zon',()=>[ZON.B],rin);for(const k of['a','b']){aySue('p'+k,()=>[PZ[k].B],rin);ayCab('wp'+k,HO,k,rin)}
ayCir(Object.assign({gen:'gen.k',cr:'res',cl:'bob'},...DO.K.map(([k])=>({[k]:'osc.'+(k==='y1'?'y0':k)}))))}
