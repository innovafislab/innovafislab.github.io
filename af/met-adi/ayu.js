/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
// Sitios, en milímetros, en los ejes de cada pieza: los de a.js y cal.js
/* ----- el oscilador ----- */
AYA.osc={n:'Oscilador'};
{const z=(...b)=>ayZ(...b,GO),yv=YV*1000;
 ayPar('mat','osc','Matraz','Guarda el aire cuyo coeficiente adiabático, <i>γ</i>, se mide. Ese aire hace de muelle: cuando el cilindro baja, lo comprime, y el aire lo empuja hacia arriba; cuando sube, el aire se expande y el peso lo hace caer. Cuanto mayor es <i>γ</i>, más deprisa oscila.',{sol:true,z:[zEsf(0,YC,0,RM+.0008,GO),zCil('y',.112,.143,.0180,0,0,GO)]});
 ayPar('gas','osc','Aire del matraz','En rojo, cuando el cilindro lo comprime y se calienta; en azul, cuando se expande y se enfría. Ocurre casi tres veces por segundo, y no le da tiempo a intercambiar calor con el vidrio: es un proceso adiabático.',{sol:true,z:zEsf(0,YC,0,RM-.004,GO),si:()=>AUGON});
 ayPar('tub','osc','Tubo de precisión','Por él sube y baja el cilindro, que cierra el aire del matraz como un émbolo. Encajan tan bien que solo queda una rendija finísima: el aire que escapa por ella separa el cilindro del vidrio, y casi no hay rozamiento.',{sol:true,z:zCil('y',.212,.356,.0092,0,0,GO)});
 ayPar('cil','osc','Cilindro','Es lo que oscila sobre el aire del matraz. El tiempo que tarda en subir y bajar es el periodo, <i>T</i>, del que sale el coeficiente adiabático. En la fórmula entran también su masa, 4,59 g, y su radio, que se obtiene con el calibre.',{p:[CI],n:1});
 ayPar('ori','osc','Orificio','Mantiene la oscilación. Con el cilindro por debajo, el aire que llega no puede salir: la presión sube y lo empuja. Cuando pasa por encima, el aire escapa por aquí, la presión baja y el cilindro cae. Sin él, se pararía enseguida.',{sol:true,n:1,z:ayZ(-2,9,yv-4,yv+13,2,11,GO)});
 ayPar('ani','osc','Anillos negros','Sirven para ajustar la oscilación antes de medir: el borde del cilindro tiene que subir por encima del orificio lo mismo que baja por debajo. Por eso hay dos a cada lado, a las mismas distancias.',{sol:true,n:1,z:RNG.map(y=>zCil('y',YV+y-.0012,YV+y+.0012,.0086,0,0,GO))});}
/* ----- la barrera de luz ----- */
{const z=(...b)=>ayZ(...b,GO);ayApa('bar','Barrera de luz',[BAR,GCT],'Cuenta las oscilaciones del cilindro sin tocarlo: suma una cada vez que corta su rayo de luz. Cuando el contador llega a 300, se para el cronómetro. Si el cilindro oscila poco, no llega a cortar el rayo, y deja de contar.');
 ayPar('cero','bar','Cero','Pone la cuenta a cero, para empezar otra tanda de 300 oscilaciones.',{p:'cero'});
 ayPar('modo','bar','Conmutador','En esta práctica se usa para contar. En las otras posiciones mide tiempos: lo que dura un corte del rayo, o lo que pasa entre dos o tres cortes.',{p:'modo',v:()=>['contar','un corte','dos cortes','tres cortes'][S.mo]})}
/* ----- el aire: bomba, tubo secador, botella y gomas ----- */
ayApa('bom','Bomba de aire',[BOM,KBO],'Da el aire que mantiene oscilando el cilindro. Antes de llegar al matraz, ese aire pasa por el tubo secador y por la botella.');
ayPar('reg','bom','Regulador','Regula el aire que da la bomba. La oscilación se ajusta mejor con la válvula de la botella. Con un toque, la bomba se apaga o se enciende.',{p:[KBO],v:()=>Math.round(S.b*100)+' %'});
ayApa('sec','Tubo secador',[TSE],'Quita la humedad y el polvo del aire antes de que llegue al tubo de precisión. Una gota o una mota frenaría el cilindro y cambiaría su periodo. Dentro lleva algodón.');
AYA.bot={n:'Botella'};
ayPar('bo_','bot','Botella','Suaviza el aire de la bomba, que llega a golpes. De ella sale un caudal casi constante: así, el ritmo de la oscilación lo marca el aire del matraz, y no la bomba.',{sol:true,z:[[0,.116,.0625],[.116,.142,.0535],[.142,.166,.0400],[.166,.216,.0230]].map(q=>zCil('y',...q,0,0,GB))});
ayPar('val','bot','Válvula','Con ella se ajusta la oscilación, hasta que el cilindro suba por encima del orificio lo mismo que baja por debajo. Con poco aire, el cilindro se hunde; con demasiado, sube más de lo que baja.',{p:[KV.B,LLA.B,BOT],z:[ayZ(-40,40,-12,45,93,150,GB)],v:()=>Math.round(S.u*100)+' %'});
/* ----- el barómetro, el cronómetro y el calibre ----- */
ayApa('baro','Barómetro',[BRO,AGB],'Mide la presión atmosférica, <i>p</i><sub>0</sub>, que entra en la fórmula del coeficiente adiabático: sobre el aire del matraz actúan ella y el peso del cilindro. Antes de leerla, dale un golpecito al cristal, tocándolo, para que la aguja se asiente.');
ayCro(CRO,'Mide lo que tardan 300 oscilaciones, <i>t</i><sub>300</sub>. De ese tiempo sale el periodo. Se cronometran tantas porque al pulsar a mano se falla en unas décimas: repartido entre 300, ese error casi no cuenta.');
ayApa('cal','Calibre',[CAL],'Mide el diámetro del cilindro, <i>d</i>. Hay que hacerlo con cuidado: en la fórmula del coeficiente adiabático, el radio está elevado a la cuarta potencia, y un error pequeño en él cuenta cuatro veces. Tócalo para medir.');
ayuda({R:{'Contador':'bar','Cronómetro':'cro'},AP:AYA,L:AYL});
