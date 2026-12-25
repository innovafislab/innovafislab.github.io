/* ================= la ayuda: osciloscopio, generador, sondas y pinzas ================= */
// Va detrás de cir_ayt.js, que explica el formato
const ayTe=(L,x,y,w,h,z,t,d,k={})=>Object.assign({b:ayC(x,y,w,h,z),t,d},k);
/* ----- el osciloscopio digital. o(): su estado; p: textos propios de la práctica (d, el aparato; ch1 y ch2, lo que llega a cada entrada) ----- */
function ayOsc(O,o,p={}){AYP.osc={gr:1,g:()=>O.g,n:'Osciloscopio',m:()=>mul(O.W,O.F0),B:()=>[O.B,O.R.B],t:'Osciloscopio',d:p.d||'Dibuja cómo cambia una tensión con el tiempo. Es digital: mide la tensión hasta cien millones de veces por segundo, guarda los números y une los puntos en la pantalla.'};
 const K={};for(const [k,x,y] of DO.K)K[k]=[x,y];const ru=(k,t,d,v)=>({r:ayR(...K[k],7.6,14),t,d,v}),T={};for(const [k,x,y,w,h] of DO.B)T[k]=[x,y,w,h];const te=(k,t,d,v)=>({b:ayC(...T[k],2.8,-1),t,d,v}),[a,b,c,d]=DO.L,on=()=>!O.off,es=i=>()=>on()?osVx(o().c[i].v)+'/div':'';
 ayPon('osc',{pan:{b:[a,b,-5,c,d,0],t:'Pantalla',d:'La tensión, en vertical, frente al tiempo, en horizontal. Los números de los bordes dicen cuánto vale cada cuadro. Solo muestra lo que ha medido: tocar los mandos no cambia la señal.'},
  v0:ru('v0','Escala vertical de CH1','Dice cuántos voltios vale cada cuadro en vertical. Al girarla, la onda se ve más alta o más baja, pero su tensión es la misma: es como acercar o alejar la vista.',es(0)),
  v1:ru('v1','Escala vertical de CH2','Dice cuántos voltios vale cada cuadro para el canal 2. Cada canal tiene su escala, así que dos ondas de la misma altura pueden tener tensiones distintas.',es(1)),
  y0:ru('y0','Posición vertical de CH1','Sube o baja la onda sin deformarla. El 1 amarillo de la izquierda de la pantalla marca dónde quedan los 0 V. Al pulsarla, vuelve al centro.'),
  y1:ru('y1','Posición vertical de CH2','Sube o baja la onda del canal 2 sin deformarla. El 2 azul de la izquierda de la pantalla marca dónde quedan sus 0 V. Al pulsarla, vuelve al centro.'),
  hs:ru('hs','Escala horizontal','Dice cuánto tiempo vale cada cuadro en horizontal. Conviene que lo que se mide ocupe casi toda la pantalla: así, el error de lectura pesa menos.',()=>on()?osTx(o().t)+'/div':''),
  hp:ru('hp','Posición horizontal','Corre la onda hacia los lados sin deformarla. Lo que mueve es el instante del disparo, marcado arriba con una T. Al pulsarla, vuelve al centro.'),
  tl:ru('tl','Nivel de disparo','El osciloscopio empieza a dibujar cuando la tensión cruza este nivel. Como cada dibujo empieza en el mismo punto de la onda, todos caen uno encima de otro y la imagen se queda quieta.'),
  m:ru('m','Rueda multifunción','Mueve lo que esté elegido en la pantalla: aquí, los cursores. Al pulsarla se cierra el menú.'),
  auto:te('auto','Ajuste automático','Busca la señal y elige solo las escalas y el disparo. Es la salida más rápida cuando la onda se ha perdido de vista.'),
  run:te('run','Marcha y parada','En verde, mide y dibuja sin parar. En rojo, la última imagen se queda fija y se puede leer con calma.',()=>on()?o().run?'midiendo':'parado':''),
  cur:te('cur','Cursores','Enciende dos líneas que se mueven por la pantalla. El aparato dice dónde está cada una y la diferencia entre las dos: sirven para medir tiempos y tensiones.',()=>on()?o().cu.on?'SÍ':'NO':''),
  med:te('med','Medidas','Abre el menú de las medidas automáticas: el aparato calcula solo el periodo, la frecuencia, el valor de pico a pico o el eficaz.'),
  adq:te('adq','Adquirir','Elige cómo toma los datos: tal como llegan o con el promedio de varias pasadas, que limpia el ruido.'),
  util:te('util','Utilidad','Ajustes generales del aparato, como el idioma o el sonido.'),
  hor:te('hor','Centrar el disparo','Lleva el instante del disparo al centro de la pantalla.'),
  mat:te('mat','Operaciones','Dibuja una curva calculada con los dos canales: su suma o su resta.'),
  c0:te('c0','Tecla del canal 1','Enciende y apaga el canal, y abre su menú. En él se elige el acoplo: CC deja pasar la señal entera, y CA le quita la parte que no cambia.',()=>on()?o().c[0].on?'SÍ':'NO':''),
  c1:te('c1','Tecla del canal 2','Enciende y apaga el canal, y abre su menú, con el acoplo: CC deja pasar la señal entera, y CA le quita la parte que no cambia.',()=>on()?o().c[1].on?'SÍ':'NO':''),
  tme:te('tme','Menú del disparo','Elige con qué canal se dispara, y si el dibujo empieza cuando la tensión sube o cuando baja.'),
  for:te('for','Forzar el disparo','Dibuja una pasada aunque la señal no cruce el nivel de disparo.'),
  cop:te('cop','Copiar','Guarda la imagen de la pantalla en una memoria USB.'),
  sk:{b:ayC(190.4,(DO.sk[0]+DO.sk[4])/2,13,DO.sk[0]-DO.sk[4]+8,2.2,-1),t:'Teclas del menú',d:'Cada una cambia la casilla que tiene al lado en la pantalla. Lo que hacen depende del menú que esté abierto.'},
  on:{b:ayC(24.8,13.3,18,9.6,1,-3),v:()=>on()?'SÍ':'NO',t:'Interruptor',d:'Enciende y apaga el osciloscopio.'},
  usb:{b:ayC(71.3,14.6,14,6.6,1,-6),t:'Entrada USB',d:'Para la memoria en la que se guarda la imagen con la tecla Copiar.'},
  ch1:{r:ayR(...DO.ch[0],11.4,p.li1?6:52,-6),t:'Entrada del canal 1',d:p.ch1||'Aquí llega la señal que trae la sonda. La entrada tiene 1 MΩ: pide tan poca corriente que el circuito casi no nota que lo están midiendo.'},
  ch2:{r:ayR(...DO.ch[1],11.4,p.li2?6:52,-6),t:'Entrada del canal 2',d:p.ch2||'Aquí llega la señal de la segunda sonda. Dentro del aparato, la masa de los dos canales es la misma: por eso las dos pinzas de masa van al mismo punto.'},
  cal:{b:[288.5,4,0,299,20.4,6],t:'Salida para probar las sondas',d:'Da una onda cuadrada de 5 V ya conocida. Al enganchar en ella una sonda se comprueba que no deforma la señal.'},
  rej:{b:[40,30,-74,261,122,-58],t:'Rejillas',d:'Por aquí sale el calor de los circuitos de dentro.'},
  red:{b:[-62,16,-64,12,54,-24],t:'Cable de red',d:'Trae la corriente del enchufe. Su tercer hilo une la caja, y con ella la masa de las sondas, a la tierra del edificio.'}})}
/* ----- el generador. g(): su estado; p: d, qué hace en la práctica ----- */
function ayGen(O,g,p){AYP.gen={gr:1,g:()=>O.g,n:'Generador de señales',m:()=>mul(O.W,O.F0),B:()=>[O.B,O.R.B],t:'Generador de señales',d:p.d};const T={},[a,b,c,d]=GD.L,z=GD.zp*1000,on=()=>!O.off;for(const [k,x,y] of GD.B)T[k]=[x,y,9.4,7.2];const te=(k,t,d,v)=>({b:ayC(...T[k],2.4,z),t,d,v}),bn=(i,t,d,l)=>({r:ayR(...GD.ch[i],8.6,l?16:64,z),t,d}),co=v=>String(v).replace('.',',').replace('-','−');
 ayPon('gen',{pan:{b:[a,b,z-3,c,d,z+.6],v:()=>on()?co(+(g().f>=1000?g().f/1000:g().f).toPrecision(4))+(g().f>=1000?' kHz':' Hz'):'',t:'Pantalla del generador',d:'Arriba, en amarillo, lo que sale por el canal 1: la forma, la frecuencia y la amplitud. Esta va de pico a pico: 2 Vpp es una onda que sube hasta 1 V y baja hasta −1 V.'},
  k:{r:ayR(...GD.K,11.8,16,z),t:'Rueda',d:'Cambia lo que esté elegido en la pantalla, y dentro de ello, la cifra resaltada.'},
  sk:{b:ayC(95.8,(GD.sk[0]+GD.sk[4])/2,12,GD.sk[0]-GD.sk[4]+7,2.8,z),t:'Teclas del menú',d:'Eligen lo que cambia la rueda: la frecuencia, la amplitud, el desplazamiento (cuánto sube o baja toda la onda), el ciclo o la fase.'},
  onda:te('onda','Forma de la onda','Cambia de una onda a la siguiente: senoidal, cuadrada y triangular.',()=>on()?GDW[g().w]:''),
  mod:te('mod','Modulación','Hace que la onda cambie sola con el tiempo; por ejemplo, que recorra muchas frecuencias seguidas. En esta práctica no se usa.'),
  sis:te('sis','Ajustes','El sonido de las teclas, el brillo de la pantalla y otros ajustes del aparato.'),
  med:te('med','Frecuencímetro','El aparato deja de dar una señal y mide la frecuencia de la que le llegue por ENTRADA. En esta práctica no se usa.'),
  fle:{b:ayC((T.izq[0]+T.der[0])/2,T.izq[1],22,7.2,2.4,z),t:'Flechas',d:'Eligen qué cifra cambia la rueda: una grande, para ir deprisa, o una pequeña, para afinar.'},
  ok:te('ok','OK','Enciende o apaga las dos salidas a la vez, sin tocar los ajustes.'),
  c0:te('c0','Encender el canal 1','Da o quita la señal en la salida CH1. La luz verde de su conector dice si está encendida.',()=>on()?g().on?'SÍ':'NO':''),
  c1:te('c1','Encender el canal 2','Da o quita la señal en la salida CH2.',()=>on()?g().o2?'SÍ':'NO':''),
  on:{r:ayR(...GD.PW,9,2,z),v:()=>on()?'SÍ':'NO',t:'Interruptor',d:'Enciende y apaga el generador.'},
  ent:bn(0,'Entrada','Para una señal de fuera, cuando el aparato se usa como frecuencímetro. Aquí queda libre.',1),
  ch1:bn(1,'Salida del canal 1',p.ch1||'De aquí sale la señal. Por dentro lleva 50 Ω en serie: cuando el circuito pide corriente, una parte de la tensión se queda en ellos, y fuera llega un poco menos.'),
  ch2:bn(2,'Salida del canal 2','Puede dar una segunda señal, independiente de la primera. Aquí queda libre.',1),
  ali:{b:[84,6,-214,124,30,-176],t:'Alimentación',d:'El generador funciona con los 5 V de un adaptador. Al lado están las tomas para manejarlo desde un ordenador.'}})}
/* ----- piezas alargadas: marco con el origen en la punta y el eje z hacia el cable. O: su aparato; e: la salida de su cable (EXI); l: lo que mide, de la punta a esa salida (m) ----- */
const ayEj=(O,e,l)=>{let M=null;return ()=>mul(O.W,M||(M=ciEje(e.p.clone().addScaledVector(e.d,-l).toArray(),e.d.toArray())))};
// una sonda, en tres partes. id: su clave; i: canal; O, el aparato en el que está dibujada
function aySon(id,O,e,i,tx={}){const m=ayEj(O,e,SOL-.0004),c=['amarillo','azul'][i],n='Sonda del canal '+(i+1);
 AYP[id]={n,m,z:[[0,0,9.6,-2,150]],pf:[[-1.2,2],[27,4.6],[49,8.8],[86,8.6],[119,6.6],[156,2.4]],t:n,d:tx.d||'Lleva al osciloscopio la tensión que hay entre su gancho y su pinza de masa. El aro '+c+' dice en qué canal está enchufada.'};
 ayPon(id,{g:{r:[0,0,6.4,-2.5,60],pf:[[-1.2,2],[27,4.6],[49,8.8],[60.6,5.2]],t:'Gancho de la sonda',d:tx.g||'Toca el punto que se quiere medir. Al tirar de la funda hacia atrás asoma un ganchito de metal, que abraza el hilo al soltarla.'},
  x:{b:[-3.6,5,91,3.6,9,105],mi:1.6,v:()=>'× 1',t:'Conmutador × 1 y × 10',d:'En × 10, al osciloscopio le llega solo la décima parte de la tensión, y la sonda le pide al circuito diez veces menos corriente. Aquí está en × 1.'}})}
// una pinza de cocodrilo. k: su tamaño
const ayPi=(id,O,e,k,t,d,n='Pinza')=>{AYP[id]={n,m:ayEj(O,e,.0495*k),z:[[0,0,6*k,-2*k,51*k]],pf:[[-1.6*k,1.9*k],[10*k,3.1*k],[25*k,5.1*k],[30*k,5.1*k],[50.4*k,2.3*k]],t,d}};
/* ----- donde el cable del generador se abre en dos ----- */
const ayBif=O=>{AYP.bif={n:'Cable del generador',m:()=>O.W,B:()=>[O.B],t:'Donde se abre el cable',d:'El cable del generador es coaxial: un hilo central que lleva la señal y una malla que lo rodea. Aquí se separan: el hilo sigue por el cable rojo, y la malla, que es la masa, por el negro.'}};
