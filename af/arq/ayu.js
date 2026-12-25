/* ================= la ayuda: qué es cada cosa ================= */
{const di=()=>DIN[D.d],dg=()=>di().g,esf=['De aluminio, el metal de las latas y de las ventanas. Es la más ligera de las cinco: por eso es en la que más se nota el agua.','De hierro. Ocupa lo mismo que la de aluminio y pesa casi tres veces más. El agua, en cambio, la empuja igual.','De latón, que es cobre mezclado con cinc, como el de las llaves. Pesa un poco más que la de hierro, con el mismo tamaño.','De cobre, el metal de los cables. Con ella el dinamómetro baja poco al sumergirla: el empuje es una parte pequeña de su peso.','De plomo, la más pesada. Es blando y se oscurece con el aire. Al sumergirla parece que casi no cambia nada, pero el agua la empuja lo mismo que a las otras.'];
ayuda({AP:{
 din:{n:'Dinamómetro',p:()=>[dg()],d:'Marca la fuerza que hace para sostener la esfera. En el aire es todo su peso. Dentro del agua es menos, porque el agua ayuda a sostenerla: lo que falta es el empuje.'},
 esf:{n:'Esferas'},
 vas:{n:'Vaso',sol:true,z:zCil('y',0,VH,.0464,0,0,SC),d:'De plástico, con agua. Mira el nivel al meter la esfera: sube, porque ella aparta agua para hacerse sitio. El empuje es el peso de esa agua apartada.'},
 sop:{n:'Soporte',p:[SOP,AR],d:'Una varilla de acero sobre un pie de hierro de tres patas. El pie es pesado y ancho para que no vuelque con la esfera colgando a un lado.'},
 cal:{n:'Calibre',p:[CAL],d:'Mide por fuera el diámetro de cada esfera, y con él se calcula su volumen. El diámetro va al cubo: un error pequeño al medirlo se multiplica por tres en el volumen. Tócalo.'}},
L:{
 ...Object.fromEntries(ESN.map((n,i)=>['es'+i,{a:'esf',p:[ESF[i].B],t:'Esfera de '+n.toLowerCase(),d:esf[i]}])),
 pan:{a:'esf',sol:true,z:zCaja(BX-PW/2,BX+PW/2,0,.004,BZ-PD/2,BZ+PD/2,SC),t:'Paño',d:'Evita que las esferas rueden por la mesa y se rayen. Una raya no cambia su peso, pero sí la medida del diámetro.'},
 cor:{a:'esf',p:()=>CUE.map(c=>c.B),t:'Cordón',d:'Pasa por un agujero que atraviesa la esfera de lado a lado. Es muy fino para que aparte muy poca agua y no estropee la medida.'},
 agu:{a:'vas',sol:true,tam:.12,z:AYT.agua(0,VRI,VAE,()=>D.y),t:'Agua',d:'Aprieta la esfera por todos lados, y más por debajo, donde la presión es mayor: de esa diferencia sale el empuje. Da igual la profundidad: si la esfera ya está dentro, bajarla más no cambia la lectura.'},
 evs:{a:'vas',sol:true,n:1,z:zCaja(.0060,.0360,.0160,.1080,.0260,.0480,SC),t:'Escala del vaso',d:'Da el volumen en mililitros, pero solo a ojo: aprecia demasiado poco para medir con ella el volumen de una esfera.'},
 bra:{a:'sop',p:[AR],t:'Brazo',d:'Se afloja su tornillo y sube o baja por la varilla. Aquí se arrastra, o se usa «Altura». La esfera no debe tocar el fondo: si se apoya, el vaso sostiene una parte de su peso y la lectura no vale.'},
 dmu:{a:'din',p:()=>[di().mu],t:'Muelle',d:'Cuanto más fuerte se tira de él, más se alarga, y en la misma proporción: con el doble de fuerza, el doble. Por eso las rayas de la escala están todas a la misma distancia.'},
 dro:{a:'din',p:()=>[di().S],z:zCaja(-.007,.007,-DR.z-.0026,-DR.z+.0026,-.007,.007,()=>di().S.g),n:1,t:'Indicador',d:'Este disco rojo cuelga del muelle y baja con él. La fuerza se lee en la raya que queda a la altura de su canto, mirando de frente.'},
 des:{a:'din',sol:true,z:zCil('y',-DR.z-.1010,-DR.z+.0020,.0082,0,0,dg),i:()=>D.d,t:'Escala',d:['Llega a 1 N, y cada raya vale 0,01 N.','Llega a 2 N, y cada raya vale 0,02 N.','Llega a 5 N, y cada raya vale 0,05 N.']},
 dce:{a:'din',p:()=>[di().B],z:zCaja(-.008,.008,-DR.T0-.0004,-DR.T0+.0050,-.008,.008,dg),t:'Tuerca del cero',d:'Se gira con el dinamómetro vacío hasta que el indicador queda en el 0. Si no, todas las lecturas tendrían el mismo error.'},
 dtu:{a:'din',p:()=>DIN.filter((d,i)=>i!==D.d).map(d=>d.g),t:'Los otros dinamómetros',d:'Hay tres: de 1, 2 y 5 N, cada uno con un muelle más duro. Se usa el más blando que aguante la esfera, porque su escala está más estirada y se lee mejor. Toca uno para colgarlo.'},
 ...AYT.cal('cal','f'),
 fpe:{a:'esf',p:[A_W.g],si:()=>AUGON,n:1,t:'El peso',d:'Lo que tira la Tierra de la esfera, hacia abajo. Es el mismo dentro y fuera del agua.'},
 fem:{a:'esf',p:[A_E.g],si:()=>AUGON,n:1,t:'El empuje',d:'Lo que el agua empuja hacia arriba. Crece mientras la esfera va entrando y, cuando ya está entera dentro, no cambia más.'},
 fdi:{a:'esf',p:[A_T.g],si:()=>AUGON,n:1,t:'La fuerza del dinamómetro',d:'La que marca la escala. Con el empuje, equilibra el peso: las dos flechas hacia arriba suman lo mismo que la de abajo.'}}})}
