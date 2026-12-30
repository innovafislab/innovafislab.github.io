/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const Y0F=FBK.y0,YP=Y0F+.1080,c0=()=>CIL[D.k][0],c1=()=>CIL[1-D.k][1],q=()=>D.k,
 // lo que lleva cada cilindro, en el conectado y en el otro. b: el Body que toca
 cal=(a,b)=>({a,p:b,z:zCaja(XCH-.0056,XCH+.0056,CYH+.0002,CYH+.0052,-.0024,.0072,b),t:'Calefactor',d:'Da el calor que recibe el cilindro. La corriente de la fuente se convierte en calor dentro de él, unos 13 W con 12 V, y pasa al metal a través de la tapa. Es un transistor de potencia.'}),
 rsi=(a,b)=>({a,p:b,mat:MT.rsi,t:'Resistencia',d:'Fija la corriente que pasa por el calefactor y, con ella, el calor que da en cada segundo.'}),
 pri=(a,b)=>({a,p:b,z:zCil('x',CYR-.0014,CYR+.0010,.0034,.0412,0,b,MX(0,0,0,0,.44)),t:'Tornillo de la sonda',d:'Aprieta la sonda contra el metal para que tome su temperatura. Si quedara suelta, habría aire entre los dos, y la lectura llegaría con retraso.'}),
 BOR='Por aquí entra y sale la corriente del calefactor. El cable rojo va al borne unido a la lengüeta de metal, y el azul, al de la arandela blanca. No se pueden cambiar entre sí, porque el calefactor es un transistor.';
const X={};ayPoM(X,'pol',POL,'pol',['TEM',1,2]);ayCrM(X,'cro');ayFuT(X,'fue',GF,FBK.D,.0420,Y0F+.0380);
X.ada=Object.assign({a:'pol',p:['tko'],n:1},AYD('Clavija de la sonda','Probe plug','Lleva los dos hilos de la sonda a los bornes µA mA °C y COM. Solo encaja en un sentido, porque los dos hilos son de metales distintos.','Takes the two wires of the probe to the µA mA °C and COM sockets. It only fits one way round, because the two wires are of different metals.'));
X.fsa=Object.assign({a:'fue',p:[GF],z:[0,2].map(j=>zCil('z',.0004,.0560,.0086,FBK.bx[j],Y0F+FBK.by,GF))},AYD('Salidas − y +','− and + outputs','Del borne rojo, el +, sale la corriente que va al calefactor, y al azul, el −, vuelve.','The current that goes to the heater comes out of the red socket, +, and goes back to the blue one, −.'));
X.bpa={a:'bal',p:[BAL.pl,BAL.B],z:zCaja(-.0190,.0190,.0155,.0185,.0445,.0605,BAL.g),t:'Pantalla de la balanza',d:'Da la masa en gramos, con una décima.'};
[['on'],['uni',' En la práctica se deja en gramos.',' In this experiment it is left in grams.'],['pcs',' En esta práctica no se usa.',' It is not used in this experiment.'],['tar',' Aquí no hace falta, porque en el plato no hay ningún recipiente.',' It is not needed here, because there is no container on the pan.']].forEach(([c,a='',b=''],i)=>{const q=AYG('b.'+c);X['blt'+i]={a:'bal',p:['blt'+i],t:q.t,d:{es:q.d.es+a,en:q.d.en+b}}});
ayuda({AP:{
 bal:{n:'Balanza',p:[BAL.g],d:'Mide la masa de cada cilindro, <i>m</i>, antes de empezar. Con ella y con lo que tarda en calentarse se calcula el calor específico. Aprecia 0,1 g. Se usa con «Pesar».'},
 fue:{n:'Fuente de alimentación',p:[GF],d:'Da la corriente del calefactor que calienta el cilindro de metal. Con la tensión y la corriente que marca se sabe cuánto calor recibe el metal en cada segundo, <i>P</i> = <i>I V</i>.'},
 cic:{n:'Cilindro conectado'},
 cid:{n:'El otro cilindro'},
 pol:{n:'Polímetro',p:[GP],d:'Aquí hace de termómetro. Da la temperatura del centro del cilindro de metal. Cada vez que sube 2 °C se anota el tiempo. Lo que tarda en subirlos depende de la masa del cilindro y de su calor específico.'},
 cro:{n:'Cronómetro',p:[GR],d:'Mide el tiempo que lleva calentándose el cilindro de metal, y se anota cada vez que la temperatura sube 2 °C. «Empezar de cero» lo pone en marcha a la vez que el calefactor. Con «×5» y «×15» corre más deprisa, como todo lo demás.'}},
L:{
 ci0:{a:'cic',p:c0,i:q,t:['Aluminio','Cobre'],d:['Es el metal cuyo calor específico se mide. Recibe el mismo calor en cada segundo, y se mira cuánto tarda en calentarse. Pesa menos de la tercera parte que el de cobre, que es del mismo tamaño.','Es el metal cuyo calor específico se mide. Recibe el mismo calor en cada segundo, y se mira cuánto tarda en calentarse. Pesa más del triple que el de aluminio, que es del mismo tamaño.']},
 ci1:{a:'cid',p:c1,i:q,t:['Cobre','Aluminio'],d:['Es para la otra medida. Tiene el mismo tamaño que el de aluminio, pero pesa más del triple. Tócalo, y los cables y la sonda pasan a él.','Es para la otra medida. Tiene el mismo tamaño que el de cobre, pero pesa menos de la tercera parte. Tócalo, y los cables y la sonda pasan a él.']},
 ca0:cal('cic',c0),ca1:cal('cid',c1),rs0:rsi('cic',c0),rs1:rsi('cid',c1),pr0:pri('cic',c0),pr1:pri('cid',c1),
 bo0:{a:'cic',p:()=>[CLA,c0()],z:HEM.map(([x,z])=>zCaja(x-.0110,x+.0062,CYH+.0006,YHE+.0320,z-.0066,z+.0066,GC)),t:'Bornes del calefactor',d:BOR},
 bo1:{a:'cid',p:c1,z:HEM.map(([x,z])=>zCil('y',CYH+.0003,YHE+.0010,.0070,x,z,c1)),t:'Bornes del calefactor',d:BOR},
 son:{a:'cic',p:[SONB],t:'Sonda',d:'Mide la temperatura en el centro del cilindro de metal, que es la que da el polímetro. Al principio apenas cambia, porque el calor tarda unos segundos en llegar desde la tapa. Es un termopar, y su tensión crece con la temperatura.'},
 agu:{a:'cid',sol:true,z:zCil('y',CYH-.0010,CYH+.0004,.0030,0,0,c1),t:'Agujero para la sonda',d:'Aquí entra la sonda cuando se mide este cilindro. Llega hasta el centro, para tomar la temperatura de dentro y no la de la superficie, que está en contacto con el aire.'},
 /* fuente */
 dia:{a:'fue',p:[GF],z:zCaja(-.0655,-.0010,YP-.0096,YP+.0182,.0004,.0030,GF),t:'Corriente',d:'<i>I</i>, la corriente del calefactor. Multiplicada por la tensión da el calor que recibe el cilindro en cada segundo. Conviene mirarla al principio y al final de la medida, por si ha cambiado.'},
 div:{a:'fue',p:[GF],z:zCaja(.0010,.0655,YP-.0096,YP+.0182,.0004,.0030,GF),t:'Tensión',d:'<i>V</i>, la tensión que recibe el calefactor. Los cables son gruesos y cortos, y en ellos no se pierde casi nada. Multiplicada por la corriente da el calor que recibe el cilindro en cada segundo. Tiene que marcar 12,0 V durante toda la medida.'},
 luz:{a:'fue',p:[GF],z:[[-.0372,-.0212],[.0222,.0382]].map(([a,b])=>zCaja(a,b,YP-.0180,YP-.0098,.0004,.0030,GF)),t:'Luces CC y CV',d:'Durante la medida tiene que lucir CV, que indica que la fuente mantiene fija la tensión. Si luce CC, la corriente ha llegado a su límite, la tensión baja y el cilindro recibe menos calor.'},
 mi:{a:'fue',p:['mi'],t:'Límite de corriente',d:'En esta práctica no hace falta tocarlo. Limita la corriente de la fuente. Por debajo de la que necesita el calefactor, cerca de 1 A, la tensión caería.'},
 mf:{a:'fue',p:['mf'],t:'Ajuste fino',d:'Cambia la tensión muy poco a poco, para dejarla en 12,0 V.'},
 mv:{a:'fue',p:['mv'],t:'Mando de la tensión',d:'Fija la tensión del calefactor y, con ella, el calor que recibe el cilindro en cada segundo. Tiene que ser la misma durante toda la medida.'},
 int:{a:'fue',p:['int'],t:'Encendido',d:'Enciende y apaga la fuente, y con ella el calefactor. Al apagarla, la temperatura aún sube unos segundos, porque sigue llegando al centro el calor que ya había entrado por la tapa.'},
 tie:Object.assign({a:'fue',p:[GF],z:zCil('z',.0004,.0170,.0078,FBK.bx[1],Y0F+FBK.by,GF)},AYG('f.ti',0)),
 /* polímetro */
 polk:{a:'pol',p:['polk'],t:'Rueda',d:'Tiene que estar en °C. En cualquier otra posición, el polímetro deja de leer la sonda.'},
 /* con «Visualizar el calor» */
 clr:{a:'cic',sol:true,si:()=>AUGON,z:zCil('y',.0010,CYH-.0004,CYR-.0004,0,0,GC),t:'Calor dentro del metal',d:'Entra por la tapa, donde está el calefactor, y se reparte por el metal tan deprisa que toda la pieza está casi a la misma temperatura. Por eso basta con medirla en el centro.'},
 cle:{a:'cic',sol:true,si:()=>AUGON,z:zCil('y',.0100,.0880,.0350,0,0,GC),t:'Calor que se pierde',d:'Una parte del calor no se queda en el metal. Se la lleva el aire que lo toca, y es mayor cuanto más caliente está la pieza. Por eso las medidas acaban hacia los 50 °C.'},
 /* las teclas, los bornes y los pulsadores */
 ...X}})}
// los mandos del panel (tfe_ayu.js y cua_ayu.js, AYU.pan): qué se está haciendo al moverlos, y para qué
AYU.pan([
[[],"Cilindro","Elige el metal que se mide. Los cables del calefactor y la sonda pasan a ese cilindro. Con cada uno se hace una serie entera.","Cylinder","It chooses the metal to be measured. The cables of the heater and the probe go to that cylinder. A whole series is taken with each one.",{seg:0,ref:"ci1"}],
["Tensión de la fuente","Tensión del calefactor","Cambia la tensión del calefactor y, con ella, el calor que da al cilindro en cada segundo. Se deja en 12,0 V, y no se toca en toda la serie, para que ese calor no cambie.","Voltage of the heater","It changes the voltage of the heater and, with it, the heat it gives to the cylinder each second. It is left at 12.0 V and is not touched during the whole series, so that this heat does not change.",{ref:"mv"}],
[[],"Paso del tiempo","Detiene el tiempo, para leer con calma, o hace que todo vaya 5 o 15 veces más deprisa, también el cronómetro. Las medidas son las mismas.","Speed of time","It stops time, to read calmly, or makes everything go 5 or 15 times faster, including the stopwatch. The measurements are the same.",{seg:1,ref:"cro"}],
["Pesar","Pesar","Lleva a la balanza el cilindro elegido arriba, para leer su masa, <i>m</i>. En la balanza se puede cambiar de cilindro. Mientras se pesa, el cronómetro no corre.","Weigh","It takes the cylinder chosen above to the balance, to read its mass, <i>m</i>. The cylinder can be changed on the balance. While weighing, the stopwatch does not run.",{ref:"bal"}],
["Volver","Volver al montaje","Recoge el cilindro de la balanza, conecta el elegido y vuelve a la vista de antes.","Back to the setup","It takes the cylinder off the balance, connects the chosen one and goes back to the previous view."],
["Empezar de cero","Empezar de cero","Pone el cilindro a la temperatura del laboratorio y arranca a la vez el calefactor y el cronómetro. Se pulsa al empezar cada serie.","Start from zero","It puts the cylinder at the temperature of the laboratory and starts the heater and the stopwatch at the same time. It is pressed at the start of each series.",{ref:"cro"}]]);
