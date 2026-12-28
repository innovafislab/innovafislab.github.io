/* ================= la ayuda: para qué sirve cada cosa en esta práctica ================= */
// Primero, su papel: qué se mide o qué se decide con ella, y en qué parte. Después, qué cambia cada mando. Cómo está hecha, al final y solo si ayuda. Lo que se entiende al verlo (los pies, el mango del foco, los cables) no lleva texto propio: sale el del aparato al que pertenece
// Sitios, en milímetros, en los ejes de cada pieza: los de met_solar.js
/* ----- el foco ----- */
ayApa('foc','Foco',[FCO.B,FCO.Q,FCO.P,HL_.B,HR.B],'Hace de Sol. En la parte del ángulo, la célula se pone lejos, a 1 m, para que los rayos le lleguen casi paralelos, como los del Sol. En la parte de la distancia se ve cómo se reparte su luz al alejarse.');
ayPar('foc_bom','foc','Bombilla','Desde aquí se cuenta la distancia <i>d</i>. La fórmula supone que es un punto, pero mide varios centímetros: por eso el error de <i>d</i> es de 0,5 cm, mayor que el de la regla.',{p:[FCO.B],mat:[FOM.bom,FOM.esp]});
ayPar('swi','foc','Interruptor','En la práctica se deja encendido. Prueba a apagarlo un momento y mira el polímetro: a la célula le sigue llegando algo de luz, la de la sala.',{p:[SWI.B,SWI.K],v:aySN(()=>S.on)});
ayPar('ray','foc','Rayos de luz','Salen todos con la misma separación, y los que llegan a la célula van en naranja vivo. Cuéntalos al girarla y al alejarla: cuantos menos recibe, menos tensión da.',{sol:true,n:-1,z:zCil('z',.015,.300,.095,0,0,FCO.H),si:()=>AUGON&&S.on});
/* ----- la célula, el disco y la regla ----- */
{const y=CEL.y0*1000,z=(...b)=>ayZ(...b,CELU.g);ayApa('cel','Célula solar',[CELU.B],'Recibe la luz. Con poca, su tensión <i>V</i> es proporcional a la potencia que absorbe: por eso basta con medir <i>V</i>. Son cuatro células en serie, aunque parecen ocho: una tira de metal cruza cada una por la mitad.');
 ayPar('boc','cel','Bornes de la célula','Entre los dos se mide <i>V</i>. Solo está conectado el polímetro, que casi no deja pasar corriente: así, la tensión depende de la luz que llega y no del circuito.',{z:[-46,46].map(x=>z(x-9,x+9,y+1,y+23,8,45))});
 ayApa('dis','Disco graduado',[DSC.B,DSC.q],'Da <i>α</i>, el ángulo con el que llega la luz a la célula: a 90° le da de frente, y a 0°, de canto. Se lee donde señala el canto de la placa. Hay una raya por grado: su error es media división, 0,5°.');
 ayApa('reg','Regla',[RGB_],'Da <i>d</i>, la distancia de la bombilla a la célula. El cero está bajo la bombilla, y se lee donde la toca la raya del disco. En la parte del ángulo, <i>d</i> se queda en 1 m; en la otra es lo que se cambia.')}
/* ----- el polímetro ----- */
{const k=POL.k,cl=[()=>PCL[TALL?'T':'S'].B,CBV.B],M=[POL.g,...cl],z=(...b)=>ayZ(...b,POL.g,POL.F);
 ayPol(POL,{n:'Polímetro',d:'Mide <i>V</i>, la tensión de la célula, que es lo que se anota en casi toda la práctica. La última cifra cambia porque la luz del foco oscila un poco: por eso se toman cinco lecturas y se hace la media.',p:cl,us:['V','COM'],ya:['V','COM'],
  s:'Tiene que estar en 2 V⎓: tensión continua, hasta 2 V. En un alcance mayor se pierden decimales, y en las posiciones de corriente o de resistencia ya no se mide <i>V</i>.',
  h:{t:'Retener',d:'Deja fijo el número para anotarlo. Suéltalo antes de la lectura siguiente: si no, las cinco serían la misma.',v:aySN(()=>POL.ret)}});
 ayPar(k+'_con',k,'Conexión','El borne positivo de la célula va a V·Ω, y el negativo, a COM. Al revés, sale el mismo valor con signo menos.',{p:M,z:['V','COM'].map(j=>{const x=PO.J[j]*1000;return z(x-8.9,x+8.9,8,34,-2,40)})})}
/* ----- el fotómetro ----- */
{const z=(...b)=>ayZ(...b,LXO.g);ayApa('lux','Fotómetro',[LXO.B,...Object.values(LXO.T).map(t=>t.B),CBS.B],'Mide <i>E</i>, la luz que llega a cada distancia, y la da en dos unidades: en lux y en pies-candela. En cada distancia se anotan las dos, para ver cómo se relacionan.');
 ayPar('lx_p','lux','Pantalla','Aquí se lee <i>E</i>, con su unidad. El error es el escalón de la última cifra: en lux, 1 hasta 2000 y 10 a partir de ahí; en pies-candela, 0,1 hasta 186 y 1 a partir de ahí.',{z:z(-28.5,28.5,28.8,33,-65,-16)});
 ayPar('sen','lux','Sensor de luz','Con «Fotómetro» se pone delante de la célula, de pie y mirando al foco, para medir la luz que le llega a ella. Solo cuenta la que ve el ojo, no la infrarroja.',{p:[LXO.S.B]});
 const U=(u,n,e,r)=>ayTx('t'+u,'lux',AYD('Tecla «'+u+'»','“'+u+'” key','Da la luz en '+n+': es <i>E</i><sub>'+r+'</sub> en la ficha. En cada distancia se anotan las dos unidades, sin mover la célula.','Gives the light in '+e+': it is <i>E</i><sub>'+r+'</sub> on the worksheet. At each distance both units are written down, without moving the cell.'),{p:'t'+u,v:aySN(()=>S.u===u)});U('lx','lux','lux','lux');U('fc','pies-candela','foot-candles','sc');
 ayTx('tret','lux',AYD('Tecla «RET.»','“RET.” (hold) key','Deja fijo el número, para anotarlo con calma. Hay que soltarla antes de pasar a otra distancia.','Holds the number, so that it can be written down without haste. It has to be released before going on to another distance.'),{p:'tret',v:aySN(()=>S.ret)});
 ayTx('ton','lux',AYD('Tecla «ENC.»','“ENC.” (on) key','Enciende el fotómetro. Al empezar ya está encendido.','Switches the light meter on. It is already on at the start.'),{p:'ton'});ayTx('toff','lux',AYD('Tecla «APAG.»','“APAG.” (off) key','Apaga el fotómetro.','Switches the light meter off.'),{p:'toff'});
 ayTx('lx_s','lux',AYD('Entrada del sensor','Sensor input','Aquí se enchufa el cable del sensor de luz.','The cable of the light sensor is plugged in here.'),{z:z(-23,-3,7,23,-142,-99)})}
/* ----- lo que cuelga de la pared ----- */
ayApa('cia','Cianotipias',[CIAS.B,CIAS.C,...CIAS.H.map(q=>q.B)],'Dibujos hechos por el Sol: el papel, con sales de hierro, se pone azul donde le da la luz. Cuanta más energía recibe cada centímetro cuadrado, más azul. Esa energía es la irradiación por el tiempo.');
ayPar('cia_t','cia','Tira de prueba','Cada banda estuvo al sol el doble de tiempo que la anterior. Con la misma irradiación, el doble de tiempo es el doble de energía, y el azul sale más oscuro.',{p:[CIAS.H[2].B]});
ayLibre({p:[FCO.B,FCO.Q,FCO.P,CELU.B,DSC.B,DSC.q,POL.g,LXO.B,...Object.values(LXO.T).map(t=>t.B)]});
ayuda({R:{'Ángulo (°)':'dis','Distancia (mm)':'reg'},AP:AYA,L:AYL});
