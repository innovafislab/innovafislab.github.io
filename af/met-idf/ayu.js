/* ================= la ayuda: para qué sirve cada cosa en esta práctica ================= */
// Primero, su papel: qué se mide o qué se decide con ella, y en qué parte. Después, qué cambia cada mando. Cómo está hecha, al final y solo si ayuda. Lo que se entiende al verlo (el trípode, las gotas, el enchufe) no lleva texto propio: sale el del aparato al que pertenece
// Sitios, en milímetros, en los ejes de cada pieza: los de met_lluvia.js
/* ----- la lámina ----- */
{const k=500/297,g=LAM.G,z=(a,b,c,d)=>ayZ((a-148.5)*k,(b-148.5)*k,(105-d)*k,(105-c)*k,-6,8,g);
 ayApa('lam','Curvas IDF',[LAM.B],'Es lo que se estudia: la lluvia más fuerte que cabe esperar una vez cada <i>T</i> años, según lo que dure. En la parte 1 se leen aquí las intensidades. En la parte 2, una de estas curvas se obtiene midiendo.');
 ayPar('lax','lam','Eje de la duración','Lo que dura el episodio, <i>t</i>. Cada duración que pongas en el simulador es un punto de este eje. Una división pequeña es 1 min.',{p:[LAM.B],z:z(18,264,184,207)});
 ayPar('lay','lam','Eje de la intensidad','La intensidad media del episodio, <i>I</i>. Cuidado con la unidad: aquí está en mm/min, y la ficha la pide en mm/h. Una división pequeña son 0,1 mm/min.',{p:[LAM.B],z:z(2,26,24,190)});
 ayPar('lat','lam','Periodo de retorno','Cada curva es la de un periodo de retorno, <i>T</i>. La de 100 años no llega cada cien años justos: cada año hay una posibilidad entre cien de que se supere. En la parte 2 se trabaja solo con la que te asignen.',{p:[LAM.B],z:z(259,297,22,186)})}
/* ----- el simulador ----- */
{const z=(...b)=>ayZ(...b,BOM.g,BOM.F),[cx,cy]=BO.c;
 ayApa('bom','Simulador de lluvia',[BOM.B,BOM.K,BOM.T.B,BOM.D.B,BOM.R.B,HRE.B].filter(Boolean),'Hace llover lo que dice la lámina: para el periodo de retorno y la duración que elijas, mueve la bomba a la velocidad que da la intensidad de ese episodio. Además, cuenta la lluvia que recoge el pluviómetro.');
 ayPar('lcd','bom','Pantalla','Aquí se leen los dos datos de cada medida: el tiempo que ha llovido, <i>t</i>, y la lluvia acumulada, <i>P</i>. Anótalos cuando deje de llover: al empezar otro episodio vuelven a cero.',{p:[BOM.B],z:z(BO.lcd[0]-98.6,BO.lcd[0]+98.6,BO.lcd[1]-53.6,BO.lcd[1]+53.6,-2,5)});
 ayPar('mT','bom','Periodo de retorno','Elige cuál de las curvas de la lámina vas a obtener. Pon el que te haya dado el profesor y no lo cambies: los diez puntos del ajuste tienen que ser de la misma curva.',{p:'mT'});
 ayPar('mD','bom','Duración','Elige cuánto dura el episodio. Cada duración da un punto de tu curva: hacen falta diez, entre 5 y 60 min, bien repartidas para que la recta del ajuste quede clara.',{p:'mD'});
 ayPar('bot','bom','Empezar y parar','Empieza el episodio, con el tiempo y la lluvia a cero. Al cumplirse la duración elegida, la lluvia para sola. Si la paras antes, no uses esa medida: ha llovido con la intensidad de un episodio más largo.',{p:'bot'});
 ayPar('red','bom','Interruptor de la red','En la práctica se deja encendido. Si se apaga en mitad de un episodio, se borran el tiempo y la lluvia, y hay que repetir esa medida.',{p:'red',v:aySN(()=>S.on)});
 // la cabeza de la bomba
 AYA.per={n:'Bomba peristáltica'};
 ayPar('cbz','','Bomba peristáltica','Fija la intensidad de la lluvia: cuanto más deprisa gira, más agua sube al cabezal cada minuto. El simulador le pone la velocidad que toca según <i>T</i> y <i>t</i>. Fíjate en cómo cambia al elegir otra duración.',{p:[BOM.B,BOM.rotor],z:z(cx-44.5,cx+44.5,cy-55.5,cy+45.5,1,45)});
 ayPar('rod','per','Rodillos','Aplastan el tubo y ruedan sobre él, y así empujan el agua que queda entre un rodillo y el siguiente. En cada vuelta pasa siempre la misma cantidad: por eso la intensidad depende solo de lo deprisa que giran.',{p:[...BOM.rds,...BOM.jau],n:1});
 {const Q=[],R=BOR.RC,y=-BOR.LA;Q.push([-R,y,BO.zt],[-R,0,BO.zt]);for(let i=1;i<12;i++){const a=Math.PI*(1-i/12);Q.push([R*Math.cos(a),R*Math.sin(a),BO.zt])}Q.push([R,0,BO.zt],[R,y,BO.zt]);
  ayPar('laz','per','Tubo de la bomba','Por él pasa toda el agua que después llueve. El tubo está quieto: lo que avanza es el agua de dentro, que empujan los rodillos. Cuando un rodillo lo suelta, recupera su forma y aspira más agua del vaso.',{sol:true,z:zHilo(Q,.0046,BOM.lazo),n:.4})}}
/* ----- la lluvia: el cabezal ----- */
{const g=CAB_.G,B=[CAB_.B];
 ayApa('cab','Cabezal de goteo',B,'Hace de nube: deja caer el agua de la bomba gota a gota, a ritmo constante y por igual en toda la boca del pluviómetro. Así, cada episodio tiene una sola intensidad, la de un punto de la curva.');
 ayPar('agu','cab','Agujas','De cada una cuelga una gota, que cae cuando pesa demasiado. Todas son casi iguales: si el episodio es más intenso, no caen gotas más grandes, sino más seguidas.',{p:B,z:zCil('y',LU.YF-.001,LU.YC+.0004,.0575,0,0,g),n:1})}
/* ----- el pluviómetro ----- */
{const P=PLU,g=P.P.g,z=(...b)=>ayZ(...b,g),T=[P.B,P.P,P.N,P.S,P.S0,P.S1,P.A,P.E,P.K];
 ayApa('plu','Pluviómetro de balancín',T,'Mide <i>P</i>, la lluvia que ha caído en el episodio. Con <i>P</i> y la duración se calcula la intensidad, que es lo que dan las curvas. Es como los de las estaciones meteorológicas. Con el botón naranja se ve por dentro.');
 ayPar('boc','plu','Boca','Recoge la lluvia que cae en 200 cm². Por eso 4 mL de agua son 0,2 mm de lluvia: es la altura que tendría esa agua repartida por toda la boca.',{p:[P.A]});
 ayPar('bal','plu','Balancín','Es el que cuenta la lluvia. El agua cae en una de sus dos cazoletas; con 4 mL, que son 0,2 mm de lluvia, vuelca, se vacía y empieza a llenarse la otra. Por eso <i>P</i> sube de 0,2 en 0,2 mm, y ese es su error.',{p:[P.K],n:1});
 ayPar('itm','plu','Interruptor magnético','Avisa al simulador de cada vuelco. Cuando le pasa por delante el imán del balancín, dos láminas que lleva dentro se tocan un instante y dejan pasar la corriente. Con cada aviso, la pantalla suma 0,2 mm.',{p:[P.N],z:z(-18,18,97,139,-37,-20),n:1});
 ayPar('top','plu','Topes','Fijan cuánta agua hace falta para que el balancín vuelque. Están ajustados a 4 mL: si se movieran, cada vuelco ya no serían 0,2 mm, y todas las <i>P</i> saldrían mal hacia el mismo lado.',{p:[P.N],z:[z(-39,-29,39,88,-6,6),z(29,39,39,88,-6,6)],n:1});
 ayPar('niv','plu','Nivel de burbuja','Sirve para comprobar que el pluviómetro está horizontal. Inclinado, una cazoleta volcaría antes que la otra, y ya no todos los vuelcos serían de 0,2 mm.',{p:[P.P],z:z(35,56,19.6,27,33.5,54.5),n:2})}
/* ----- el agua y el cable ----- */
ayApa('agu_','El agua que hace de lluvia',[VAS.g,VAS.gan,HTU.B],'Es siempre la misma: la bomba la sube del vaso al cabezal, cae en el pluviómetro, que la mide, y vuelve al vaso. Las burbujas de los tubos dejan ver lo deprisa que va.');
ayApa('cpl','Cable del pluviómetro',[HPL.B],'Lleva al simulador un aviso por cada vuelco del balancín, es decir, por cada 0,2 mm de lluvia. Así se forma la <i>P</i> de la pantalla.');
ayuda({AP:AYA,L:AYL});
