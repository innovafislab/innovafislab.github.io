/* ================= la ayuda: para qué sirve cada cosa en esta práctica ================= */
// Primero, su papel: qué se mide o qué se decide con ella, y en qué parte. Después, qué cambia cada mando. Cómo está hecha, al final y solo si ayuda. Lo que se entiende al verlo (el trípode, la pinza, los cables, la placa de datos) no lleva texto propio: sale el del aparato al que pertenece
// Sitios, en milímetros, en los ejes de cada pieza: los de met_bano.js
/* ----- los dos termómetros, juntos en su tapón ----- */
{const c=(a,b)=>ayZ(-6,6,a,b,-6,6),Y=t=>TVI.y(t)*1000,p=[TVI.B];AYA.ter={n:'Termómetro de vidrio'}; // pasa por delante del agua en que está metido. Escala: donde se lee en esta práctica; en el resto sale el papel del termómetro
 ayPar('ter_','','Termómetro de vidrio','Es el que se pone a prueba: marca <i>T</i><sub>v</sub>. En la parte 1 se mira si su resultado es compatible con el del digital. En la parte 2, cuánto se desvía a cada temperatura, para poder corregirlo.',{p,n:1});
 ayPar('ter_esc','ter','Escala','Aquí se lee <i>T</i><sub>v</sub>. El error de escala es media división, 0,5 °C. Lee con el ojo a la altura de la columna: desde arriba o desde abajo se lee otro valor.',{p,z:c(Y(17),Y(64)),n:1});
 ayPar('ter_dep','ter','Depósito','Está junto a la punta de la sonda digital, para que los dos termómetros midan lo mismo. Al calentarse, el líquido rojo se dilata y sube por el tubo.',{p,z:c(-1,15),n:1})}
ayApa('son','Sonda del termómetro digital',[SOB,()=>CAB[TALL?'T':'S']],'Es la parte del termómetro digital que está en el agua, con la punta junto al depósito del de vidrio, para que los dos midan lo mismo. Dentro lleva un hilo de platino, que es el sensor.');
ayApa('tap','Tapón con dos agujeros',[TAB],'Mantiene las puntas de los dos termómetros juntas y a la misma altura. Si estuvieran separadas, una parte de la diferencia entre ellos podría ser del agua, y no de los aparatos.');
/* ----- el termómetro digital ----- */
{const T=MX(0,.0107,0,TMI-Math.PI/2),z=(...b)=>ayZ(...b,DTE,T);
 ayApa('dig','Termómetro digital',[DTE,DTL,...Object.values(DTK).map(q=>q.B)],'Da <i>T</i>, la referencia: aprecia mucho más que el de vidrio y está recién calibrado. Si el de vidrio se aparta de él siempre hacia el mismo lado, ese es su error sistemático.');
 ayPar('pan','dig','Pantalla','Aquí se lee <i>T</i>. El error de escala es una unidad de la última cifra, 0,01 °C. El valor fluctúa con la temperatura del agua: de ahí sale el error aleatorio.',{p:[DTE,DTL],z:z(-28.5,28.5,92,124,.2,4)});
 const V={enc:()=>S.dg?'encendido':'apagado',mm:()=>S.dg?['','máxima','mínima'][S.dm]:'',ret:()=>S.dr!==''?'retenido':'',cer:()=>S.dz!==''?'cero':''};
 for(const [k,c,u=1] of[['enc','on'],['mm','mm',0],['ret','ret'],['cer','cer',0],['cal','cal',0],['luz','luz']])ayTx('d'+k,'dig',AYG('h.'+c,u),Object.assign({p:'d'+k},V[k]?{v:V[k]}:{}));
 AYL.dret.d={es:'Deja quieta la lectura, para leer los dos termómetros en el mismo instante. Se suelta al pulsar otra vez.',en:'Holds the reading, so that the two thermometers can be read at the same instant. Pressing it again releases it.'};
 ayTx('din','dig',AYD('Entrada de la sonda','Probe input','Aquí se enchufa el cable de la sonda, la parte del termómetro que está en el agua.','The cable of the probe, the part of the thermometer that is in the water, is plugged in here.'),{z:z(6,22,142,171,-22,-6)})}
/* ----- la cuba ----- */
{const x=BCX*1000,z=BCZ*1000,a=BHX*1000,b=BHZ*1000,t=BT*1000;
 ayPar('cub','','Cuba con agua','Los dos termómetros tienen que medir la misma temperatura: por eso están en la misma agua. Son unos cinco litros, que cambian de temperatura despacio y dan tiempo a leer los dos.',{sol:true,n:-3,z:ayZ(x-a-t,x+a+t,0,150,z-b-t,z+b+t)});
 ayPar('agu','','Agua en movimiento','El agua da vueltas para estar igual de caliente en todas partes. Los puntos se vuelven naranjas al pasar junto a los calentadores encendidos, y ese calor se reparte por toda la cuba.',{sol:true,z:ayZ(x-a,x+a,BY0*1000,YB*1000,z-b,z+b),si:()=>AUGON,n:-2})}
/* ----- el termostato ----- */
{const pil=i=>ayZ(PIL[i][0]*1000-6.8,PIL[i][0]*1000+6.8,PIL[i][1]*1000-15,PIL[i][1]*1000+9,-125.5,-118);
 ayApa('tmo','Termostato de inmersión',[TMO,TKB,TLB,TIB],'Pone el agua a la temperatura de cada punto del contraste y la mantiene mientras lees. En la parte 1 la tiene a unos 25 °C. En la parte 2 se sube de 5 en 5 °C, hasta 60 °C.',{z:[ayZ(-133,21,21,340,-257.6,-100),ayZ(-64.5,-23.5,120.5,178,-309.5,-237)]});
 ayPar('man','tmo','Mando de la temperatura','Lleva el agua de un punto del contraste al siguiente. Lo que marca no se anota: el agua puede quedar más de medio grado por encima o por debajo.',{p:'tkn',v:()=>String(S.P).replace('.',',')+' °C'});
 ayPar('pn','tmo','Piloto de calentamiento','Dice cuándo leer. Si está fijo, el agua aún se está calentando. Si parpadea, ya ha llegado: espera medio minuto a que los termómetros la alcancen, y lee.',{p:[TMO,LEDS[0]],z:pil(0),v:()=>!S.on||D.u<=.03?'apagado':D.u>.97?'fijo':'parpadea'});
 ayPar('pr','tmo','Piloto de aviso','Si se enciende, el agua ha pasado de la temperatura máxima y los calentadores se han apagado. El selector de debajo tiene que estar en 65 °C.',{p:[TMO,LEDS[1]],z:pil(1),v:()=>S.on&&D.av?'encendido':'apagado'});
 ayPar('lim','tmo','Temperatura máxima','En la práctica se deja en 65 °C. Es un seguro: por encima, el agua deja de calentarse. Con 35 o 50 °C no se llegaría a los últimos puntos del contraste.',{p:'tkl',v:()=>LTE[S.lim]+' °C'});
 ayPar('int','tmo','Interruptor','En la práctica se deja encendido. Apagado, el agua ni se calienta ni se remueve: no está igual de caliente en todas partes, y la comparación no vale.',{p:'tki',v:aySN(()=>S.on)});
 const c=(x,z,r)=>zCil('y',.040,.1805,r,x/1000,z/1000);
 ayPar('cal','tmo','Calentadores','Dan el calor para pasar de un punto del contraste al siguiente. Con sus 1000 W, estos cinco litros tardan unos dos minutos en subir 5 °C.',{p:[TMO],z:[c(-59,-188,.0037),c(-57,-203,.0037),c(-30,-186,.0037)]});
 ayPar('bom','tmo','Bomba','Remueve el agua para que esté igual de caliente en todas partes. Si no lo estuviera, esa diferencia parecería un error del termómetro de vidrio.',{p:[TMO],z:[c(-44,-194,.0088),zCil('y',.023,.0438,.0268,-.044,-.194),ayZ(-22,20.2,29.4,62.8,-194,-176.8)]});
 ayPar('ser','tmo','Serpentín','En esta práctica no se usa. Por él se hace pasar agua fría cuando la cuba tiene que estar por debajo de la temperatura de la sala.',{p:[TMO],z:[zCil('y',.0505,.0912,.0436,-.044,-.194),ayZ(-106,-80,49.5,166,-210,-178),ayZ(-133,-97.4,165.2,185,-211,-177)]})}
ayuda({R:{'Termómetro de vidrio':'ter_esc'},AP:AYA,L:AYL});
// al encenderla, el recuadro busca sitio sin contar la cuba, que es transparente, y se pondría encima: se señala un instante, para que la deje libre desde el principio
{const f=AYU.bt.onclick;AYU.bt.onclick=()=>{f();if(AYU.on&&!PM()){AYU.va('cub');AYU.va('ini')}}}
