/* ================= la ayuda: para qué sirve cada cosa en esta práctica ================= */
// Primero, su papel: qué se mide o qué se decide con ella, y en qué parte. Después, qué cambia cada mando. Cómo está hecha, al final y solo si ayuda. Lo que se entiende al verlo (los pies, el mango del foco, los cables) no lleva texto propio: sale el del aparato al que pertenece
// Sitios, en milímetros, en los ejes de cada pieza: los de met_solar.js
/* ----- el foco ----- */
ayApa('foc','Foco',[FCO.B,FCO.Q,FCO.P,HL_.B,HR.B],'Hace de Sol. En la parte del ángulo, la célula se pone lejos, a 1 m, para que los rayos le lleguen casi paralelos, como los del Sol. En la parte de la distancia se ve cómo se reparte su luz al alejarse.');
ayPar('foc_bom','foc','Bombilla','De aquí sale la luz, y desde aquí se cuenta la distancia <i>d</i>. La fórmula supone que es un punto, pero mide varios centímetros: por eso el error de <i>d</i> es de 0,5 cm, mayor que el de la regla.',{p:[FCO.B],mat:[FOM.bom,FOM.esp]});
ayPar('swi','foc','Interruptor','En la práctica se deja encendido. Prueba a apagarlo un momento y mira el polímetro: a la célula le sigue llegando algo de luz, la de la sala.',{p:[SWI.B,SWI.K],v:aySN(()=>S.on)});
ayPar('ray','foc','Rayos de luz','Salen todos con la misma separación, y los que llegan a la célula van en naranja vivo. Cuéntalos al girarla y al alejarla: cuantos menos recibe, menos tensión da.',{sol:true,n:-1,z:zCil('z',.015,.300,.095,0,0,FCO.H),si:()=>AUGON&&S.on});
/* ----- la célula, el disco y la regla ----- */
{const y=CEL.y0*1000,z=(...b)=>ayZ(...b,CELU.g);ayApa('cel','Célula solar',[CELU.B],'Es la superficie que recibe la luz. Da una tensión <i>V</i> que, con poca luz, es proporcional a la potencia que absorbe: así se compara la que le llega con cada ángulo y a cada distancia. Son cuatro células seguidas, y sus tensiones se suman.');
 ayPar('boc','cel','Bornes de la célula','Entre los dos se mide <i>V</i>. Solo está conectado el polímetro, que casi no deja pasar corriente: así, la tensión depende de la luz que llega y no del circuito.',{z:[-46,46].map(x=>z(x-9,x+9,y+1,y+23,8,45))});
 ayApa('dis','Disco graduado',[DSC.B,DSC.q],'Da <i>α</i>, el ángulo con el que llega la luz a la célula: a 90° le da de frente, y a 0°, de canto. Se lee donde señala el canto de la placa. Hay una raya por grado: su error es media división, 0,5°.');
 ayApa('reg','Regla',[RGB_],'Da <i>d</i>, la distancia de la bombilla a la célula. El cero está bajo la bombilla, y se lee donde la toca la raya del disco. En la parte del ángulo, <i>d</i> se queda en 1 m; en la otra es lo que se cambia.')}
/* ----- el polímetro ----- */
{const k=POL.k,q=PO,M=[POL.g,()=>PCL[TALL?'T':'S'].B,CBV.B],z=(...b)=>ayZ(...b,POL.g,POL.F),bo=(j,n,d)=>{const x=q.J[j]*1000;ayPar(k+'_b'+j,k,n,d,{p:M,z:z(x-8.9,x+8.9,8,34,-2,40)})},no='En esta práctica no se usa: es para medir corrientes, y de la célula solo se mide la tensión.';
 ayApa(k,'Polímetro',M,'Mide <i>V</i>, la tensión de la célula, que es lo que se anota en casi toda la práctica. La última cifra cambia porque la luz del foco oscila un poco: por eso se toman cinco lecturas y se hace la media.');
 ayPar(k+'_sel',k,'Selector','Tiene que estar en 2 V⎓: tensión continua, hasta 2 V. En un alcance mayor se pierden decimales, y en las posiciones de corriente o de resistencia ya no se mide <i>V</i>.',{p:k+'s',v:()=>{const p=POL.p();return p.sy+' '+p.lab}});
 ayPar(k+'_h',k,'Retener','Deja fijo el número para anotarlo. Suéltalo antes de la lectura siguiente: si no, las cinco serían la misma.',{p:k+'h',v:aySN(()=>POL.ret)});
 bo('V','Borne de tensiones','Aquí llega el cable rojo, del borne positivo de la célula. Si se cambia con el negro, sale el mismo valor con signo menos.');
 bo('COM','Borne común','Aquí llega el cable negro, del borne negativo de la célula. <i>V</i> es la tensión del borne rojo respecto a este.');bo('10A','Borne de 10 A',no);bo('mA','Borne de miliamperios',no)}
/* ----- el fotómetro ----- */
{const z=(...b)=>ayZ(...b,LXO.g);ayApa('lux','Fotómetro',[LXO.B,...Object.values(LXO.T).map(t=>t.B),CBS.B],'Mide <i>E</i>, la luz que llega a cada distancia, y la da en dos unidades: en lux y en pies-candela. En cada distancia se anotan las dos, para ver cómo se relacionan.');
 ayPar('lx_p','lux','Pantalla','Aquí se lee <i>E</i>, con su unidad. El error es el escalón de la última cifra: en lux, 1 hasta 2000 y 10 a partir de ahí; en pies-candela, 0,1 hasta 186 y 1 a partir de ahí.',{z:z(-28.5,28.5,28.8,33,-65,-16)});
 ayPar('sen','lux','Sensor de luz','Ocupa el sitio de la célula para medir la luz que le llega a ella: por eso se pone justo delante, de pie y mirando al foco. Solo cuenta la luz que ve el ojo, no la infrarroja.',{p:[LXO.S.B]});
 const t=(i,n,d,v)=>ayPar('t'+i,'lux',n,d,{p:'t'+i,v});
 t('ret','Retener','Deja fijo el número para anotarlo. Púlsalo otra vez antes de mover la célula: si no, anotarías la luz de la distancia anterior.',aySN(()=>S.ret));
 t('lx','Lux','Da <i>E</i> en lux, la unidad del Sistema Internacional: es la <i>E</i><sub>lux</sub> de la ficha.',aySN(()=>S.u==='lx'));
 t('fc','Pies-candela','Da <i>E</i> en pies-candela, la unidad que se usa en Estados Unidos: es la <i>E</i><sub>sc</sub> de la ficha. Anota las dos unidades sin mover la célula.',aySN(()=>S.u==='fc'))}
ayuda({AP:AYA,L:AYL});
