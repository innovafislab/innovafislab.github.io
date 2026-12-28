/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const I=ayS('I'),Ip=ayS('I')+'′',al=ayS('α'),T=ayS('T'),F=ayS('F'),B=ayS('B'),m=ayS('m'),n=ayS('n'),d=ayS('d'),AP={},L={},p2=()=>S.part===1?1:0;
/* ----- bobinas ----- */
ayAp(AP,L,'hel',{n:'Bobinas de Helmholtz',p:[HEL.g],i:p2,d:['Crean en su centro el campo '+B+' que tiende a girar la espira. Es casi uniforme, va a lo largo de su eje y es proporcional a la corriente '+Ip+'. En esta parte no se cambia.','Crean en su centro el campo '+B+' que tiende a girar la espira. Es proporcional a la corriente '+Ip+', y en esta parte es lo que se va cambiando, para ver cómo responde el par.']});
L.pu=Object.assign(ayCa(HZ,'B3'),{a:'hel',t:'Cable entre las dos bobinas',d:'Las une en serie, para que la misma corriente '+Ip+' las recorra en el mismo sentido. Así sus campos se suman en el centro.'});
/* ----- espiras ----- */
AP.esp={n:'Espiras'};
{const b='Por ella pasa la corriente '+I+', y por eso se comporta como un imán, de momento magnético '+m+'. El campo ejerce sobre ella un par '+T+', que es lo que se mide. ';
L.esc={a:'esp',p:()=>ESQ[S.e].g,t:'Espira colgada',v:()=>n+' = '+ESP[S.e].n+',&nbsp; '+d+' = '+String(ESP[S.e].d*100).replace('.',',')+' cm',i:()=>S.part,d:[b+'En esta parte se cambia el ángulo que forma con el campo.',b+'En esta parte no se toca: se cambia el campo.',b+'En esta parte se comparan tres, con distinto número de vueltas.',b+'En esta parte se comparan tres de distinto diámetro.']}}
L.ese={a:'esp',p:()=>ESQ.filter((o,i)=>i!==S.e).map(o=>o.g),t:'Las otras espiras',d:'Son las que se comparan en las partes 3 y 4: en la 3, las de 1, 2 y 3 vueltas, con el mismo diámetro; en la 4, las de 6 cm, 8,5 cm y 12 cm, de una sola vuelta. Al tocar una, se cuelga del dinamómetro.'};
/* ----- dinamómetro ----- */
AP.bal={n:'Dinamómetro de torsión',p:[BAL.g],d:'Mide el par '+T+' que el campo ejerce sobre la espira. Se retuerce el hilo del que cuelga hasta que la espira vuelve a su sitio: entonces el par del hilo es igual al del campo y de sentido contrario. De la fuerza '+F+' que marca y de su brazo, '+ayS('R')+' = 12 cm, se calcula '+T+' = '+ayS('F R')+'.'};
L.tam={a:'bal',p:['tam'],t:'Mando y escala',d:'Al girarlo, el hilo se retuerce y tira de la espira en contra del campo. Se gira hasta que la barra queda centrada en la señal, y entonces se lee '+F+' en la escala del canto, en milinewtons.'};
L.cer={a:'bal',p:['cer'],t:'Aro del cero',d:'Se ajusta antes de medir, sin campo y con el dinamómetro en cero, hasta que la barra quede centrada en la señal. Hay que repetirlo cada vez que se toca la espira, porque se queda en otra posición.'};
L.bar={a:'bal',p:[BAL.B,BAL.B2],z:zCaja(-.1360,.1360,TB.yb-.0170,TB.yb+.0110,-.0190,.0190,BAL.g),t:'Barra y señal',d:'La barra gira con la espira. Cuando queda centrada entre las dos puntas negras de la señal, la espira está en su sitio y el dinamómetro compensa justo el par del campo. Se ve ampliada en el recuadro «Señal».'};
L.por={a:'bal',p:['por',BAL.B2],z:zCil('y',TB.yh-.0010,TB.ym+.0090,.0160,0,0,BAL.g),t:'Portaespiras',v:()=>al+' = '+S.a+'°',d:'De él cuelga la espira. Sus marcas, de 15° en 15°, dan el ángulo '+al+' entre la perpendicular a la espira y el campo. En la parte 1 se va cambiando; en las demás se deja en 90°.'};
L.dst={a:'bal',p:[BAL.B],z:zCaja(TB.px+.0240-.0480,TB.px+.0240+.0480,TB.y3-.0300,TB.y3+.0560,TB.z3-.0300,TB.z3+.0300,BAL.g),t:'Distribuidor',d:'Pasa la corriente de los cables gruesos a los dos hilos finos. Va sujeto a la varilla, y no a la espira, para que los cables no tiren de ella.'};
L.hil=Object.assign(ayCa(HF,'H1','H2'),{a:'bal',t:'Hilos finos',d:'Llevan la corriente '+I+' a la espira. Son muy finos y van flojos para no frenar su giro: si tiraran de ella, el dinamómetro no mediría solo el par del campo.'});
/* ----- fuentes ----- */
ayF12(AP,L,SRB,{ap:{n:'Fuente de las bobinas',d:'Da la corriente '+Ip+' que recorre las bobinas y crea el campo. Se apaga para ajustar el cero del dinamómetro, y se enciende para medir.'},
 A:{t:'Corriente de las bobinas',d:'Con él se elige '+Ip+'. En la parte 2 se va subiendo de 0,25 A en 0,25 A; en las demás se deja fija. No debe pasar de 2 A, para que las bobinas no se calienten demasiado.'},
 V:{t:'Mando de la tensión',d:'En la práctica no se toca. Está lo bastante alto para que la corriente la fije el otro mando.'},
 sw:{p:['srb','sbi'],t:'Interruptor',v:()=>S.on?'con campo':'sin campo',d:'Quita y pone el campo de las bobinas. El cero del dinamómetro se ajusta sin campo; así, al ponerlo, todo lo que se desvía la barra se debe a él.'}},{V:'bV',A:'bA'});
ayGW(AP,L,SRE,{ap:{n:'Fuente de la espira',d:'Da la corriente '+I+' que recorre la espira. Es una fuente aparte de la de las bobinas, para poder cambiar una corriente sin tocar la otra. '+I+' se elige al principio y no se cambia en toda la práctica.'},
 A:{p:['sre','seA','seAf'],t:'Corriente, gruesa y fina',d:'Con estos dos mandos se elige '+I+', por ejemplo 4 A. Cuanto mayor es, mayor es el par y mejor se mide.'},
 V:{p:['sre','seV','seVf'],t:'Tensión, gruesa y fina',d:'En la práctica no se tocan. Están lo bastante altos para que la corriente la fijen los otros dos mandos.'},
 ag:{t:'Agujas de la fuente',d:'Solo orientan. La corriente que se anota es la del amperímetro azul, que da centésimas de amperio.'}});
/* ----- amperímetros ----- */
ayPol(AP,L,MIB,{n:'Amperímetro de las bobinas',i:p2,d:['Mide '+Ip+', la corriente de las bobinas. De ella depende el campo '+B+', así que en esta parte tiene que marcar siempre lo mismo.','Mide '+Ip+', la corriente de las bobinas. En esta parte se anota en cada medida, porque el campo '+B+' es proporcional a ella.']},
 {sel:{d:'Va en A⎓, corriente continua, en el alcance de 10 A. El de 200 mA se queda corto, porque '+Ip+' llega a 2 A.'}});
ayPol(AP,L,MIE,{n:'Amperímetro de la espira',d:'Mide '+I+', la corriente de la espira. Conviene vigilar que no cambie durante la práctica: el par '+T+' es proporcional a ella, y si varía las medidas dejan de ser comparables.'},
 {sel:{d:'Va en A⎓, corriente continua, en el alcance de 10 A. El de 200 mA se queda corto, porque '+I+' es de varios amperios.'}});
/* ----- cables ----- */
AP.cab={n:'Cables'};
L.c1=Object.assign(ayCa(HZ,'B1','B2','B4'),{a:'cab',t:'Circuito de las bobinas',d:'Por aquí pasa '+Ip+': de la fuente al amperímetro naranja, a las dos bobinas, que están en serie, y de vuelta.'});
L.c2=Object.assign(ayCa(HZ,'E1','E2','E3'),{a:'cab',t:'Circuito de la espira',d:'Por aquí pasa '+I+': de su fuente al distribuidor, a la espira, y de vuelta por el amperímetro azul. No tiene ninguna unión con el circuito de las bobinas: solo los relaciona el campo.'});
ayPon({AP,L,ini:ayIni('Con este montaje se mide el par que hace un campo magnético sobre una espira con corriente. Las dos bobinas grandes crean el campo, que tiende a girar la espira colgada en el centro; el dinamómetro del que cuelga mide ese par.')})}
