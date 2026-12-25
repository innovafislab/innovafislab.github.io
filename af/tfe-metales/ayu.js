/* ================= la ayuda: qué es cada cosa ================= */
{const cab=()=>CAB[TALL?1:0].B,de=(a,b)=>()=>TALL?b:a,Y0F=FBK.y0,YP=Y0F+.1080,c0=()=>CIL[S.m][0],c1=()=>CIL[1-S.m][1],q=()=>S.m,te=(i,t,d)=>({a:'pol',p:['polt'+i],t,d}),
 // lo que lleva cada cilindro, en el conectado y en el otro. b: el Body que toca
 cal=(a,b)=>({a,p:b,z:zCaja(XCH-.0056,XCH+.0056,CYH+.0002,CYH+.0052,-.0024,.0072,b),t:'Calefactor',d:'Un transistor de potencia, como los de un cargador o un amplificador. Allí su calor estorba, y aquí es lo que se busca. Con 12 V da unos 13 vatios, que pasan a la tapa por su base de metal.'}),
 rsi=(a,b)=>({a,p:b,mat:MT.rsi,t:'Resistencia',d:'Fija cuánta corriente deja pasar el transistor. Sus rayas de colores dicen cuánto vale.'}),
 pri=(a,b)=>({a,p:b,z:zCil('x',CYR-.0014,CYR+.0010,.0034,.0412,0,b,MX(0,0,0,0,.44)),t:'Tornillo de la sonda',d:'Aprieta la varilla contra el metal. Si quedara suelta, el aire de la rendija haría de aislante y la temperatura llegaría con retraso.'}),
 BOR='El rojo va al borne unido a la base del calefactor, y el azul, al de la arandela blanca, que lo aísla del metal. Sin ella, el propio cilindro uniría los dos cables: un cortocircuito.';
ayuda({AP:{
 fue:{n:'Fuente de alimentación',p:[GF],d:'Convierte los 230 V alternos del enchufe en unos pocos voltios de continua. Mantiene fija la tensión que se le pide, y el calefactor toma de ella la corriente que necesita.'},
 cic:{n:'Cilindro conectado'},
 cid:{n:'El otro cilindro'},
 pol:{n:'Polímetro',p:[GP],d:'Aquí hace de termómetro. La sonda solo nota la diferencia de temperatura entre su punta y el conector amarillo, así que el polímetro mide también la del conector y se la suma.'},
 cro:{n:'Cronómetro',p:[GR],d:'Mide el tiempo que lleva entrando calor en el cilindro. Con «×5» y «×15» corre más deprisa, igual que todo lo demás del montaje.'},
 cab:{n:'Cables'}},
L:{
 ci0:{a:'cic',p:c0,i:q,t:['Aluminio','Cobre'],d:['Una pieza maciza de 226 gramos. La de cobre es del mismo tamaño y pesa más del triple. El aluminio conduce tan bien el calor que se calienta toda casi por igual, aunque el calefactor solo toque la tapa.','Una pieza maciza de 749 gramos. La de aluminio es del mismo tamaño y pesa menos de la tercera parte. De los metales corrientes, es el que mejor conduce el calor. Por eso hay cobre en cazuelas y radiadores.']},
 ci1:{a:'cid',p:c1,i:q,t:['Cobre','Aluminio'],d:['Pesa más del triple que el de aluminio, que es del mismo tamaño. Cuando le llegue el turno, tócalo: los cables y la sonda pasan a él.','Pesa menos de la tercera parte que el de cobre, que es del mismo tamaño. Cuando le llegue el turno, tócalo: los cables y la sonda pasan a él.']},
 ca0:cal('cic',c0),ca1:cal('cid',c1),rs0:rsi('cic',c0),rs1:rsi('cid',c1),pr0:pri('cic',c0),pr1:pri('cid',c1),
 bo0:{a:'cic',p:()=>[CLA,c0()],z:HEM.map(([x,z])=>zCaja(x-.0110,x+.0062,CYH+.0006,YHE+.0320,z-.0066,z+.0066,GC)),t:'Bornes del calefactor',d:BOR},
 bo1:{a:'cid',p:c1,z:HEM.map(([x,z])=>zCil('y',CYH+.0003,YHE+.0010,.0070,x,z,c1)),t:'Bornes del calefactor',d:BOR},
 son:{a:'cic',p:[SONB],t:'Sonda',d:'Una varilla de acero que llega hasta el centro de la pieza. En su punta hay un termopar: dos hilos de metales distintos, soldados. Esa unión da una tensión que crece con la temperatura, unas 40 millonésimas de voltio por grado.'},
 agu:{a:'cid',sol:true,z:zCil('y',CYH-.0010,CYH+.0004,.0030,0,0,c1),t:'Agujero para la sonda',d:'Baja más allá de la mitad de la pieza. Así se mide la temperatura de dentro, y no la de la superficie, que está en contacto con el aire.'},
 /* fuente */
 dia:{a:'fue',p:[GF],z:zCaja(-.0655,-.0010,YP-.0096,YP+.0182,.0004,.0030,GF),t:'Corriente',d:'La que pasa por el calefactor. Multiplicada por la tensión da los julios que recibe en cada segundo, es decir, los vatios.'},
 div:{a:'fue',p:[GF],z:zCaja(.0010,.0655,YP-.0096,YP+.0182,.0004,.0030,GF),t:'Tensión',d:'La que hay entre los bornes de la fuente. Los cables son gruesos y cortos, así que al calefactor le llega casi la misma.'},
 luz:{a:'fue',p:[GF],z:[[-.0372,-.0212],[.0222,.0382]].map(([a,b])=>zCaja(a,b,YP-.0180,YP-.0098,.0004,.0030,GF)),t:'Luces CC y CV',d:'Con CV, la fuente mantiene fija la tensión. Con CC, el circuito ha llegado al límite de corriente, y es ella la que queda fija. Son las iniciales en inglés de corriente y tensión constantes.'},
 mi:{a:'fue',p:['mi'],t:'Límite de corriente',d:'Lo más que deja pasar la fuente. Al empezar está en 3 A, el triple de lo que pide el calefactor, y no se nota. Por debajo de 1 A manda él: se enciende la luz CC y la tensión cae.'},
 mf:{a:'fue',p:['mf'],t:'Ajuste fino',d:'Cambia la tensión muy poco a poco, hasta medio voltio arriba o abajo. Sirve para clavar los 12,0 V.'},
 mv:{a:'fue',p:['mv'],t:'Mando de la tensión',d:'Fija los voltios que recibe el calefactor. Con el doble de tensión pasa el doble de corriente, y la potencia es cuatro veces mayor.'},
 int:{a:'fue',p:['int'],t:'Encendido',d:'Enciende y apaga la fuente. Al apagarla, la temperatura aún sube unos segundos, porque el calor que guardaba el calefactor sigue entrando en el metal.'},
 hem:{a:'fue',p:[GF],z:[0,2].map(j=>zCaja(FBK.bx[j]-.0082,FBK.bx[j]+.0082,Y0F+FBK.by-.0400,Y0F+FBK.by+.0084,.0004,.0600,GF)),t:'Bornes − y +',d:'La corriente sale por el rojo, llega al calefactor y vuelve por el azul. El calefactor es un transistor, y no da igual qué cable va a cada lado.'},
 tie:{a:'fue',p:[GF],z:zCil('z',.0004,.0170,.0078,FBK.bx[1],Y0F+FBK.by,GF),t:'Tierra',d:'Está unida a la caja y, por el enchufe, al suelo. Si dentro se soltara un cable, la corriente se iría por ahí y no por quien tocara la caja. En este montaje queda libre.'},
 ran:{a:'fue',p:[GF],z:zCaja(-FBK.W/2+.012,FBK.W/2-.012,Y0F+FBK.H-.0010,Y0F+FBK.H+.0010,-FBK.D+.0200,-.0300,GF),t:'Ranuras',d:'Dejan salir el calor de la propia fuente. Al convertir la corriente del enchufe, una parte de la energía se pierde siempre dentro.'},
 /* polímetro */
 pan:{a:'pol',p:[GP],z:zCaja(-.0335,.0335,.1305,.1650,-.0010,.0030,POL.G),t:'Pantalla',d:'Da décimas de grado. Va unos segundos por detrás del metal: lo que tarda el calor en entrar en la varilla y llegar a la unión de la punta.'},
 tko:{a:'pol',p:[TKB],t:'Conector del termopar',d:'Sus dos patas son de los mismos metales que los hilos de la sonda. Con otros, aparecería una unión de más, que daría su propia tensión. El amarillo es el color de los termopares de tipo K.'},
 polk:{a:'pol',p:['polk'],t:'Rueda',d:'Elige qué se mide. Aquí, la temperatura, °C. En cualquier otra posición, el polímetro deja de leer la sonda.'},
 polt0:te(0,'Rango','Fija la escala a mano, en vez de dejar que la elija él. Con la temperatura solo hay una.'),polt1:te(1,'Hz %','Mide la frecuencia de una corriente alterna. Con la sonda no hace nada.'),polt2:te(2,'Relativo','Toma como cero la temperatura de ese momento y desde ahí cuenta lo que sube. Es como la tara de una balanza.'),polt3:te(3,'Retener','Deja quieta la lectura para apuntarla con calma. Si se mantiene apretada, enciende la luz.'),polt4:te(4,'Encendido','Enciende y apaga el polímetro, que funciona con una pila.'),polt5:te(5,'Seleccionar','Cambia entre continua y alterna. Con la temperatura no hace nada.'),
 /* cronómetro */
 crd:{a:'cro',p:['crd'],t:'Marcha y paro',d:'Para la cuenta y la vuelve a poner en marcha. El calor sigue entrando: solo se para el reloj.'},
 cri:{a:'cro',p:['cri'],t:'Parcial y a cero',d:'Congela la lectura sin parar la cuenta, para apuntarla con calma; otro toque la suelta. Con la cuenta parada, la pone a cero.'},
 crm:{a:'cro',p:['crm'],t:'Modo',d:'Cambia entre el cronómetro y la hora. Mientras se mira la hora, la cuenta sigue.'},
 /* cables */
 cir:{a:'cab',p:cab,tr:de([[-.120,.0017,.040],[-.090,.0017,.062]],[[-.088,.0017,.040],[-.072,.0078,.036]]),t:'Cables del calefactor',d:'Uno lleva la corriente y el otro la devuelve a la fuente. Son gruesos para que apenas se calienten: el calor tiene que salir en el calefactor, y no por el camino.'},
 cte:{a:'cab',p:cab,tr:de([.122,.0030,.074],[.096,.0030,.050]),t:'Cable de la sonda',d:'Lleva dentro los dos hilos del termopar, de metales distintos y sin empalmes, desde la punta de la sonda hasta el conector.'},
 red:{a:'cab',p:cab,tr:de([-.215,.0030,-.300],[-.140,.0030,-.300]),t:'Cable de red',d:'Lleva a la fuente los 230 V alternos del enchufe.'},
 /* con «Visualizar el calor» */
 clr:{a:'cic',sol:true,si:()=>AUGON,z:zCil('y',.0010,CYH-.0004,CYR-.0004,0,0,GC),t:'Calor dentro del metal',d:'Entra por donde el calefactor toca la tapa y se reparte por la pieza. En un metal lo llevan sobre todo los electrones libres, los mismos que conducen la corriente. Por eso, el que conduce bien una cosa conduce bien la otra.'},
 cle:{a:'cic',sol:true,si:()=>AUGON,z:zCil('y',.0100,.0880,.0350,0,0,GC),t:'Calor que se pierde',d:'El aire que toca la pieza se calienta, sube y se lleva algo de calor. Cuanto más caliente está la pieza, más pierde. Por eso las medidas acaban hacia los 50 °C.'}}})}
