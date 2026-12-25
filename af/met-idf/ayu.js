/* ================= la ayuda: qué es cada cosa, qué hace y qué pasa dentro ================= */
// Sitios, en milímetros, en los ejes de cada pieza: los de met_lluvia.js
/* ----- la lluvia: el cabezal ----- */
{const g=CAB_.G,z=(...b)=>ayZ(...b,g),{y0,y1,ro}=CAB_.a,B=[CAB_.B];
 ayApa('cab','Cabezal de goteo',B,'Hace de nube: reparte el agua de la bomba en gotas que caen por igual en toda la boca del pluviómetro. Así se puede elegir cuánto llueve.');
 ayPar('agu','cab','Agujas','Son 19, de acero y sin punta. De cada una cuelga una gota, que crece hasta que su peso puede más que la tensión superficial. Entonces cae, y todas son casi iguales.',{p:B,z:zCil('y',LU.YF-.001,LU.YC+.0004,.0575,0,0,g),n:1});
 ayPar('cam','cab','Cámara de agua','Un cilindro de metacrilato con dos centímetros de agua. La presión es la misma sobre todas las agujas, y por eso ninguna gotea más que otra.',{sol:true,z:zCil('y',y0,y1,ro,0,0,g)});
 ayPar('pur','cab','Purgador','Se afloja al llenar el cabezal, para que salga el aire. Una burbuja en una aguja la dejaría sin gotear.',{p:B,z:z(20,42,547,562,7,29),n:1});
 ayPar('cod','cab','Entrada del agua','Un codo de latón. Por él entra el agua que sube de la bomba.',{p:B,z:z(-10,10,547,572,-20,10),n:1});
 ayPar('sop','cab','Soporte','El pie es de hierro macizo. El cabezal queda hacia delante, fuera de él: si el pie no pesara, volcaría.',{p:B,z:[z(-105,105,0,40,-268,-100),z(-30,30,0,600,-190,-64)]});
 ayPar('got','cab','Gotas','Las de una tormenta caen desde una nube y llegan a unos 30 km/h. Estas caen desde cinco centímetros, pero para medir la lluvia solo importa cuánta agua cae.',{sol:true,z:zCil('y',LU.YB+.004,LU.YF-.004,.0560,0,0,g),si:()=>S.f===1&&S.vel>0})}
/* ----- el pluviómetro ----- */
{const P=PLU,g=P.P.g,z=(...b)=>ayZ(...b,g),T=[P.B,P.P,P.N,P.S,P.S0,P.S1,P.A,P.E,P.K];
 ayApa('plu','Pluviómetro de balancín',T,'Es el que llevan las estaciones meteorológicas automáticas. La lluvia se da en milímetros: 1 mm es un litro de agua en cada metro cuadrado de suelo.');
 ayPar('cue','plu','Cuerpo','Una chapa de aluminio que protege el balancín del viento y de lo que salpica. Con el botón naranja se le abre una ventana para ver lo que pasa dentro.',{p:[P.S,P.S0,P.S1]});
 ayPar('boc','plu','Boca','El borde, de latón, está afilado: así cada gota cae dentro o fuera, y no a medias. Recoge la lluvia que cae en 200 cm², como un círculo de 16 cm.',{p:[P.A]});
 ayPar('emb','plu','Embudo','Lleva el agua de toda la boca a un solo chorro, que cae justo en medio del balancín.',{p:[P.E]});
 ayPar('fil','plu','Filtro','No deja pasar hojas ni insectos. En la calle hay que limpiarlo cada poco: atascado, el pluviómetro diría que no llueve.',{p:[P.E],mat:LV.aro,n:1});
 ayPar('bal','plu','Balancín','Son dos cazoletas, una a cada lado de un eje. Mientras una se llena, la otra espera vacía. Con 4 mL de agua, la llena pesa ya bastante para bajar: vuelca, se vacía y deja a la otra bajo el chorro.',{p:[P.K],n:1});
 ayPar('itm','plu','Interruptor magnético','En el tubito de vidrio hay dos láminas de hierro casi juntas. En cada vuelco pasa por delante un imán que lleva el balancín: se atraen, se tocan un instante y dejan pasar la corriente. Ese pulso es el que se cuenta.',{p:[P.N],z:z(-18,18,97,139,-37,-20),n:1});
 ayPar('top','plu','Topes','El balancín descansa en uno o en otro. Subiéndolos o bajándolos cambia el agua que hace falta para volcar: así se calibra el pluviómetro.',{p:[P.N],z:[z(-39,-29,39,88,-6,6),z(29,39,39,88,-6,6)],n:1});
 ayPar('niv','plu','Nivel de burbuja','Con la burbuja en el centro, el pluviómetro está horizontal. Si no lo estuviera, un lado del balancín volcaría antes que el otro.',{p:[P.P],z:z(35,56,19.6,27,33.5,54.5),n:2});
 ayPar('tnv','plu','Tornillos de nivelar','Son tres, y levantan o bajan un poco la base hasta que queda horizontal.',{p:[P.P],z:[90,210,330].map(a=>zCil('y',0,.0108,.0100,.0795*Math.cos(a*DEG),.0795*Math.sin(a*DEG),g)),n:1});
 ayPar('des','plu','Desagües','El agua de cada vuelco sale por el tubo de su lado. En la calle se perdería en el suelo; aquí cae al vaso y vuelve a la bomba.',{p:[P.P],z:[-47,47].map(x=>zCil('y',-.041,.0350,.0212,x/1000,0,g)),n:1});
 ayPar('tri','plu','Trípode','Levanta el pluviómetro para que debajo quepa el vaso. Fuera se atornilla al suelo: el viento lo movería, y las vibraciones hacen volcar el balancín.',{p:[P.B]})}
/* ----- el vaso y los tubos ----- */
AYA.agu_={n:'Circuito del agua'};
ayPar('vas','agu_','Vaso','El agua da vueltas: la bomba la toma de aquí, llueve, el pluviómetro la mide y vuelve a caer aquí. Siempre es la misma.',{sol:true,z:zCil('y',0,LU.hv+.001,LU.rv+.0026,0,0,VAS.g)});
ayPar('tom','agu_','Tubo de toma','Es de acero y lleva un filtro en la punta. Cualquier mota que entrara podría atascar una aguja del cabezal.',{p:[VAS.K],n:1});
ayPar('tui','agu_','Tubo de aspiración','Sube el agua del vaso a la bomba. Es de silicona, blanda y transparente; las burbujas que se ven avanzar dicen lo deprisa que va el agua.',{p:[HTU.B],tr:()=>HTU.c.i.getPoint(.5).toArray()});
ayPar('tuo','agu_','Tubo de subida','Lleva el agua de la bomba al cabezal, medio metro más arriba. Sube porque la bomba no la deja volver.',{p:[HTU.B],tr:()=>HTU.c.o.getPoint(.5).toArray()});
/* ----- el simulador ----- */
{const z=(...b)=>ayZ(...b,BOM.g,BOM.F),[cx,cy]=BO.c;
 ayApa('bom','Simulador de lluvia',[BOM.B,BOM.K,BOM.T.B,BOM.D.B,BOM.R.B].filter(Boolean),'Lleva guardadas las curvas de la lámina. Con el periodo de retorno y la duración que se eligen, mueve la bomba a la velocidad que hace falta para que llueva así.');
 ayPar('lcd','bom','Pantalla','Arriba, lo que se ha elegido. Abajo, el tiempo que lleva lloviendo y la lluvia que ha contado el pluviómetro desde que empezó: sube 0,2 mm con cada vuelco.',{p:[BOM.B],z:z(BO.lcd[0]-98.6,BO.lcd[0]+98.6,BO.lcd[1]-53.6,BO.lcd[1]+53.6,-2,5)});
 ayPar('mT','bom','Periodo de retorno','Elige <i>T</i>. Una lluvia de 100 años no es la que cae cada cien años justos: cada año hay una posibilidad entre cien de que llegue, y puede llegar dos años seguidos.',{p:'mT'});
 ayPar('mD','bom','Duración','Elige <i>t</i>, lo que dura el episodio. Una tormenta de verano puede durar un cuarto de hora; una borrasca, un par de días.',{p:'mD'});
 ayPar('bot','bom','Empezar y parar','Pone en marcha la lluvia o la detiene. Al empezar, el tiempo y la lluvia se ponen a cero; al acabar la duración elegida, se para sola.',{p:'bot'});
 ayPar('pil','bom','Piloto','Luce mientras llueve.',{p:[BOM.g],z:z(BO.B[0]+15,BO.B[0]+25,BO.B[1]+5,BO.B[1]+15,-1,6)});
 ayPar('red','bom','Interruptor de la red','Enciende y apaga el simulador. Al apagarlo se borran el tiempo y la lluvia que marcaba.',{p:'red',v:aySN(()=>S.on)});
 ayPar('plc','bom','Conector del pluviómetro','Por este cable llega un pulso eléctrico en cada vuelco. El aparato los cuenta y los pasa a milímetros.',{p:[BOM.B],z:z(BO.plu[0]-11,BO.plu[0]+11,BO.plu[1]-11,BO.plu[1]+11,-1,40)});
 ayPar('enc','bom','Enchufe y fusible','Por aquí entran los 230 V de la red. El fusible es un hilo muy fino: si pasa demasiada corriente, se funde y la corta antes de que se queme nada.',{p:[BOM.B],z:z(-69,-31,46,120,-250,-198)});
 // la cabeza de la bomba
 AYA.per={n:'Bomba peristáltica'};
 ayPar('cbz','per','Cómo funciona','Mueve el agua sin tocarla: solo aprieta el tubo por fuera. Por eso se usan en los hospitales, para la sangre y el suero. El esófago empuja la comida de la misma forma.',{p:[BOM.B,BOM.rotor],z:z(cx-44.5,cx+44.5,cy-55.5,cy+45.5,1,45)});
 ayPar('rod','per','Rodillos','Aplastan el tubo hasta cerrarlo y ruedan sobre él. El agua que queda entre un rodillo y el siguiente no tiene más remedio que avanzar. La raya roja deja ver cómo ruedan.',{p:[...BOM.rds,...BOM.jau],n:1});
 {const Q=[],R=BOR.RC,y=-BOR.LA;Q.push([-R,y,BO.zt],[-R,0,BO.zt]);for(let i=1;i<12;i++){const a=Math.PI*(1-i/12);Q.push([R*Math.cos(a),R*Math.sin(a),BO.zt])}Q.push([R,0,BO.zt],[R,y,BO.zt]);
  ayPar('laz','per','Tubo de la bomba','Está quieto: solo avanza el agua de dentro. Es de silicona, muy elástica. Al pasar el rodillo recupera su forma, y al hacerlo aspira más agua del vaso.',{sol:true,z:zHilo(Q,.0046,BOM.lazo),n:.4})}}
/* ----- los cables ----- */
AYA.cbl={n:'Cables'};
ayPar('cpl','cbl','Cable del pluviómetro','Une el interruptor magnético con el simulador. En el campo puede medir muchos metros: por él solo pasa un pulso de vez en cuando.',{p:[HPL.B]});
ayPar('cre','cbl','Cable de la red','Trae la corriente del enchufe, a 230 V.',{p:[HRE.B],z:zCaja(-3,3,-.0015,1,-3,3,SC)});
/* ----- la lámina ----- */
{const k=500/297,g=LAM.G,z=(a,b,c,d)=>ayZ((a-148.5)*k,(b-148.5)*k,(105-d)*k,(105-c)*k,-6,8,g);
 ayApa('lam','Curvas IDF',[LAM.B],'Cada curva resume la lluvia medida en un sitio durante muchos años. Cada ciudad tiene las suyas: no llueve igual en Santiago que en Almería.');
 ayPar('lax','lam','Eje de la duración','Cuánto dura el episodio, en minutos. Empieza en 5 min: en menos tiempo, un pluviómetro no distingue bien lo fuerte que llueve.',{p:[LAM.B],z:z(18,264,184,207)});
 ayPar('lay','lam','Eje de la intensidad','La lluvia que cae, de media, en cada minuto. Cuando pasa de 1 mm/min se habla de lluvia torrencial.',{p:[LAM.B],z:z(2,26,24,190)});
 ayPar('lat','lam','Periodo de retorno','Hay una curva por cada <i>T</i>, del mismo color que su rótulo. Para la de 100 años hacen falta muchos datos: casi ningún pluviómetro lleva tanto tiempo midiendo.',{p:[LAM.B],z:z(259,297,22,186)})}
ayuda({AP:AYA,L:AYL});
