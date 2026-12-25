/* ================= la ayuda: qué es cada cosa ================= */
{const cab=()=>CAB[TALL?'T':'S'].B,de=(a,b)=>()=>TALL?b:a,Y0F=FUN.y0,tb=(u0,u1,v0,v1,w0=-.0060,w1=.0060)=>zCaja(u0,u1,v0,v1,w0,w1,GM,TUB),
 jk=(g,m)=>zCaja(-.0080,.0080,-.0080,.0080,-.0030,.0480,g,m),te=(O,i,t,d)=>({a:O===VOL?'vol':'amp',p:[(O===VOL?'vol':'amp')+'t'+i],t,d}),yM=YPL-.0520;
ayuda({AP:{
 bot:{n:'Botella de 10 litros',p:[GB],d:'Guarda el aire que se calienta: unos 11 gramos. Es tan grande para que el filamento quede lejos de las paredes: si el vidrio estuviera cerca, le quitaría el calor al aire antes de poder medir.'},
 man:{n:'Manómetro inclinado',p:[GM],d:'Compara la presión de la botella con la de la sala empujando un líquido. No tiene nada eléctrico, y aun así aprecia una diezmilésima de la presión del aire.'},
 fue:{n:'Fuente universal',p:[GF],d:'Da la corriente que calienta el filamento. Aquí se usa su salida continua, la de los dos mandos redondos. La otra es alterna y no hace falta.'},
 est:{n:'Estación meteorológica',p:[GE],d:'Da la presión y la temperatura de la sala. Son también las del aire de la botella antes de calentarlo.'},
 pul:{n:'Pulsador',p:[GP],d:'Deja pasar corriente solo mientras se aprieta. Así el filamento calienta un tiempo corto y conocido, y al aire no le da tiempo a perder ese calor por el vidrio.'},
 vol:{n:'Voltímetro',p:[GV],d:'Un polímetro puesto a medir tensión. Va en paralelo, con un cable a cada lado del filamento. Por dentro casi no deja pasar corriente, para no cambiar lo que mide.'},
 amp:{n:'Amperímetro',p:[GA],d:'Un polímetro puesto a medir corriente. Va en serie: toda la del filamento pasa por dentro de él. Por eso casi no opone resistencia.'},
 cro:{n:'Cronómetro',p:[GR],d:'Mide cuánto tiempo ha pasado corriente. Va en la otra mano: se pone en marcha al apretar el pulsador y se para al soltarlo. Entre una mano y otra siempre hay una pequeña diferencia.'},
 cab:{n:'Cables'}},
L:{
 fil:{a:'bot',p:[BOT],mat:GS.hil,s:zHilo([[-XEL,YE+.0045,ZEL[0]+.0020],[XEL,YE+.0045,ZEL[1]+.0020]],.0075,GB),t:'Filamento',d:'Un hilo de níquel y cromo, como el de una tostadora, enrollado en muelle. Es tan fino para no quedarse con el calor: casi todo pasa al aire, que en cada medida sube solo unas décimas de grado.'},
 ele:{a:'bot',p:[BOT],z:zCaja(-.0520,.0520,YE-.0065,YE+.0065,-.0460,.2170),mat:[M.ste,M.nik],t:'Electrodos',d:'Dos varillas de acero que cruzan el tapón: por una entra la corriente y por la otra sale. Son mucho más gruesas que el filamento, y por eso ellas casi no se calientan.'},
 bor:{a:'bot',p:()=>[BOT,cab()],z:[-1,1].map(s=>zCil('z',-.0150,.0560,.0100,0,0,GB,BNM(s))),t:'Bornes',d:'En cada uno van dos clavijas, una encima de otra. La de abajo es la del voltímetro: pegada al electrodo, mide la tensión del filamento y no la que se pierde en los demás cables.'},
 tap:{a:'bot',p:[BOT],mat:GS.tap,t:'Tapones',d:'De goma, para que cierren del todo. Con una fuga pequeñísima, la presión bajaría sola y parecería que el aire se ha enfriado.'},
 lla:{a:'bot',p:[GK,'lla'],i:()=>S.ll?1:0,t:'Llave de tres vías',d:['Cerrada, une la botella solo con el manómetro. Al abrirla, sale un poco de aire y la presión vuelve a ser la de la sala. Tócala para abrirla.','Abierta: la botella comunica con la sala, y la presión es la misma dentro y fuera. Así no se puede medir. Tócala para cerrarla.']},
 bas:{a:'bot',p:[BOT],mat:[GS.agl,GS.mel],t:'Taco de madera',d:'Levanta un poco la botella, para que las clavijas de los bornes no choquen con la mesa.'},
 ll2:{a:'bot',p:[GB],z:zCaja(-.0140,.0140,YA-.0140,YA+.0320,.1500,.2460),t:'Llave de abajo',d:'Siempre cerrada. Por ella se mete otro gas cuando se quiere medir uno distinto del aire.'},
 rot:{a:'bot',p:[BOT],z:zEsf(-.0830,.1560,.0715,.0430),mat:[...BOT.g.children].filter(q=>q.isMesh&&(q.material.userData.o||{}).id==='rcbot').map(q=>q.material),t:'Vidrio borosilicato 3.3',d:'El número es lo que se dilata, en millonésimas por grado. Es casi tres veces menos que un vidrio corriente, y por eso no se rompe con los cambios de temperatura.'},
 mol:{a:'bot',sol:true,si:()=>AUGON,z:zCil('y',.0080,.2480,.1040,0,0,GB),t:'Moléculas del aire',d:'Van a unos 500 metros por segundo, y sus golpes contra las paredes son la presión. En naranja, las que ha acelerado el filamento: al chocar con las demás, reparten la energía.'},
 mng:{a:'bot',p:cab,mat:GS.man,t:'Manguera',d:'Lleva la presión de la botella hasta el manómetro. Es de goma gruesa para que no se hinche: si se hinchara, el aire tendría más sitio y la presión subiría menos.'},
 /* manómetro */
 dep:{a:'man',p:[GM],z:zCil('z',-.0125,.0125,.0212,XBU,YBU),t:'Depósito de aceite',d:'La presión de la botella empuja aquí el aceite hacia el tubo. Como el depósito es mucho más ancho que él, su nivel casi no baja, y basta con leer en el tubo.'},
 tub:{a:'man',sol:true,z:tb(-.0140,SF,-.0036,.0036,-.0036,.0036),n:1,t:'Tubo inclinado',d:'Está inclinado unos 10°. Para subir 1 mm, el aceite tiene que avanzar casi 6 mm por el tubo. Así se leen presiones que en un tubo vertical apenas se notarían.'},
 ace:{a:'man',p:[GM],mat:[ACE,AC2],n:2,t:'Aceite',d:'Rojo para verlo bien, y más ligero que el agua: la misma presión lo empuja más lejos. Con mercurio, 1 mbar no llegaría a subir ni 1 mm.'},
 esl:{a:'man',p:[GM],z:tb(ESA-ESW/2,ESA+ESW/2,ESB-.0130,ESB+.0130,-.0070,-.0030),t:'Escala',d:'Una raya cada 0,1 mbar. Tiene dos numeraciones porque el tubo se puede poner con dos inclinaciones: con esta vale la de abajo.'},
 tri:{a:'man',p:[GTR],t:'Trípode',d:'Con tres patas no cojea nunca, aunque la mesa no sea plana del todo. Así el manómetro se queda como se puso.'},
 niv:{a:'man',p:[GM],z:zCaja(-.0650,-.0150,YPL+MH-.0330,YPL+MH-.0050,-.0120,.0145),t:'Nivel de burbuja',d:'Dice si el manómetro está derecho. Si estuviera torcido, el tubo tendría otra inclinación y la escala engañaría.'},
 pom:{a:'man',p:['pom'],t:'Pomo',d:'Sujeta el bloque en su inclinación. Más empinado llegaría a 4 mbar, pero el aceite se movería la mitad. Está en la posición más sensible.'},
 ven:{a:'man',p:[GM],z:zCaja(.0355,.0535,yM+.0260,yM+.0430,.0040,.0120),t:'Ventanilla del alcance',d:'Dice hasta dónde llega la escala con esta inclinación, 2 mbar. Así se sabe cuál de las dos numeraciones hay que leer.'},
 boq:{a:'man',p:[GM],z:zCil('y',YPL+MH-.0010,YPL+MH+.0330,.0080,XNR,0),t:'Boca abierta',d:'Queda al aire de la sala. Por eso el manómetro no da la presión de la botella, sino cuánto más alta es que la de aquí fuera.'},
 /* fuente */
 mv:{a:'fue',p:['mv'],t:'Tensión',d:'Fija los voltios que da la fuente, con una raya por voltio. Con más tensión pasa más corriente, el filamento da más calor y la presión sube más deprisa.'},
 ma:{a:'fue',p:['ma'],t:'Límite de corriente',d:'La fuente no da nunca más corriente que la de este mando: protege lo que se conecta. Si el circuito pide más, se enciende la luz de encima y la tensión baja. Aquí sobra.'},
 ms:{a:'fue',p:['ms'],t:'Selector de la salida alterna',d:'Un puente de metal une el centro con uno de los contactos de alrededor, y cada uno da una tensión alterna distinta. En esta práctica no se usa.'},
 fus:{a:'fue',p:['fus'],t:'Disyuntor',d:'Salta y corta la corriente si se pide demasiada. Hace lo que un fusible, pero no se funde: basta con volver a apretarlo.'},
 hem:{a:'fue',p:()=>[GF,cab()],z:[zCaja(-.0590,-.0390,Y0F+.0140,Y0F+.0535,-.0070,.0480,GF)],t:'Salida continua',d:'La corriente sale por el borne rojo, el\u00a0+, y vuelve por el azul, el\u00a0−. Si el circuito está abierto en algún sitio, no pasa nada por ninguno de los dos.'},
 /* estación */
 epr:{a:'est',p:[EST.G],z:zCaja(-.0560,-.0040,.0225,.0715,.0010,.0030,EST.G),t:'Presión de la sala',d:'Al nivel del mar serían unos 1013 hPa. Aquí es menor porque el laboratorio está a unos 650 metros de altura y tiene menos aire encima.'},
 ete:{a:'est',p:[EST.G],z:zCaja(-.0040,.0560,.0225,.0715,.0010,.0030,EST.G),t:'Temperatura de la sala',d:'Es también la del aire de la botella antes de cada medida, si se ha esperado lo suficiente.'},
 e0:{a:'est',p:['e0'],t:'Modo',d:'Cambia la temperatura por la humedad del aire.'},
 e1:{a:'est',p:['e1'],t:'Máximo y mínimo',d:'Enseña el valor más alto y el más bajo desde que se encendió. Así se ve si la sala ha cambiado durante la práctica.'},
 e2:{a:'est',p:['e2'],t:'Unidad',d:'Cambia los hectopascales por milímetros de mercurio y los grados Celsius por Fahrenheit. Los milímetros vienen de los primeros barómetros, que eran una columna de mercurio.'},
 e3:{a:'est',p:['e3'],t:'Luz',d:'Ilumina la pantalla, para leerla con poca luz.'},
 /* pulsador */
 bto:{a:'pul',p:['pul'],t:'Botón',d:'Al apretarlo, una lámina de metal une los dos bornes y cierra el circuito. Al soltarlo, un muelle la separa. Mantenlo apretado para calentar.'},
 /* polímetros */
 volk:{a:'vol',p:['volk'],t:'Rueda',d:'Elige qué se mide. Aquí, voltios de corriente continua, la V con una raya recta. Este polímetro busca él solo la escala.'},
 vjc:{a:'vol',p:()=>[GV,cab()],z:[2,3].map(i=>jk(GV,VOL.J(i))),t:'Bornes que se usan',d:'El de la clavija azul, COM, es el punto de partida de todas las medidas. El de la roja es el de los voltios. Los otros dos son para corrientes, y aquí quedan libres.'},
 volt0:te(VOL,0,'Rango','Fija la escala a mano, en vez de dejar que la elija él.'),volt1:te(VOL,1,'Hz %','Mide la frecuencia de una corriente alterna. Aquí la corriente es continua y no hay nada que contar.'),volt2:te(VOL,2,'Relativo','Toma como cero lo que marca en ese momento y desde ahí cuenta lo que cambia. Es como la tara de una balanza.'),volt3:te(VOL,3,'Retener','Deja quieta la lectura para apuntarla con calma. Si se mantiene apretada, enciende la luz.'),volt4:te(VOL,4,'Encendido','Enciende y apaga el polímetro, que funciona con una pila.'),volt5:te(VOL,5,'Seleccionar','Cambia entre continua y alterna. Aquí, siempre en continua.'),
 ampk:{a:'amp',p:['ampk'],t:'Rueda',d:'Elige qué se mide y hasta cuánto. Aquí, hasta 200 mA: si pasa más, marca solo un 1. Fuera de las escalas de mA, el circuito queda abierto y el filamento no calienta.'},
 ajc:{a:'amp',p:()=>[GA,cab()],z:[1,2].map(i=>jk(GA,AMP.J(i))),t:'Bornes que se usan',d:'La corriente entra por uno, cruza una resistencia muy pequeña que lleva dentro y sale por el otro. El aparato mide la tensión en ella y de ahí saca los amperios.'},
 ampt0:te(AMP,0,'Encendido','Enciende y apaga el polímetro, que funciona con una pila.'),ampt1:te(AMP,1,'Retener','Deja quieta la lectura para apuntarla con calma.'),ampt2:te(AMP,2,'Luz','Ilumina la pantalla, para leerla con poca luz.'),ampt3:te(AMP,3,'Seleccionar','Cambia entre continua y alterna. Aquí, siempre en continua.'),
 /* cronómetro */
 crd:{a:'cro',p:[MV.L[4]],t:'Marcha y paro',d:'Pone la cuenta en marcha y la para. Aquí lo aprieta la otra mano, a la vez que el pulsador.'},
 cri:{a:'cro',p:[MV.L[5]],t:'Parcial y a cero',d:'Con la cuenta en marcha, congela la lectura; otro toque la suelta. Con la cuenta parada, la pone a cero.'},
 crm:{a:'cro',p:['crm'],t:'Modo',d:'Cambia entre el cronómetro y la hora. Mientras se mira la hora, la cuenta sigue.'},
 /* cables */
 cir:{a:'cab',p:cab,tr:de([[.196,.0060,.034],[-.160,.0019,.106],[-.160,.0019,.142],[.252,.0050,.040]],[[.046,.0400,.016],[-.210,.0019,.080],[-.100,.0019,.310],[.102,.0050,.064]]),t:'Cables del circuito',d:'Forman un solo camino: del borne rojo de la fuente al filamento, de él al amperímetro, luego al pulsador y vuelta al borne azul. La corriente es la misma en todos.'},
 cvo:{a:'cab',p:cab,tr:de([[.020,.0019,.000],[-.020,.0019,.058]],[[-.006,.0019,.080],[-.060,.0019,.110]]),t:'Cables del voltímetro',d:'Van a los dos lados del filamento. Por ellos casi no pasa corriente: solo le hacen llegar al voltímetro la tensión que hay allí.'},
 red:{a:'cab',p:cab,tr:de([.1200,.0030,-.4100],[.0200,.0030,-.4200]),t:'Cable de red',d:'Lleva a la fuente los 230 V alternos del enchufe. Ella los convierte en unos pocos voltios de continua, que se pueden tocar sin peligro.'}}})}
