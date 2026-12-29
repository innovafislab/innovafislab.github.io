/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const I=ayS('I'),H=ayS('H'),B=ayS('B'),N1=ayS('N',1),N2=ayS('N',2),AP={},L={},p=()=>S.part;
/* ----- núcleos ----- */
{const b='Las bobinas lo imanan, y al quitar la corriente conserva parte del campo. Por eso '+B+' depende de lo que le haya pasado antes, y las subidas y las bajadas dibujan una curva cerrada, el ciclo.';
ayAp(AP,L,'nu',{n:'Núcleo de hierro',p:[()=>[NUH[S.part].U.g,NUH[S.part].Y.g],PIE.g],i:p,d:['Es lo que se estudia: en esta parte, el macizo. '+b,'Es lo que se estudia: en esta parte, el laminado, hecho de chapas finas. '+b]})}
L.yug={a:'nu',p:()=>NUH[S.part].Y.g,t:'Yugo',d:'Cierra el núcleo por arriba, para que el campo dé la vuelta entera por el hierro. Entre él y la rama derecha queda un hueco de 2 mm, el entrehierro, donde se mete la sonda que mide '+B+'.'};
L.nue={a:'nu',p:()=>[NUH[1-S.part].U.g,NUH[1-S.part].Y.g],i:p,t:'El otro núcleo',d:['Es el laminado, de chapas finas. Se mide en la parte 2, para comparar la energía que pierde cada uno en un ciclo. Al tocarlo, pasa al montaje.','Es el macizo, el de la parte 1. Se comparan las energías que pierden los dos en un ciclo. Al tocarlo, vuelve al montaje.']};
/* ----- bobinas ----- */
AP.cob={n:'Bobinas',p:[COB.g],d:'Su corriente '+I+' crea la excitación magnética '+H+' que imana el núcleo. Son dos, de 600 espiras cada una y en serie. '+H+' se calcula a partir de '+I+', del número de espiras y de la longitud del núcleo.'};
L.p1=Object.assign(ayCa(HZ,'P1'),{a:'cob',t:'Cable entre las dos bobinas',d:'Las une en serie, de modo que las dos imanan el núcleo en el mismo sentido y sus efectos se suman: '+N1+I+' + '+N2+I+'. Conectado al revés, se anularían.'});
/* ----- sonda y teslámetro ----- */
AP.prb={n:'Sonda Hall',p:[PRB.g],d:'Mide el campo '+B+'. Va en el entrehierro porque dentro del hierro no se puede meter. Como ese hueco es muy estrecho, el campo que lo cruza es casi el mismo que hay dentro del núcleo.'};
AP.te={n:'Teslámetro',p:[TES.g],d:'Da el campo '+B+' que mide la sonda, en militeslas y con su signo. Se anota junto a la corriente '+I+' en cada punto del ciclo.'};
ayTeF(L,'te',TES);
/* ----- fuente ----- */
ayF12(AP,L,SRB,{ap:{n:'Fuente de alimentación',p:[SRB.g,...CPS.map(o=>o.g)],d:'Da la corriente '+I+' de las bobinas. En cada serie se cambia siempre en el mismo sentido: si se vuelve atrás, aunque sea un poco, el hierro sigue otro camino y el ciclo ya no vale.'},
 A:{t:'Mando de la corriente',d:'Con él se recorre el ciclo: '+I+' baja de 2 A a 0 y vuelve a subir hasta 2 A, de 0,2 A en 0,2 A. Al empezar cada subida se va más despacio, porque ahí es donde '+B+' cambia de signo.'},
 V:{t:'Mando de la tensión',d:'En la práctica no se toca. Está lo bastante alto para que la corriente la fije el otro mando.'}},{V:'bV',A:'bA'});
L.cps={a:'srb',p:['cps'],t:'Clavijas de la salida',v:()=>S.inv?'invertidas':'como al empezar',d:'Al cambiarlas de borne, la corriente va en sentido contrario y el núcleo se imana al revés. Se hace dos veces en cada ciclo, siempre con '+I+' = 0. Es lo que hace el botón «Invertir cables».'};
/* ----- amperímetro ----- */
ayPol(AP,L,MIB,{n:'Amperímetro',d:'Mide '+I+', la corriente que pasa por las dos bobinas. Con ella se calcula '+H+' en cada punto del ciclo. El signo dice en qué sentido va.'},
 {sel:{d:'Va en A⎓, corriente continua, en el alcance de 10 A. El de 200 mA se queda corto, porque '+I+' llega a 2 A.'}});
/* ----- cables ----- */
AP.cab={n:'Cables'};
L.c1=Object.assign(ayCa(HZ,'A1','A2','A3'),{a:'cab',t:'Circuito de las bobinas',d:'Por aquí pasa '+I+': de la fuente al amperímetro, a las dos bobinas, una detrás de otra, y de vuelta. Es un solo camino, así que las dos bobinas llevan la misma corriente.'});
ayPon({AP,L,ini:ayIni('Con este montaje se mide la energía que pierde el hierro al imanarlo en un sentido y en el contrario. La corriente de las bobinas imana el núcleo, y la sonda mide el campo que resulta. Al subir y bajar la corriente se recorre una curva cerrada, el ciclo de histéresis.')})}
// los mandos del panel (tfe_ayu.js y cua_ayu.js, AYU.pan): qué se está haciendo al moverlos, y para qué
AYU.pan([
["Corriente de la fuente","Corriente","Cambia la corriente de las bobinas, <i>I</i>, que crea la excitación, <i>H</i>. En cada serie se mueve siempre en el mismo sentido, porque el campo del hierro depende de lo que le ha pasado antes.","Current","It changes the current of the coils, <i>I</i>, which creates the magnetising field, <i>H</i>. In each series it is always moved in the same direction, because the field of the iron depends on what has happened to it before.",{ref:"srb_A"}],
["Invertir","Invertir los cables","Cambia entre sí los dos cables de la fuente, y la corriente va en sentido contrario. Se hace con <i>I</i> = 0, al terminar cada bajada, para imanar el núcleo al revés.","Swap the wires","It swaps the two wires of the source, and the current flows in the opposite direction. It is done with <i>I</i> = 0, at the end of each descent, to magnetise the core the other way round.",{ref:"cps"}],
[["Apagar", "Encender"],"Encender y apagar la fuente","Corta la corriente de las bobinas de golpe, o la vuelve a dar. En la práctica no hace falta, porque la corriente se baja a 0 con «Corriente», para poder medir en cada punto.","Switch the source on and off","It cuts off the current of the coils all at once, or supplies it again. It is not needed in the experiment, because the current is lowered to 0 with “Current”, so as to measure at each point.",{ref:"srb"}]]);
