/* ================= la ayuda: qué es cada cosa, qué hace y qué pasa dentro ================= */
// Sitios, en milímetros, en los ejes de cada pieza: los de a.js y cal.js
/* ----- el oscilador ----- */
AYA.osc={n:'Oscilador'};
{const z=(...b)=>ayZ(...b,GO),yv=YV*1000;
 ayPar('mat','osc','Matraz','Guarda algo más de un litro de aire, que hace de muelle. Cuando el cilindro baja, lo comprime, y el aire lo empuja hacia arriba. Cuando sube, el aire se expande y empuja menos, y el peso lo hace caer.',{sol:true,z:[zEsf(0,YC,0,RM+.0008,GO),zCil('y',.112,.143,.0180,0,0,GO)]});
 ayPar('gas','osc','Aire del matraz','En rojo, cuando está comprimido; en azul, cuando está expandido. Los cambios son tan rápidos que no le da tiempo a ceder ni a tomar calor: eso es lo que quiere decir «adiabático».',{sol:true,z:zEsf(0,YC,0,RM-.004,GO),si:()=>AUGON});
 ayPar('tub','osc','Tubo de precisión','Por dentro es muy liso, y solo unas centésimas de milímetro más ancho que el cilindro. El aire que se escapa por esa rendija lo separa del vidrio, y así apenas hay rozamiento.',{sol:true,z:zCil('y',.212,.356,.0092,0,0,GO)});
 ayPar('cil','osc','Cilindro','Es de plástico y pesa 4,59 g. Nadie lo mueve desde fuera: el peso lo hace caer y el aire comprimido del matraz lo lanza hacia arriba, una y otra vez.',{p:[CI],n:1});
 ayPar('ori','osc','Orificio','Sin él, el cilindro se pararía enseguida. Al destaparlo, sale aire y baja la presión; al caer, el cilindro lo tapa y la presión vuelve a subir. Así recibe un empujón pequeño en cada vuelta, como un columpio.',{sol:true,n:1,z:ayZ(-2,9,yv-4,yv+13,2,11,GO)});
 ayPar('ani','osc','Anillos negros','Hay dos por encima del orificio y dos por debajo, a las mismas distancias. Sirven para ver si el borde del cilindro sube lo mismo que baja.',{sol:true,n:1,z:RNG.map(y=>zCil('y',YV+y-.0012,YV+y+.0012,.0086,0,0,GO))});
 ayPar('esm','osc','Unión esmerilada','Las dos piezas de vidrio son cónicas y mates, y encajan sin goma ni pegamento, sin dejar salir el aire. 29/32 son su diámetro y su largo, en milímetros.',{sol:true,z:zCil('y',.143,.212,.0200,0,0,GO)});
 {const q=t=>slAt(t).toArray();ayPar('ent','osc','Entrada del aire','El tubo baja casi hasta el fondo del matraz. Así, el chorro se frena antes de llegar arriba y no empuja al cilindro contra un lado.',{sol:true,n:1,z:[zHilo([q(.004),q(.118)],.0055,GO),zHilo([q(.118),q(.172)],.0135,GO)]})}
 ayApa('sop','Soporte',[OSB],'Un trípode pesado, una varilla y una pinza que sujeta el matraz por el cuello. El tubo tiene que quedar vertical: si se inclina, el cilindro roza con el vidrio.',{mat:OSB.g.children.map(q=>q.material).filter(m=>!m.transparent&&![GS.esm,GS.ani,GS.ros,M.gom].includes(m))})}
/* ----- la barrera de luz ----- */
{const z=(...b)=>ayZ(...b,GO);ayApa('bar','Barrera de luz',[BAR,GCT],'Cuenta las veces que algo corta un rayo de luz que va de un brazo al otro. Como nada toca el cilindro, contar no cambia cómo oscila.');
 ayPar('haz','bar','Rayo infrarrojo','Sale de un diodo, en un brazo, y llega a un sensor de luz, en el otro. No se ve: es la misma luz que usa el mando de una tele.',{sol:true,z:zHilo([[-.0346,YB,0],[.0346,YB,0]],.0014,GO)});
 ayPar('cnt','bar','Contador','Suma uno cada vez que el cilindro corta el rayo, que pasa por debajo del orificio. Si la oscilación es pequeña, el cilindro no llega a él y deja de contar.',{p:[BAR,GCT],z:z(36,77,264.5,269,-28,-11)});
 ayPar('cero','bar','Cero','Borra la cuenta, para empezar otra medida.',{p:'cero'});
 ayPar('modo','bar','Conmutador','Elige qué hace el aparato: contar, medir lo que dura un corte del rayo, el tiempo entre dos cortes seguidos o el que pasa entre el primero y el tercero.',{p:'modo',v:()=>['contar','un corte','dos cortes','tres cortes'][S.mo]});
 ayPar('cba','bar','Clavijas y cable','Traen los 5 V con los que funciona la barrera. Con ellos lucen el diodo y las cifras.',{p:[BAR],z:z(36,73,200,242.5,-86,-70)})}
/* ----- el aire: bomba, tubo secador, botella y gomas ----- */
ayApa('bom','Bomba de aire',[BOM,KBO],'Es como la de un acuario. Un electroimán, alimentado por la red, hace vibrar una membrana de goma que empuja el aire 50 veces por segundo.');
ayPar('reg','bom','Regulador','Abre o cierra el paso del aire de la bomba. Con un toque, la apaga o la enciende.',{p:[KBO],v:()=>Math.round(S.b*100)+' %'});
ayApa('sec','Tubo secador',[TSE],'Lleva algodón, que retiene la humedad y el polvo. Una gota o una mota de polvo en el tubo de precisión frenaría el cilindro.');
AYA.bot={n:'Botella'};
ayPar('bo_','bot','Botella','La bomba da el aire a golpes. Esta botella, de un litro, hace de almacén: los golpes se quedan en ella, y por la válvula sale un chorro casi continuo.',{sol:true,z:[[0,.116,.0625],[.116,.142,.0535],[.142,.166,.0400],[.166,.216,.0230]].map(q=>zCil('y',...q,0,0,GB))});
ayPar('tpb','bot','Tapón y tubo','El aire entra por aquí. El tapón es cónico: cuanto más se aprieta, mejor cierra. Lleva escritas sus medidas, 32 mm arriba y 26 abajo.',{p:[BOT,ELG],z:ayZ(-110,110,194,290,-110,110,GB)});
ayPar('val','bot','Válvula','Regula cuánto aire pasa al matraz. Tiene que reponer el que sale por el orificio y por la rendija. Con poco, el cilindro se hunde; con demasiado, sube más de lo que baja.',{p:[KV.B,LLA.B,BOT],z:[ayZ(-40,40,-12,45,93,150,GB)],v:()=>Math.round(S.u*100)+' %'});
AYA.gom={n:'Paso del aire'};
ayPar('go_','gom','Gomas','Llevan el aire de la bomba al tubo secador, de ahí a la botella y de ella al matraz. Con el botón naranja se ve por dónde va.',{p:()=>CAB[LK()].B,mat:GS.gom});
ayPar('go_c','gom','Cables','Uno trae los 230 V a la bomba. El otro, los 5 V a la barrera de luz.',{p:()=>CAB[LK()].B,mat:M.cab,z:zCaja(-1,1,-.001,1,-.42,1,SC)});
/* ----- el barómetro, el cronómetro y el calibre ----- */
ayApa('baro','Barómetro',[BRO,AGB],'Dentro hay una caja fina de metal, sin aire. La presión de la sala la aplasta más o menos, y unas palancas llevan ese movimiento, muy aumentado, a la aguja. «Aneroide» quiere decir que no lleva líquido.');
ayPar('ba_e','baro','Escala','Está en hectopascales. Al nivel del mar, la presión media es de 1013 hPa. En Madrid, a más de 600 m de altura, hay menos aire encima y es bastante menor.',{p:[BRO],z:zCil('z',-.002,.003,.076,0,0,BAH)});
ayPar('ba_a','baro','Aguja','A veces se queda un poco pegada por el rozamiento de sus ejes. Con un golpecito en el cristal se asienta en su sitio.',{p:[AGB]});
ayCro(CRO,'Mide lo que tardan muchas oscilaciones seguidas. Al pulsarlo a mano se falla en un par de décimas, tanto si se cronometra una como si son trescientas: repartido entre muchas, ese error casi no cuenta.');
ayApa('cal','Calibre',[CAL],'Mide diámetros y longitudes pequeñas mucho mejor que una regla: aprecia 0,05 mm, menos que el grueso de un cabello.');
ayPar('ca_p','cal','Patas','Se cierran sobre el cilindro hasta que las dos lo tocan, sin apretar. Sus caras son planas y paralelas. Si el cilindro queda torcido, el diámetro sale mayor.',{p:[CAL],z:[ayZ(-14,.5,-41,0,-1,4,CAL),ayZ(-1,17.5,-41,-8.2,-1,4,CSL)]});
ayPar('ca_n','cal','Nonio','Sus 20 divisiones ocupan 19 mm: cada una es 0,05 mm más corta que un milímetro. La raya que coincide con otra de la regla dice cuántas veces 0,05 mm hay que sumar.',{p:[CAL],z:ayZ(-2,35.5,-8.2,.6,-1,5,CSL),n:1});
ayPar('ca_r','cal','Regla','Los milímetros enteros se leen aquí, justo antes del cero del nonio.',{p:[CAL],z:ayZ(42,173,-.4,15.4,-1,3.4,CAL)});
ayPar('ca_i','cal','Patas de arriba','Miden por dentro, como el hueco de un tubo. Aquí no se usan.',{p:[CAL],z:[ayZ(-.5,6.5,19.6,34,-1,3,CAL),ayZ(-6.5,.5,19.6,34,1,4,CSL)]});
ayPar('ca_v','cal','Vástago','Sale por el extremo al abrir el calibre. Mide la profundidad de un agujero.',{p:[CSL],z:ayZ(40.5,173,5.5,9.5,-1,2,CSL)});
ayuda({AP:AYA,L:AYL});
