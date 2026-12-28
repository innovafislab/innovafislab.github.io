/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const I=ayS('I'),I0=ayS('I',0),R=ayS('R'),C=ayS('C'),ep=ayS('ε'),AP={},L={},uso='Mientras se carga, su tensión crece y se opone a la de la fuente: por eso la corriente '+I+' va disminuyendo.';
/* ----- fuente ----- */
ayF12(AP,L,SRC,{ap:{n:'Fuente de alimentación',p:[SRC.g,QSP.g,QS2.g,QS3.g],d:'Carga el condensador. Su tensión, '+ep+', fija la corriente con la que empieza la carga: '+I0+' = '+ep+'/'+R+'. Se deja en 10 V en las partes 1 y 2, y se cambia en la 3.'},
 V:{t:'Mando de la tensión',v:()=>S.V.toFixed(1).replace('.',',')+' V',d:'En su escala se lee '+ep+'. En la parte 3 se mide con 10, 8, 6 y 4 V. Antes de cambiarla hay que descargar el condensador, para que todas las cargas empiecen desde cero.'},
 A:{t:'Límite de corriente',d:'En la práctica no se toca. Es la corriente más alta que la fuente deja pasar, y aquí solo circulan unos microamperios.'},
 bo:{t:'Salida de continua',d:'Del borne rojo sale la corriente de carga, hacia el contacto <strong>a</strong> del conmutador. Al azul vuelve; en la descarga, ese borne solo sirve de unión entre los dos cables azules, y la fuente no interviene.'},
 ac:{t:'Tomas de alterna',d:'En la práctica no se usan. Con una tensión alterna, el condensador se cargaría y se descargaría sin parar, y no se vería la curva.'}});
/* ----- conmutador y resistencias ----- */
AP.sw={n:'Conmutador',p:[SWB.g,QSA.g,QSB.g,QLC.g],v:()=>S.sw?'en b, descarga':'en a, carga',d:'Decide si el condensador se carga o se descarga. En <strong>a</strong>, la fuente está en el circuito y lo carga. En <strong>b</strong>, la fuente queda fuera, y el condensador se descarga por las mismas resistencias.'};
AP.cr={n:'Resistencias',p:[CRB.g,QLI.g],v:()=>R+' = '+S.n+' MΩ',d:'Limitan la corriente con la que se carga y se descarga el condensador. Son de 1 MΩ, un valor muy grande, para que la carga dure bastantes segundos y dé tiempo a anotar '+I+'.'};
L.plt={a:'cr',p:['plt'],t:'Clavija que elige '+R,d:'Decide cuántas resistencias recorre la corriente: una, dos, tres o las cuatro, en serie. En la parte 1 se usan las cuatro; en la 2 se va cambiando, para ver cómo influye '+R+'; en la 3 se usan dos.'};
/* ----- condensadores ----- */
const cla=c=>()=>(c?S.c>0:!S.c)?[QLP.g,QLN.g]:[];
ayAp(AP,L,'cc',{n:'Condensador de 4,7\u00a0µF',p:[CCB.g,cla(0)],i:()=>S.c?1:0,d:['Es el condensador que se está midiendo, el de menor capacidad de la parte 1. '+uso,'Ahora no está conectado. Es el primero que se mide en la parte 1. Para conectarlo, toca su caja.']});
ayAp(AP,L,'bot',{n:'Condensadores de 32\u00a0µF',p:[BOT.g,cla(1)],i:()=>S.c,d:['Ahora no están conectados. En la parte 1 se mide primero uno y después los dos juntos, para ver cómo influye '+C+'; en las partes 2 y 3, uno solo. Para conectarlos, toca su caja.','Se está midiendo uno de los dos: '+C+' = 32 µF. '+uso,'Se miden los dos a la vez. Los puentes blancos los ponen en paralelo, y sus capacidades se suman: '+C+' = 64 µF.']});
L.pu={a:'bot',p:PUS.map(o=>o.g),t:'Puentes blancos',d:'Ponen en paralelo los dos condensadores de 32 µF, para tener '+C+' = 64 µF. Solo hacen falta en la última medida de la parte 1.'};
/* ----- lo que mide ----- */
ayPol(AP,L,MET,{n:'Polímetro',d:'Mide la corriente '+I+' que carga o descarga el condensador. Se anota cada pocos segundos, junto con el tiempo del cronómetro. Está en serie con todo lo demás: por él pasa toda la corriente.'},
 {sel:{d:'Va en A⎓, en el alcance de 20 µA, el más pequeño. Vale para todas las medidas, porque la corriente nunca pasa de 10 µA.'},
  cn:{t:'Conexión en serie',d:'En la carga, la corriente entra por mA y sale por COM. En la descarga va al revés, y por eso la lectura es negativa.'}});
AP.cro={n:'Cronómetro',p:[CRO.g],d:'Da el tiempo '+ayS('t')+' que lleva cargándose el condensador. «Cargar» lo pone en marcha desde cero a la vez que mueve el conmutador, para que '+ayS('t')+' = 0 sea justo el comienzo de la carga.'};
ayCro(L,'cro',CRO);
/* ----- cables ----- */
AP.cab={n:'Cables'};
L.c1=Object.assign(ayCa(HZ,'R1','R2','R3'),{a:'cab',t:'Cables rojos',d:'Llevan la corriente de la fuente al conmutador, de ahí a las resistencias y de estas al polímetro. Todo está en serie, así que '+I+' es la misma en todo el circuito.'});
L.c2=Object.assign(ayCa(HZ,'B1','B2'),{a:'cab',t:'Cables azules del condensador',d:'Unen el condensador con el polímetro y con el borne negativo de la fuente. Por ellos pasa la corriente tanto en la carga como en la descarga.'});
L.c3=Object.assign(ayCa(HZ,'B3'),{a:'cab',t:'Cable azul de la descarga',d:'Solo lleva corriente en la descarga, con el conmutador en <strong>b</strong>. Cierra el circuito sin pasar por la fuente, y así el condensador se descarga a través de las resistencias.'});
ayHoja(HOJA);ayAp(AP,L,'esq',{n:'Esquema del montaje',p:[HOJA.g],d:'Es el circuito que está montado en la mesa, con cada cable de su color y en el mismo orden: a la izquierda, la fuente y el conmutador; abajo, las resistencias; a la derecha, el polímetro, y arriba, el condensador. Debajo, lo que cambia en esta parte. Con «Ver el esquema» se lee de cerca.'});
ayPon({AP,L,ini:ayIni('Con este montaje se ve cómo se carga y se descarga un condensador, y de qué depende lo que tarda. La fuente lo carga a través de las resistencias, y el polímetro mide la corriente, que va disminuyendo. Con el conmutador en <strong>b</strong>, se descarga por ellas.')})}
