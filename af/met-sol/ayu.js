/* ================= la ayuda: qué es cada cosa, qué hace y qué pasa dentro ================= */
// Sitios, en milímetros, en los ejes de cada pieza: los de met_solar.js
/* ----- el foco ----- */
ayFoc(FCO,SWI,[HL_.B,HR.B],{d:'Hace de Sol. De cerca, su luz se abre en todas direcciones; la del Sol, que está a 150 millones de kilómetros, llega casi en rayos paralelos.',on:()=>S.on});
ayPar('ray','foc','Rayos de luz','Salen todos con la misma separación. Los que llegan a las células van en naranja vivo: fíjate en cuántos son al girarlas y al alejarlas.',{sol:true,n:-1,z:zCil('z',.015,.300,.095,0,0,FCO.H),si:()=>AUGON&&S.on});
/* ----- la célula, el disco y la regla ----- */
{const y=CEL.y0*1000,z=(...b)=>ayZ(...b,CELU.g);ayApa('cel','Célula solar',[CELU.B],'Convierte la luz en electricidad sin gastar nada ni mover ninguna pieza. Son cuatro células iguales, una detrás de otra en el circuito: por eso sus tensiones se suman.');
 ayPar('sil','cel','Silicio','Cada célula es una lámina de silicio con dos capas distintas. La luz arranca electrones de sus átomos, y la frontera entre las dos capas los empuja siempre hacia el mismo lado: de ahí sale la tensión.',{z:z(-52.6,52.6,y+34,y+88.6,8.2,10.4)});
 ayPar('bus','cel','Rayas de metal','Recogen los electrones que arranca la luz y los llevan a la célula siguiente. Son finas para no dar sombra al silicio.',{z:z(-52.6,52.6,y+61,y+65.4,8.2,10.4),n:1});
 ayPar('boc','cel','Bornes de la célula','Aquí aparece la tensión. No hay nada conectado más que el polímetro, que casi no deja pasar corriente: los electrones están empujados, pero no tienen por dónde salir.',{z:[-46,46].map(x=>z(x-9,x+9,y+1,y+23,8,45))});
 ayPar('bar','cel','Varilla y pie','La placa gira sobre la varilla. El pie es de hierro: pesa, para que no vuelque.',{z:[z(-34,34,0,60,-45,34),z(-7,7,55,129.6,-7,7)]});
 ayApa('dis','Disco graduado',[DSC.B,DSC.q],'Mide <i>α</i>, el ángulo entre la placa y la dirección de la luz. A 90° la luz llega de frente. A 0° la placa está de canto, y la luz pasa de largo.');
 ayApa('reg','Regla',[RGB_],'Mide <i>d</i>, la distancia de la bombilla a la célula. El cero queda debajo de la bombilla, y <i>d</i> se lee donde la toca la raya del disco.')}
/* ----- el polímetro ----- */
ayPol(POL,{n:'Polímetro',d:'Mide la tensión entre los dos bornes de la célula. Es la que da cuando no tiene que mover nada: con un motor o una bombilla conectados, bajaría.',p:[()=>PCL[TALL?'T':'S'].B],b:{mA:'Para corrientes de hasta 200 mA. Aquí no se usa: de la célula solo se mide la tensión.'}});
/* ----- el fotómetro ----- */
{const z=(...b)=>ayZ(...b,LXO.g);ayApa('lux','Fotómetro',[LXO.B,...Object.values(LXO.T).map(t=>t.B)],'Mide la iluminancia: cuánta luz visible llega a cada metro cuadrado. Una clase suele tener unos 500 lx; una calle de noche, unos 10, y el sol del mediodía da cerca de 100 000.');
 ayPar('lx_p','lux','Pantalla del fotómetro','Da la lectura y su unidad. Cambia sola de alcance: hasta 2000 lx cuenta de uno en uno y, por encima, de diez en diez.',{z:z(-28.5,28.5,28.8,33,-65,-16)});
 ayPar('sen','lux','Sensor','Bajo la cúpula hay un fotodiodo, una célula de silicio muy pequeña, con un filtro que le hace ver los colores como el ojo. La luz infrarroja del foco, que el ojo no ve, no la cuenta.',{p:[LXO.S.B]});
 ayPar('dif','lux','Cúpula blanca','Reparte por dentro la luz que recibe. Así cuenta bien también la que llega inclinada.',{p:[LXO.S.B],z:zCil('y',.0195,.0300,.0225,.0125,0,LXO.S.g)});
 const t=(i,n,d,v)=>ayPar('t'+i,'lux',n,d,{p:'t'+i,v});
 t('on','Encender','Enciende el fotómetro. Funciona con una pila de 9 V.',aySN(()=>S.lx));t('off','Apagar','Apaga el fotómetro.');t('ret','Retener','Deja fija la lectura para anotarla con calma. Otra pulsación, y vuelve a medir.',aySN(()=>S.ret));
 t('lx','Lux','Da la lectura en lux. Un lux es, más o menos, la luz que da una vela a un metro de distancia.',aySN(()=>S.u==='lx'));t('fc','Pies-candela','Da la lectura en pies-candela, la unidad que se usa en Estados Unidos: la luz de una vela, pero a un pie de distancia, que es menos de un metro.',aySN(()=>S.u==='fc'));
 ayPar('cse','lux','Cable del sensor','Lleva al aparato la corriente del fotodiodo, que es muy pequeña y proporcional a la luz.',{p:[CBS.B]})}
AYA.cir={n:'Circuito'};
ayPar('cce','cir','Cables de la célula','Llevan la tensión de la célula al polímetro: el rojo, del borne positivo; el negro, del negativo. Cambiados, la lectura saldría con signo menos.',{p:[CBV.B]});
ayuda({AP:AYA,L:AYL});
