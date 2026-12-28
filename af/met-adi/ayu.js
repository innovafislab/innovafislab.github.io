/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
// Sitios, en milímetros, en los ejes de cada pieza: los de a.js y cal.js
/* ----- el oscilador ----- */
AYA.osc={n:'Oscilador'};
{const z=(...b)=>ayZ(...b,GO),yv=YV*1000;
 ayPar('mat','osc','Matraz','Contiene el aire cuyo coeficiente adiabático, <i>γ</i>, se mide. Ese aire hace de muelle del cilindro: se comprime cuando baja y se expande cuando sube. Cuanto mayor es <i>γ</i>, más deprisa oscila.',{sol:true,z:[zEsf(0,YC,0,RM+.0008,GO),zCil('y',.112,.143,.0180,0,0,GO)]});
 ayPar('gas','osc','Aire del matraz','En rojo, cuando el cilindro lo comprime y se calienta; en azul, cuando se expande y se enfría. Es tan rápido que casi no intercambia calor con el vidrio: es un proceso adiabático.',{sol:true,z:zEsf(0,YC,0,RM-.004,GO),si:()=>AUGON});
 ayPar('tub','osc','Tubo de precisión','Por él sube y baja el cilindro, que cierra el matraz como un émbolo. Entre los dos queda una rendija finísima: el aire que escapa por ella los separa, y casi no hay rozamiento.',{sol:true,z:zCil('y',.212,.356,.0092,0,0,GO)});
 ayPar('cil','osc','Cilindro','Oscila sobre el aire del matraz, y de su periodo, <i>T</i>, sale el coeficiente adiabático. En la fórmula entran también su masa, 4,59 g, y su radio, que se obtiene con el calibre.',{p:[CI],n:1});
 ayPar('ori','osc','Orificio','Mantiene la oscilación. Con el cilindro por debajo, el aire que llega no puede salir, y lo empuja. Cuando pasa por encima, el aire escapa por aquí, la presión baja y el cilindro cae.',{sol:true,n:1,z:ayZ(-2,9,yv-4,yv+13,2,11,GO)});
 ayPar('ani','osc','Anillos negros','Sirven para ajustar la oscilación antes de medir: el borde del cilindro tiene que subir por encima del orificio lo mismo que baja por debajo.',{sol:true,n:1,z:RNG.map(y=>zCil('y',YV+y-.0012,YV+y+.0012,.0086,0,0,GO))});}
/* ----- la barrera de luz ----- */
{const z=(...b)=>ayZ(...b,GO);ayApa('bar','Barrera de luz',[BAR,GCT],'Cuenta las oscilaciones sin tocar el cilindro: suma una cada vez que corta su rayo de luz. Al llegar a 300 se para el cronómetro. Si el cilindro oscila poco, no corta el rayo, y deja de contar.');
 ayPar('cero','bar','Cero','Pone la cuenta a cero, para empezar otra tanda de 300 oscilaciones.',{p:'cero'});
 ayPar('modo','bar','Conmutador','En esta práctica se usa para contar. En las otras posiciones mide tiempos: lo que dura un corte del rayo, o lo que pasa entre dos o tres cortes.',{p:'modo',v:()=>['contar','un corte','dos cortes','tres cortes'][S.mo]});
 ayTx('bar_al','bar',AYD('Alimentación','Power supply','Por estas dos clavijas le llegan los 5 V con los que funciona: la roja es el positivo, y la azul, el negativo.','These two plugs bring it the 5 V it works with: the red one is the positive, and the blue one, the negative.'),{p:[BAR],z:PLB.map(x=>z(x*1000-8,x*1000+8,YB*1000-52,YB*1000-13.4,ZPL*1000-7,ZPL*1000+7))})}
/* ----- el aire: bomba, tubo secador, botella y gomas ----- */
ayApa('bom','Bomba de aire',[BOM,KBO],'Da el aire que mantiene oscilando el cilindro. Antes de llegar al matraz, ese aire pasa por el tubo secador y por la botella.');
ayPar('reg','bom','Regulador','Regula el aire que da la bomba. La oscilación se ajusta mejor con la válvula de la botella. Con un toque, la bomba se apaga o se enciende.',{p:[KBO],v:()=>Math.round(S.b*100)+' %'});
ayApa('sec','Tubo secador',[TSE],'Quita la humedad y el polvo del aire antes de que llegue al tubo de precisión. Una gota o una mota frenaría el cilindro y cambiaría su periodo. Dentro lleva algodón.');
AYA.bot={n:'Botella'};
ayPar('bo_','bot','Botella','Suaviza el aire de la bomba, que llega a golpes. De ella sale un caudal casi constante: así, el ritmo de la oscilación lo marca el aire del matraz, y no la bomba.',{sol:true,z:[[0,.116,.0625],[.116,.142,.0535],[.142,.166,.0400],[.166,.216,.0230]].map(q=>zCil('y',...q,0,0,GB))});
ayPar('val','bot','Válvula','Con ella se ajusta la oscilación: el cilindro tiene que subir por encima del orificio lo mismo que baja por debajo. Con poco aire se hunde; con demasiado, sube más de lo que baja.',{p:[KV.B,LLA.B,BOT],z:[ayZ(-40,40,-12,45,93,150,GB)],v:()=>Math.round(S.u*100)+' %'});
/* ----- el barómetro, el cronómetro y el calibre ----- */
ayApa('baro','Barómetro',[BRO,AGB],'Mide la presión atmosférica, <i>p</i><sub>0</sub>, que entra en la fórmula: sobre el aire del matraz actúan ella y el peso del cilindro. Antes de leerla, dale un golpecito al cristal para que la aguja se asiente.');
ayCro(CRO,'Mide lo que tardan 300 oscilaciones, <i>t</i><sub>300</sub>. De ese tiempo sale el periodo. Se cronometran tantas porque al pulsar a mano se falla en unas décimas: repartido entre 300, ese error casi no cuenta.');
ayApa('cal','Calibre',[CAL],'Mide el diámetro del cilindro, <i>d</i>. En la fórmula, el radio está elevado a la cuarta potencia: su error relativo cuenta cuatro veces, y hay que medirlo con cuidado. Tócalo para medir.');
// el oscilador, la barrera y la botella, a la vista desde el principio
{const g=BAR.g||BAR,b=new THREE.Box3();g.traverse(q=>{if(q.isMesh&&q.geometry.attributes.position){q.geometry.computeBoundingBox();b.union(q.geometry.boundingBox)}});
 ayLibre({sol:true,z:[zEsf(0,YC,0,RM,GO),zCil('y',.112,.356,.0180,0,0,GO),zCil('y',0,.216,.0625,0,0,GB),zCaja(b.min.x,b.max.x,b.min.y,b.max.y,b.min.z,b.max.z,g)]})}
ayApa('lmn','Lámina del oscilador',[LMN.B,LMN.C],'Las letras de la fórmula, en un dibujo: <i>m</i> y <i>r</i> son del cilindro; <i>V</i> y <i>p</i>, del aire que hay debajo, y <i>T</i> es lo que tarda en subir y bajar una vez. A la derecha, el equilibrio de fuerzas del que sale <i>p</i>.');
ayCal(AYL);
ayuda({R:{'Contador':'bar','Cronómetro':'cro'},AP:AYA,L:AYL});
