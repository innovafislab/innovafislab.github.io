/* ================= la ayuda: para qué sirve cada cosa en esta práctica ================= */
// Primero, su papel: qué se mide o qué se decide con ella, y en qué parte. Después, qué cambia cada mando. Cómo está hecha, al final y solo si ayuda. Lo que se entiende al verlo (el trípode, la pinza, los cables, la placa de datos) no lleva texto propio: sale el del aparato al que pertenece
// Sitios, en milímetros, en los ejes de cada pieza: los de met_bano.js
/* ----- los dos termómetros, juntos en su tapón ----- */
{const c=(a,b)=>ayZ(-6,6,a,b,-6,6),Y=t=>TVI.y(t)*1000,p=[TVI.B];AYA.ter={n:'Termómetro de vidrio'}; // pasa por delante del agua en que está metido. Escala: donde se lee en esta práctica; en el resto sale el papel del termómetro
 ayPar('ter_','','Termómetro de vidrio','Es el que se pone a prueba: marca <i>T</i><sub>v</sub>. En la parte 1 se mira si su resultado es compatible con el del digital. En la parte 2, cuánto se desvía a cada temperatura, para poder corregirlo.',{p,n:1});
 ayPar('ter_esc','ter','Escala','Aquí se lee <i>T</i><sub>v</sub>, la temperatura que se pone a prueba. Hay una raya por grado: el error de escala es media división, 0,5 °C. Lee con el ojo a la altura de la columna: desde arriba o desde abajo se lee otro valor.',{p,z:c(Y(17),Y(64)),n:1});
 ayPar('ter_dep','ter','Depósito','Es la parte que toma la temperatura. Está junto a la punta de la sonda digital, para que los dos termómetros midan la misma agua. El líquido rojo que guarda se dilata al calentarse y sube por el tubo.',{p,z:c(-1,15),n:1})}
ayApa('son','Sonda del termómetro digital',[SOB,()=>CAB[TALL?'T':'S']],'Es la parte del termómetro digital que está en el agua. Su punta queda junto al depósito del de vidrio, a la misma altura, para que los dos midan lo mismo. Dentro lleva un hilo de platino, cuya resistencia cambia con la temperatura.');
ayApa('tap','Tapón con dos agujeros',[TAB],'Mantiene las puntas de los dos termómetros juntas y a la misma altura. Si estuvieran separadas, una parte de la diferencia entre ellos podría ser del agua, y no de los aparatos.');
/* ----- el termómetro digital ----- */
{const T=MX(0,.0107,0,TMI-Math.PI/2),z=(...b)=>ayZ(...b,DTE,T);
 ayApa('dig','Termómetro digital',[DTE,DTL,...Object.values(DTK).map(q=>q.B)],'Da <i>T</i>, la temperatura con la que se compara el termómetro de vidrio. Sirve de referencia porque aprecia mucho más y está recién calibrado: si el de vidrio se aparta de él siempre hacia el mismo lado, ese es su error sistemático.');
 ayPar('pan','dig','Pantalla','Aquí se lee <i>T</i>. El error de escala es una unidad de la última cifra: 0,01 °C. Pero las últimas cifras bailan, porque el agua que pasa junto a la sonda no está siempre igual de caliente. De ahí sale el error aleatorio.',{p:[DTE,DTL],z:z(-28.5,28.5,92,124,.2,4)});
 const t=(q,n,d,v)=>ayPar('d'+q,'dig',n,d,{p:'d'+q,v});
 t('enc','Encendido','En la práctica se deja encendido. Al apagarlo se borran la máxima y la mínima.',aySN(()=>S.dg));
 t('mm','Máxima y mínima','Enseña la temperatura más alta y la más baja desde que se encendió. En la parte 1 dice entre qué valores ha variado el agua mientras tomabas las cinco lecturas.',()=>['','máxima','mínima'][S.dm]);
 t('ret','Retener','Deja fijo el número para anotarlo. Lee a la vez el termómetro de vidrio: las dos lecturas tienen que ser del mismo instante. Con otra pulsación vuelve a medir.',aySN(()=>S.dr!==''));
 t('cer','Cero','En la práctica no se usa. Toma como cero la temperatura de ese momento y enseña solo lo que cambia desde entonces: el número que se ve ya no es <i>T</i>.',aySN(()=>S.dz!==''));
 t('cal','Calibrar','En la práctica no se usa. El aparato ya se ha calibrado con una temperatura conocida, y por eso sirve de referencia.')}
/* ----- la cuba ----- */
{const x=BCX*1000,z=BCZ*1000,a=BHX*1000,b=BHZ*1000,t=BT*1000;
 ayPar('cub','','Cuba con agua','Los dos termómetros tienen que medir la misma temperatura: por eso están en la misma agua. Son unos cinco litros, que cambian de temperatura despacio, y eso da tiempo a leer los dos antes de que varíe.',{sol:true,n:-3,z:ayZ(x-a-t,x+a+t,0,150,z-b-t,z+b+t)});
 ayPar('agu','','Agua en movimiento','El agua no para de dar vueltas para estar igual de caliente en todas partes. Los puntos se vuelven naranjas al pasar junto a los calentadores encendidos, y ese calor se reparte enseguida por toda la cuba.',{sol:true,z:ayZ(x-a,x+a,BY0*1000,YB*1000,z-b,z+b),si:()=>AUGON,n:-2})}
/* ----- el termostato ----- */
{const pil=i=>ayZ(PIL[i][0]*1000-6.8,PIL[i][0]*1000+6.8,PIL[i][1]*1000-15,PIL[i][1]*1000+9,-125.5,-118);
 ayApa('tmo','Termostato de inmersión',[TMO,TKB,TLB,TIB],'Pone el agua a la temperatura de cada punto del contraste y la mantiene mientras lees. En la parte 1 la tiene a unos 25 °C. En la parte 2 se sube de 5 en 5 °C, hasta 60 °C.',{z:[ayZ(-133,21,21,340,-257.6,-100),ayZ(-64.5,-23.5,120.5,178,-309.5,-237)]});
 ayPar('man','tmo','Mando de la temperatura','Con él llevas el agua de un punto del contraste al siguiente. Lo que marca no se anota, solo orienta: el agua puede quedar más de medio grado por encima o por debajo. La temperatura se lee en los termómetros.',{p:'tkn',v:()=>String(S.P).replace('.',',')+' °C'});
 ayPar('pn','tmo','Piloto de calentamiento','Dice cuándo se puede leer. Si está fijo, el agua aún se está calentando. Si parpadea, ya ha llegado: espera medio minuto, para que los dos termómetros la alcancen, y lee.',{p:[TMO,LEDS[0]],z:pil(0),v:()=>!S.on||D.u<=.03?'apagado':D.u>.97?'fijo':'parpadea'});
 ayPar('pr','tmo','Piloto de aviso','Si se enciende, el agua ha pasado de la temperatura máxima y los calentadores se han apagado. Mira el selector de debajo: para toda la práctica tiene que estar en 65 °C.',{p:[TMO,LEDS[1]],z:pil(1),v:()=>S.on&&D.av?'encendido':'apagado'});
 ayPar('lim','tmo','Temperatura máxima','En la práctica se deja en 65 °C. Es un seguro: por encima de esa temperatura, el agua deja de calentarse. Con 35 o 50 °C no se llegaría a los últimos puntos del contraste.',{p:'tkl',v:()=>LTE[S.lim]+' °C'});
 ayPar('int','tmo','Interruptor','En la práctica se deja encendido. Apagado, el agua ni se calienta ni se remueve: deja de estar igual de caliente en todas partes, y la comparación ya no vale.',{p:'tki',v:aySN(()=>S.on)});
 const c=(x,z,r)=>zCil('y',.040,.1805,r,x/1000,z/1000);
 ayPar('cal','tmo','Calentadores','Dan el calor para pasar de un punto del contraste al siguiente. Con sus 1000 W, estos cinco litros tardan unos dos minutos en subir 5 °C.',{p:[TMO],z:[c(-59,-188,.0037),c(-57,-203,.0037),c(-30,-186,.0037)]});
 ayPar('sen','tmo','Sensores del termostato','Con ellos sabe el aparato si el agua ha llegado a la temperatura del mando, y enciende o apaga los calentadores. Son menos exactos que el termómetro digital: por eso el mando solo orienta.',{p:[TMO],z:[c(-27,-200,.0027),c(-39,-178,.0027)]});
 ayPar('bom','tmo','Bomba','Remueve el agua para que esté igual de caliente en todas partes. Si no lo estuviera, esa diferencia parecería un error del termómetro de vidrio.',{p:[TMO],z:[c(-44,-194,.0088),zCil('y',.023,.0438,.0268,-.044,-.194),ayZ(-22,20.2,29.4,62.8,-194,-176.8)]});
 ayPar('ser','tmo','Serpentín','En esta práctica no se usa. Por él se hace pasar agua fría cuando la cuba tiene que estar por debajo de la temperatura de la sala.',{p:[TMO],z:[zCil('y',.0505,.0912,.0436,-.044,-.194),ayZ(-106,-80,49.5,166,-210,-178),ayZ(-133,-97.4,165.2,185,-211,-177)]})}
ayuda({AP:AYA,L:AYL});
// al encenderla, el recuadro busca sitio sin contar la cuba, que es transparente, y se pondría encima: se señala un instante, para que la deje libre desde el principio
{const f=AYU.bt.onclick;AYU.bt.onclick=()=>{f();if(AYU.on&&!PM()){AYU.va('cub');AYU.va('ini')}}}
