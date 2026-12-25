/* ================= la ayuda: qué es cada cosa, qué hace y qué pasa dentro ================= */
// Sitios, en milímetros, en los ejes de cada pieza: los de met_bano.js
/* ----- la cuba ----- */
{const x=BCX*1000,z=BCZ*1000,a=BHX*1000,b=BHZ*1000,t=BT*1000;
 AYA.ban={n:'Baño termostático'};
 ayPar('cub','ban','Cuba con agua','Es de plástico transparente y tiene unos cinco litros de agua. Tanta agua cambia de temperatura despacio, y eso da tiempo a leer los dos termómetros antes de que varíe.',{sol:true,n:-3,z:ayZ(x-a-t,x+a+t,0,150,z-b-t,z+b+t)});
 ayPar('agu','ban','Agua en movimiento','Los puntos claros siguen el agua que mueve la bomba. Al pasar junto a los calentadores encendidos se vuelven naranjas, y el calor que se llevan se reparte enseguida por toda la cuba.',{sol:true,z:ayZ(x-a,x+a,BY0*1000,YB*1000,z-b,z+b),si:()=>AUGON,n:-2});
 ayPar('lit','ban','Marcas de los litros','El agua tiene que cubrir los calentadores. Encendidos en seco, sin agua que se lleve el calor, se quemarían en unos segundos.',{sol:true,z:ayZ(38,42,25,135,-168,-148)})}
/* ----- el termostato ----- */
{const pil=i=>ayZ(PIL[i][0]*1000-6.8,PIL[i][0]*1000+6.8,PIL[i][1]*1000-15,PIL[i][1]*1000+9,-125.5,-118);
 ayApa('tmo','Termostato de inmersión',[TMO,TKB,TLB,TIB],'Calienta el agua y la remueve hasta dejarla a la temperatura elegida, y después la mantiene. La mide con su propio sensor y enciende o apaga los calentadores, como hace el termostato de un horno.',{z:[ayZ(-133,21,21,340,-257.6,-100),ayZ(-64.5,-23.5,120.5,178,-309.5,-237)]});
 ayPar('man','tmo','Mando de la temperatura','Elige la temperatura del agua, de 20 a 60 °C. Solo orienta: el agua se puede quedar más de medio grado por encima o por debajo. La temperatura de verdad es la que se lee en los termómetros.',{p:'tkn',v:()=>String(S.P).replace('.',',')+' °C'});
 ayPar('pn','tmo','Piloto de calentamiento','Luce mientras los calentadores están encendidos. Si está fijo, el agua aún no ha llegado a la temperatura del mando; si parpadea, ya ha llegado y solo se repone el calor que se escapa hacia la sala.',{p:[TMO,LEDS[0]],z:pil(0),v:()=>!S.on||D.u<=.03?'apagado':D.u>.97?'fijo':'parpadea'});
 ayPar('pr','tmo','Piloto de aviso','Se enciende en rojo cuando el agua pasa de la temperatura máxima que fija el selector de debajo. Entonces los calentadores se apagan, aunque el mando pida más.',{p:[TMO,LEDS[1]],z:pil(1),v:()=>S.on&&D.av?'encendido':'apagado'});
 ayPar('lim','tmo','Temperatura máxima','Es un seguro con tres posiciones: 35, 50 y 65 °C. Por encima de la elegida, el aparato deja de calentar. Evita que el agua se caliente de más si alguien mueve el mando sin querer o si se estropea.',{p:'tkl',v:()=>LTE[S.lim]+' °C'});
 ayPar('int','tmo','Interruptor','Enciende y apaga a la vez los calentadores y la bomba. Apagado, el agua se enfría sola hasta la temperatura de la sala, pero muy despacio: cinco litros guardan mucho calor.',{p:'tki',v:aySN(()=>S.on)});
 const c=(x,z,r)=>zCil('y',.040,.1805,r,x/1000,z/1000);
 ayPar('cal','tmo','Calentadores','Dentro de estos tubos de acero hay un hilo que se calienta al pasar la corriente, como en un hervidor. Un polvo aislante lo separa del acero: deja pasar el calor, pero no la corriente. Con 1000 W, el agua sube un grado cada 20 s.',{p:[TMO],z:[c(-59,-188,.0037),c(-57,-203,.0037),c(-30,-186,.0037)]});
 ayPar('sen','tmo','Sensores del termostato','Son los dos tubos más finos. Uno dice al aparato a qué temperatura está el agua, para que encienda o apague los calentadores. El otro vigila que no pase de la temperatura máxima.',{p:[TMO],z:[c(-27,-200,.0027),c(-39,-178,.0027)]});
 ayPar('bom','tmo','Bomba','Una hélice aspira el agua por debajo y la lanza por el tubo curvo. Sin ella, el agua caliente, que pesa menos, se quedaría arriba, y la temperatura cambiaría con la altura a la que se midiera.',{p:[TMO],z:[c(-44,-194,.0088),zCil('y',.023,.0438,.0268,-.044,-.194),ayZ(-22,20.2,29.4,62.8,-194,-176.8)]});
 ayPar('ser','tmo','Serpentín','Un tubo de acero en espiral por el que se puede pasar agua fría del grifo. El aparato solo sabe calentar: para trabajar por debajo de la temperatura de la sala hay que enfriar con él. En esta práctica no se usa.',{p:[TMO],z:[zCil('y',.0505,.0912,.0436,-.044,-.194),ayZ(-106,-80,49.5,166,-210,-178)]});
 ayPar('boq','tmo','Boquillas del serpentín','Aquí se enchufan las gomas del agua fría, una de entrada y otra de salida. En esta práctica quedan libres.',{p:[TMO],z:ayZ(-133,-97.4,165.2,185,-211,-177)});
 ayPar('mor','tmo','Mordaza','Abraza la pared de la cuba y se aprieta por detrás con un tornillo. El termostato cuelga de ella, sin apoyarse en el fondo.',{p:[TMO],z:ayZ(-64.5,-23.5,120.5,176,-309.5,-238)});
 ayPar('pla','tmo','Placa de datos','Con los calentadores encendidos gasta 1000 W a 230 V: por el cable pasan algo más de 4 A, como en una tostadora.',{p:[TMO],z:ayZ(-51,1,230.5,261.5,-257.5,-255.8)});
 ayPar('red','tmo','Cable de red','Trae los 230 V del enchufe y lleva un tercer hilo, el de tierra, unido al acero. Si un calentador se rompiera, la corriente se iría por ese hilo y el diferencial cortaría la luz antes de que nadie tocara el agua.',{p:[TMO],tr:[-.154,.0035,-.378]})}
/* ----- los dos termómetros, juntos en su tapón ----- */
ayTer('ter',TVI,{dep:'Toma la temperatura del agua: por eso tiene que estar bien sumergido.'});
ayApa('son','Sonda del termómetro digital',[SOB],'Dentro de la punta de acero hay un hilo de platino, la Pt100. Su resistencia es de 100 Ω a 0 °C y aumenta unos 0,39 Ω por grado. El aparato mide esa resistencia y la convierte en temperatura.');
ayPar('smg','son','Mango','Es de plástico, que conduce mal el calor: así la mano no cambia la temperatura de la punta.',{z:ayZ(-12,12,161,253,-12,12)});
ayPar('cab','son','Cable de la sonda','Lleva cuatro hilos muy finos. Por dos pasa una corriente pequeña y con los otros dos se mide la tensión: así, la resistencia del propio cable no se suma a la de la sonda.',{p:()=>CAB[TALL?'T':'S']});
ayApa('tap','Tapón con dos agujeros',[TAB],'Sujeta los dos termómetros a la misma altura y casi tocándose, para que midan la misma agua. Si estuvieran separados, una parte de la diferencia entre ellos podría ser del agua, y no de los aparatos.');
/* ----- el soporte ----- */
ayApa('sop','Soporte',[SOP],'Un trípode de hierro, una varilla y una pinza. Deja las puntas de los termómetros en medio del agua, sin tocar el fondo ni las paredes, que pueden estar a otra temperatura.');
ayPar('nue','sop','Nuez','Une la pinza con la varilla. Un tornillo fija la altura, y el otro, el largo del brazo.',{z:ayZ(104,175,156,188,-165,-60)});
ayPar('pin','sop','Pinza','Sus dos brazos, forrados de goma, abrazan el tapón. El pomo azul los aprieta.',{z:ayZ(-16,75,160,188,-56,6)});
/* ----- el termómetro digital ----- */
{const T=MX(0,.0107,0,TMI-Math.PI/2),z=(...b)=>ayZ(...b,DTE,T);
 ayApa('dig','Termómetro digital',[DTE,DTL,...Object.values(DTK).map(q=>q.B)],'Mide con la sonda y da la temperatura en cifras. Se ha calibrado hace poco con un patrón y por eso sirve de referencia para juzgar al de vidrio.');
 ayPar('pan','dig','Pantalla','Enseña centésimas de grado. Las últimas cifras bailan porque el agua que pasa junto a la sonda no está siempre igual de caliente: que un aparato dé muchas cifras no quiere decir que todas sean útiles.',{p:[DTE,DTL],z:z(-28.5,28.5,92,124,.2,4)});
 const t=(q,n,d,v)=>ayPar('d'+q,'dig',n,d,{p:'d'+q,v});
 t('enc','Encendido','Enciende y apaga el termómetro. Funciona con una pila de 9 V. Al apagarlo se borran la máxima y la mínima.',aySN(()=>S.dg));
 t('mm','Máxima y mínima','Con cada pulsación enseña la temperatura más alta desde que se encendió, la más baja y, otra vez, la de ahora. Sirve para saber cuánto ha variado el agua.',()=>['','máxima','mínima'][S.dm]);
 t('ret','Retener','Deja fija la lectura para anotarla con calma. El agua sigue cambiando, aunque el número no lo haga. Otra pulsación, y vuelve a medir.',aySN(()=>S.dr!==''));
 t('cer','Cero','Toma como cero la temperatura de ese momento y, desde entonces, enseña solo cuánto ha cambiado. Otra pulsación, y vuelve la temperatura.',aySN(()=>S.dz!==''));
 t('cal','Calibrar','Corrige el aparato con una temperatura que ya se conoce, como la del hielo al fundirse, que es de 0 °C. Este ya está calibrado: aquí no cambia nada.');
 t('luz','Luz','Ilumina la pantalla, para leerla con poca luz.',aySN(()=>S.dl));
 ayPar('con','dig','Conector de la sonda','La sonda se puede cambiar por otra. Pero se calibró junto con este aparato: con otra, aunque fuera igual, las lecturas se podrían desviar un poco.',{p:[DTE],z:z(4,24,142.5,172,-23,-5)});
 ayPar('pil','dig','Tapa de la pila','Dentro va una pila de 9 V. Da la corriente, muy pequeña, que pasa por el hilo de platino de la sonda.',{p:[DTE],z:z(-24,24,9,52,-29.5,-25.6)})}
ayuda({AP:AYA,L:AYL});
