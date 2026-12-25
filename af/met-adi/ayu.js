/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
// Sitios, en milímetros, en los ejes de cada pieza: los de a.js y cal.js
/* ----- el oscilador ----- */
AYA.osc={n:'Oscilador'};
{const z=(...b)=>ayZ(...b,GO),yv=YV*1000;
 ayPar('mat','osc','Matraz','Guarda el aire cuyo coeficiente adiabático, <i>γ</i>, se mide. Ese aire hace de muelle: cuando el cilindro baja, lo comprime, y el aire lo empuja hacia arriba; cuando sube, el aire se expande y el peso lo hace caer. Cuanto mayor es <i>γ</i>, más deprisa oscila.',{sol:true,z:[zEsf(0,YC,0,RM+.0008,GO),zCil('y',.112,.143,.0180,0,0,GO)]});
 ayPar('gas','osc','Aire del matraz','En rojo, cuando el cilindro lo comprime y se calienta; en azul, cuando se expande y se enfría. Ocurre casi tres veces por segundo, y no le da tiempo a intercambiar calor con el vidrio: es un proceso adiabático.',{sol:true,z:zEsf(0,YC,0,RM-.004,GO),si:()=>AUGON});
 ayPar('tub','osc','Tubo de precisión','Por él sube y baja el cilindro, que cierra el aire del matraz como un émbolo. Encajan tan bien que solo queda una rendija finísima: el aire que escapa por ella separa el cilindro del vidrio, y casi no hay rozamiento.',{sol:true,z:zCil('y',.212,.356,.0092,0,0,GO)});
 ayPar('cil','osc','Cilindro','Es lo que oscila sobre el aire del matraz. El tiempo que tarda en subir y bajar es el periodo <i>T</i>, del que sale <i>γ</i>. En la fórmula entran también su masa, 4,59 g, y su radio, que se obtiene con el calibre.',{p:[CI],n:1});
 ayPar('ori','osc','Orificio','Mantiene la oscilación. Con el cilindro por debajo, el aire que llega no puede salir: la presión sube y lo empuja. Cuando pasa por encima, el aire escapa por aquí, la presión baja y el cilindro cae. Sin él, se pararía enseguida.',{sol:true,n:1,z:ayZ(-2,9,yv-4,yv+13,2,11,GO)});
 ayPar('ani','osc','Anillos negros','Sirven para ajustar la oscilación antes de medir: el borde del cilindro tiene que subir por encima del orificio lo mismo que baja por debajo. Por eso hay dos a cada lado, a las mismas distancias.',{sol:true,n:1,z:RNG.map(y=>zCil('y',YV+y-.0012,YV+y+.0012,.0086,0,0,GO))});
 ayPar('esm','osc','Unión esmerilada','Une el tubo con el matraz sin dejar salir el aire. Si hubiera una fuga, la presión no llegaría a empujar bien el cilindro.',{sol:true,z:zCil('y',.143,.212,.0200,0,0,GO)});
 {const q=t=>slAt(t).toArray();ayPar('ent','osc','Entrada del aire','Por aquí llega el aire de la bomba, que repone el que sale por el orificio y por la rendija. Así el cilindro no deja de oscilar en toda la medida.',{sol:true,n:1,z:[zHilo([q(.004),q(.118)],.0055,GO),zHilo([q(.118),q(.172)],.0135,GO)]})}
 ayApa('sop','Soporte',[OSB],'Sujeta el matraz con el tubo bien vertical. Si se inclinara, el cilindro rozaría con el vidrio, y la oscilación ya no dependería solo del aire.',{mat:OSB.g.children.map(q=>q.material).filter(m=>!m.transparent&&![GS.esm,GS.ani,GS.ros,M.gom].includes(m))})}
/* ----- la barrera de luz ----- */
{const z=(...b)=>ayZ(...b,GO);ayApa('bar','Barrera de luz',[BAR,GCT],'Cuenta las oscilaciones del cilindro sin tocarlo: suma una cada vez que corta su rayo de luz. Así se sabe cuándo van 300 y hay que parar el cronómetro.');
 ayPar('haz','bar','Rayo infrarrojo','El cilindro lo corta una vez en cada oscilación, y así se cuentan. Es luz infrarroja, que no se ve.',{sol:true,z:zHilo([[-.0346,YB,0],[.0346,YB,0]],.0014,GO)});
 ayPar('cnt','bar','Contador','Da el número de oscilaciones. Al llegar a 300 se para el cronómetro. Si el cilindro oscila poco, no llega a cortar el rayo, y deja de contar.',{p:[BAR,GCT],z:z(36,77,264.5,269,-28,-11)});
 ayPar('cero','bar','Cero','Pone la cuenta a cero, para empezar otra tanda de 300 oscilaciones.',{p:'cero'});
 ayPar('modo','bar','Conmutador','En esta práctica se usa para contar. En las otras posiciones mide tiempos: lo que dura un corte del rayo, o lo que pasa entre dos o tres cortes.',{p:'modo',v:()=>['contar','un corte','dos cortes','tres cortes'][S.mo]})}
/* ----- el aire: bomba, tubo secador, botella y gomas ----- */
ayApa('bom','Bomba de aire',[BOM,KBO],'Da el aire que mantiene oscilando el cilindro. Antes de llegar al matraz, ese aire pasa por el tubo secador y por la botella.');
ayPar('reg','bom','Regulador','Regula el aire que da la bomba. La oscilación se ajusta mejor con la válvula de la botella. Con un toque, la bomba se apaga o se enciende.',{p:[KBO],v:()=>Math.round(S.b*100)+' %'});
ayApa('sec','Tubo secador',[TSE],'Quita la humedad y el polvo del aire antes de que llegue al tubo de precisión. Una gota o una mota frenaría el cilindro y cambiaría su periodo. Dentro lleva algodón.');
AYA.bot={n:'Botella'};
ayPar('bo_','bot','Botella','Suaviza el aire de la bomba, que llega a golpes. De ella sale un chorro casi continuo: así, el ritmo de la oscilación lo marca el aire del matraz, y no la bomba.',{sol:true,z:[[0,.116,.0625],[.116,.142,.0535],[.142,.166,.0400],[.166,.216,.0230]].map(q=>zCil('y',...q,0,0,GB))});
ayPar('tpb','bot','Tapón y tubo','Por este tubo entra en la botella el aire que viene del tubo secador. El tapón la cierra, para que solo salga por la válvula.',{p:[BOT,ELG],z:ayZ(-110,110,194,290,-110,110,GB)});
ayPar('val','bot','Válvula','Con ella se ajusta la oscilación, hasta que el cilindro suba por encima del orificio lo mismo que baja por debajo. Con poco aire, el cilindro se hunde; con demasiado, sube más de lo que baja.',{p:[KV.B,LLA.B,BOT],z:[ayZ(-40,40,-12,45,93,150,GB)],v:()=>Math.round(S.u*100)+' %'});
AYA.gom={n:'Paso del aire'};
ayPar('go_','gom','Gomas','Llevan el aire de la bomba al tubo secador, de ahí a la botella y de ella al matraz. Con el botón naranja se ve por dónde va.',{p:()=>CAB[LK()].B,mat:GS.gom});
/* ----- el barómetro, el cronómetro y el calibre ----- */
ayApa('baro','Barómetro',[BRO,AGB],'Mide la presión atmosférica, <i>p</i><sub>0</sub>, que hace falta para calcular <i>γ</i>. Sobre el aire del matraz actúan ella y el peso del cilindro.');
ayPar('ba_e','baro','Escala','Tiene una raya por hectopascal. Madrid está a más de 600 m de altura, y por eso marca bastante menos que los 1013 hPa del nivel del mar.',{p:[BRO],z:zCil('z',-.002,.003,.076,0,0,BAH)});
ayPar('ba_a','baro','Aguja','Antes de leer <i>p</i><sub>0</sub>, dale un golpecito al cristal, tocándolo: la aguja puede haberse quedado un poco pegada.',{p:[AGB]});
ayCro(CRO,'Mide lo que tardan 300 oscilaciones, <i>t</i><sub>300</sub>. De ese tiempo sale el periodo. Se cronometran tantas porque al pulsar a mano se falla en unas décimas: repartido entre 300, ese error casi no cuenta.','Pone en marcha la cuenta y la para: con el contador a cero y cuando llega a 300. Es lo que hacen «Empezar» y «Parar».');
ayApa('cal','Calibre',[CAL],'Mide el diámetro del cilindro, <i>d</i>. Hay que hacerlo con cuidado: en la fórmula de <i>γ</i>, el radio está elevado a la cuarta potencia, y un error pequeño en él cuenta cuatro veces.');
ayPar('ca_p','cal','Patas','Se cierran sobre el cilindro hasta que las dos lo tocan, sin apretar. Si el cilindro queda torcido entre ellas, el diámetro sale mayor.',{p:[CAL],z:[ayZ(-14,.5,-41,0,-1,4,CAL),ayZ(-1,17.5,-41,-8.2,-1,4,CSL)]});
ayPar('ca_n','cal','Nonio','Aquí se leen las fracciones de milímetro del diámetro. La raya que coincide con otra de la regla dice cuántas veces 0,05 mm hay que sumar.',{p:[CAL],z:ayZ(-2,35.5,-8.2,.6,-1,5,CSL),n:1});
ayPar('ca_r','cal','Regla','Aquí se leen los milímetros enteros del diámetro, justo antes del cero del nonio.',{p:[CAL],z:ayZ(42,173,-.4,15.4,-1,3.4,CAL)});
ayPar('ca_i','cal','Patas de arriba','En esta práctica no se usan. Sirven para medir huecos por dentro.',{p:[CAL],z:[ayZ(-.5,6.5,19.6,34,-1,3,CAL),ayZ(-6.5,.5,19.6,34,1,4,CSL)]});
ayPar('ca_v','cal','Vástago','En esta práctica no se usa. Sirve para medir la profundidad de un agujero.',{p:[CSL],z:ayZ(40.5,173,5.5,9.5,-1,2,CSL)});
ayuda({AP:AYA,L:AYL});
