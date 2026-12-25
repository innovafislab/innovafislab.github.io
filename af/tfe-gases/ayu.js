/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const cab=()=>CAB[TALL?'T':'S'].B,Y0F=FUN.y0,tb=(u0,u1,v0,v1,w0=-.0060,w1=.0060)=>zCaja(u0,u1,v0,v1,w0,w1,GM,TUB);
ayuda({AP:{
 bot:{n:'Botella de 10 litros',p:[GB],d:'Guarda el aire cuya capacidad calorífica se mide. Como está cerrada, el aire se calienta casi a volumen constante: suben su temperatura y su presión. Es de 10 litros para que tarde en perder el calor por las paredes.'},
 man:{n:'Manómetro inclinado',p:[GM,GTR],d:'Mide cuánto sube la presión del aire al calentarlo, Δ<i>p</i>. Con ella y con el calor que ha dado el filamento se calcula la capacidad calorífica, <i>C</i><sub>V</sub>. Está inclinado para poder leer subidas muy pequeñas, de una décima de milibar.'},
 fue:{n:'Fuente universal',p:[GF],d:'Da la corriente que calienta el filamento. Con su tensión se elige cuánto calor recibe el aire en cada segundo. Se usa la salida continua, la de los dos mandos redondos.'},
 est:{n:'Estación meteorológica',p:[GE],d:'Da la presión <i>p</i> y la temperatura <i>T</i> del laboratorio, que son también las del aire de la botella antes de calentarlo. Se anotan antes de empezar.'},
 pul:{n:'Pulsador',p:[GP],d:'Deja pasar corriente solo mientras se aprieta su botón blanco. Así el aire recibe calor durante un tiempo corto, de 1 a 3 segundos. Al soltarlo hay que leer enseguida lo que ha subido la presión, porque el aire empieza a enfriarse.'},
 vol:{n:'Voltímetro',p:[GV],d:'Mide <i>U</i>, la tensión del filamento mientras calienta el aire. Con la corriente y el tiempo da el calor que recibe ese aire: Δ<i>Q</i> = <i>U I</i> Δ<i>t</i>. Marca cero hasta que se aprieta el pulsador, porque no pasa corriente.'},
 amp:{n:'Amperímetro',p:[GA],d:'Mide <i>I</i>, la corriente del filamento mientras calienta el aire. Está en serie con él: toda la corriente que da calor pasa por aquí. Marca cero hasta que se aprieta el pulsador.'},
 cro:{n:'Cronómetro',p:[GR],d:'Mide Δ<i>t</i>, el tiempo que el filamento ha estado dando calor. Se pone en marcha al apretar el pulsador y se para al soltarlo. Se maneja con la otra mano, y entre las dos siempre hay una pequeña diferencia: por eso su error es de 0,1 s.'}},
L:{
 fil:{a:'bot',p:[BOT],mat:GS.hil,s:zHilo([[-XEL,YE+.0045,ZEL[0]+.0020],[XEL,YE+.0045,ZEL[1]+.0020]],.0075,GB),t:'Filamento',d:'Da el calor que recibe el aire. La corriente lo calienta y, como es un hilo muy fino, apenas guarda calor: casi todo pasa al aire, que en cada medida sube solo unas décimas de grado.'},
 ele:{a:'bot',p:[BOT],z:zCaja(-.0520,.0520,YE-.0065,YE+.0065,-.0460,.2170),mat:[M.ste,M.nik],t:'Electrodos',d:'Llevan la corriente hasta el filamento, en medio del aire de la botella. Son gruesos para que casi no se calienten: el calor tiene que salir del filamento.'},
 bor:{a:'bot',p:()=>[BOT,cab()],z:[-1,1].map(s=>zCil('z',-.0150,.0560,.0100,0,0,GB,BNM(s))),t:'Bornes',d:'Por aquí entra y sale la corriente del filamento. En ellos se enchufa también el voltímetro, para medir solo la tensión del filamento y no la que se pierde en los demás cables.'},
 tap:{a:'bot',p:[BOT],mat:GS.tap,t:'Tapones',d:'Cierran la botella para que no salga aire. Con una fuga, la presión subiría menos, y la capacidad calorífica saldría mayor de lo que es.'},
 lla:{a:'bot',p:[GK,'lla'],i:()=>S.ll?1:0,t:'Llave de tres vías',d:['Cerrada, deja la botella unida solo al manómetro, y así se mide. Entre una medida y otra se abre unos segundos, para que el aire se enfríe y vuelva a la presión de la sala. Tócala para abrirla.','Abierta: la botella comunica con la sala, y la presión es la misma dentro y fuera. Así, el aire vuelve a estar como al principio para la medida siguiente. Tócala para cerrarla.']},
 rot:{a:'bot',p:[BOT],z:zEsf(-.0830,.1560,.0715,.0430),mat:[...BOT.g.children].filter(q=>q.isMesh&&(q.material.userData.o||{}).id==='rcbot').map(q=>q.material),t:'Volumen de la botella',d:'<i>V</i>, el volumen de aire que se calienta: 10 litros. Entra en la fórmula de la capacidad calorífica, porque el mismo calor, repartido en más aire, sube menos la presión.'},
 mol:{a:'bot',sol:true,si:()=>AUGON,z:zCil('y',.0080,.2480,.1040,0,0,GB),t:'Moléculas del aire',d:'Sus golpes contra las paredes son la presión. Las que tocan el filamento, en naranja, se mueven más deprisa y, al chocar, reparten esa energía entre todas: por eso sube la presión en toda la botella.'},
 /* manómetro */
 tub:{a:'man',sol:true,z:tb(-.0140,SF,-.0036,.0036,-.0036,.0036),n:1,t:'Tubo inclinado',d:'Aquí se lee lo que sube la presión del aire, Δ<i>p</i>: al subir, empuja el aceite por el tubo. Como está inclinado, para subir 1 mm el aceite avanza casi 6 mm. Así se leen presiones que en un tubo vertical apenas se notarían.'},
 ace:{a:'man',p:[GM],mat:[ACE,AC2],n:2,t:'Aceite',d:'Su extremo marca en la escala lo que ha subido la presión del aire. Al avanzar, le deja un poco más de sitio, y el volumen no es del todo constante. Por eso la fórmula lleva una corrección, con la constante <i>a</i> del manómetro.'},
 esl:{a:'man',p:[GM],z:tb(ESA-ESW/2,ESA+ESW/2,ESB-.0130,ESB+.0130,-.0070,-.0030),t:'Escala',d:'Da lo que sube la presión, Δ<i>p</i>, en milibares, con una raya cada 0,1 mbar. De las dos numeraciones vale la de abajo: es la del alcance que marca la ventanilla, 2 mbar.'},
 niv:{a:'man',p:[GM],z:zCaja(-.0650,-.0150,YPL+MH-.0330,YPL+MH-.0050,-.0120,.0145),t:'Nivel de burbuja',d:'Dice si el manómetro está bien nivelado. Si no, el tubo tendría otra inclinación, y la escala no daría bien la presión.'},
 pom:{a:'man',p:['pom'],t:'Pomo',d:'En esta práctica no hace falta tocarlo. Fija la inclinación del manómetro, que está en su posición más sensible.'},
 boq:{a:'man',p:[GM],z:zCil('y',YPL+MH-.0010,YPL+MH+.0330,.0080,XNR,0),t:'Boca abierta',d:'Está abierta a la sala. Por eso el manómetro da lo que la presión de la botella supera a la del laboratorio, y no la presión total.'},
 /* fuente */
 mv:{a:'fue',p:['mv'],t:'Tensión',d:'Fija la tensión del filamento, entre 5 y 10 V. Con más tensión da más calor en cada segundo, y la presión sube más deprisa. Con cada tensión se rellena una tabla.'},
 ma:{a:'fue',p:['ma'],t:'Límite de corriente',d:'En esta práctica no hace falta tocarlo. Es la mayor corriente que deja pasar la fuente, y el filamento pide mucha menos.'},
 ms:{a:'fue',p:['ms'],t:'Selector de la salida alterna',d:'En esta práctica no se usa. Elige la tensión de la salida alterna.'},
 /* estación */
 epr:{a:'est',p:[EST.G],z:zCaja(-.0560,-.0040,.0225,.0715,.0010,.0030,EST.G),t:'Presión de la sala',d:'<i>p</i>, la presión del laboratorio, que entra en la fórmula de la capacidad calorífica. Es menor que los 1013 hPa del nivel del mar porque estamos a unos 650 m de altura, y hay menos aire encima.'},
 ete:{a:'est',p:[EST.G],z:zCaja(-.0040,.0560,.0225,.0715,.0010,.0030,EST.G),t:'Temperatura de la sala',d:'<i>T</i>, la temperatura del laboratorio. Es también la del aire de la botella antes de cada medida, si se le ha dejado enfriar.'},
 e0:{a:'est',p:['e0','e1','e2','e3'],t:'Teclas',d:'En esta práctica no hace falta tocarlas. La presión se lee en hPa, y la temperatura, en °C.'},
 /* polímetros */
 volk:{a:'vol',p:['volk'],t:'Rueda',d:'Tiene que estar en la V con una raya recta, la de tensión continua, que es la que da la fuente.'},
 volt0:{a:'vol',p:[0,1,2,3,4,5].map(i=>'volt'+i),t:'Teclas',d:'La única que puede hacer falta es «Retener», que deja quieta la lectura: la tensión solo se ve mientras se aprieta el pulsador. Las demás no se usan en esta práctica.'},
 ampk:{a:'amp',p:['ampk'],t:'Rueda',d:'Tiene que estar en corriente continua, en 200 mA. Si al calentar marca solo un 1, la corriente no cabe en esa escala, y hay que bajar la tensión. Fuera de las escalas de mA el circuito queda abierto.'},
 ampt1:{a:'amp',p:[0,1,2,3].map(i=>'ampt'+i),t:'Teclas',d:'La única que puede hacer falta es «Retener», que deja quieta la lectura: la corriente solo se ve mientras se aprieta el pulsador. Las demás no se usan en esta práctica.'},
 /* cables */}})}
