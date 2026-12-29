/* ================= la ayuda: qué papel tiene cada cosa en la práctica ================= */
{const I=ayS('I'),B=ayS('B'),U=ayS('U'),UH=ayS('U','H'),AP={},L={};
/* ----- placa ----- */
AP.pla={n:'Placa con la hoja de cinc',p:[PLA.g],d:'Es lo que se estudia. La corriente '+I+' recorre la hoja de cinc a lo largo y el campo '+B+' la atraviesa. Entre sus bordes de arriba y de abajo aparece la tensión Hall, '+UH+', y se mide cómo depende de '+I+' y de '+B+'.'};
L.hoj={a:'pla',p:[PLA.B],z:zCaja(-.0010,.0030,-HP.ly-.0008,HP.ly+.0008,-HP.lz-.0010,HP.lz+.0010,PLA.g),t:'Hoja de cinc',d:'El campo empuja hacia un borde a las cargas que se mueven, y ese borde y el de enfrente quedan con cargas contrarias. Es muy fina, de 25 µm, porque '+UH+' es mayor cuanto menor es el espesor '+ayS('d')+'.'};
L.po={a:'pla',p:['pla','po'],z:zCil('x',-.0160,.0010,.0095,HP.po[0],HP.po[1],PLA.g),t:'Potenciómetro de compensación',d:'Los contactos de los dos bordes no están justo uno enfrente del otro, y entre ellos hay una tensión aunque no haya campo. Con él se lleva '+U+' a cero antes de medir, sin campo y con 10 A.'};
/* ----- electroimán y sonda ----- */
AP.ima={n:'Electroimán',p:[IMA.g],d:'Crea el campo '+B+' que atraviesa la hoja. La corriente de las bobinas imana el núcleo de hierro, y el campo queda concentrado en el entrehierro, el hueco de 10 mm en el que está la placa.'};
L.cob={a:'ima',p:[COB.g],t:'Bobinas del electroimán',d:'Con su corriente se elige el campo '+B+'. Son dos, de 300 espiras y en serie. En la primera serie de medidas su corriente no se cambia; en la segunda se va cambiando.'};
AP.sop={n:'Sonda Hall',p:[SOP.g],d:'Mide el campo '+B+' justo al lado de la hoja de cinc. También funciona por efecto Hall, pero con un semiconductor, en el que la tensión es mucho mayor que en un metal.'};
AP.te={n:'Teslámetro',p:[TES.g],d:'Da el campo '+B+' que mide la sonda, en militeslas. En la primera serie se anota una vez, porque no cambia; en la segunda, en cada medida.'};
ayTeF(L,'te',TES);
/* ----- fuentes ----- */
{const e=ayEn(()=>mul(SRP.W,SRP.F)),P=(j,r)=>ayO(e,F2[j][0]*1e3,F2[j][1]*1e3,r,24),M_=j=>ayR(e,F2[j][0]*1e3,F2[j][1]*1e3,F2.w*1e3+2,F2.h*1e3+2,9);
 AP.srp={n:'Fuente de la placa',p:[SRP.g],d:'Da la corriente '+I+' que recorre la hoja de cinc. Es una fuente grande porque hacen falta muchos amperios. En un metal la tensión Hall es muy pequeña, y crece con '+I+'.'};
 L.pA={a:'srp',p:['srp','pA'],z:P('A',24),t:'Mando de la corriente',d:'Con él se elige '+I+'. En la primera serie se va de 1 A a 10 A; en la segunda se deja en 10 A, que es lo máximo que admite el polímetro naranja.'};
 L.pV={a:'srp',p:['srp','pV'],z:P('V',24),t:'Mando de la tensión',d:'En la práctica no se toca. Está lo bastante alto para que la corriente la fije el otro mando.'};
 L.pg={a:'srp',z:[M_('mV'),M_('mA')],t:'Agujas de la fuente',d:'Solo orientan. La corriente que se anota es la del polímetro naranja, que da centésimas de amperio.'};
 L.srp_bo={a:'srp',z:['p','n'].map(j=>ayO(e,F2[j][0]*1e3,F2[j][1]*1e3,9.2,40)),...AYD('Salida de continua','Direct current output','Del borne rojo, el positivo, sale la corriente que va a la placa, y al azul vuelve.','The current that goes to the plate comes out of the red socket, the positive one, and returns to the blue one.')};
 L.srp_cv={a:'srp',z:['lV','lA'].map(j=>ayO(e,F2[j][0]*1e3,F2[j][1]*1e3,3.6,5)),...AYD('Pilotos de los dos mandos','Lights of the two knobs','Indican cuál de los dos mandos fija la salida. Si luce el del amperímetro, la fuente mantiene la corriente elegida; si luce el del voltímetro, la tensión.','They tell which of the two is in charge. If the ammeter one is lit, the power supply keeps the chosen current; if the voltmeter one is, the voltage.')};
 L.srp_led={a:'srp',z:ayO(e,F2.pi[0]*1e3,F2.pi[1]*1e3,4,5),...AYG('f.led')};L.srp_red={a:'srp',z:ayRed(e,F2.D,F2.H,.1100),...AYG('f.sw')}}
ayFue(AP,L,SRB,{ap:{n:'Fuente de las bobinas',d:'Da la corriente de las dos bobinas del electroimán, y con ella se elige el campo '+B+'. «Quitar campo» la apaga, para ajustar la compensación de la placa.'},
 A:{p:['srb','bA'],t:'Mando de la corriente',d:'Con él se cambia el campo '+B+'. Esta corriente no hace falta anotarla, porque el campo se mide directamente con la sonda.'},
 V:{p:['srb','bV'],t:'Mando de la tensión',d:'En la práctica no se toca. Está lo bastante alto para que la corriente la fije el otro mando.'},
 ac:{t:'Salida de alterna',d:'En la práctica no se usa, porque el campo tiene que ser constante mientras se mide.'}});
/* ----- amplificador ----- */
ayAmp(AP,L,AMP,{ap:{n:'Amplificador',d:'Entre los bordes de la hoja solo hay unos microvoltios, demasiado poco para un polímetro. El amplificador multiplica esa tensión por 10<sup>5</sup>, y por eso '+UH+' = '+U+'/10<sup>5</sup>.'},
 ent:{t:'Entrada',d:'Aquí llegan los cables de los dos bordes de la hoja, rojo el de arriba y azul el de abajo. Si '+U+' sale positiva, el borde de arriba está a mayor potencial, y de ahí se deduce el signo de las cargas que se mueven.'},
 ga:{t:'Amplificación',v:()=>'× 10<sup>'+S.ga+'</sup>',d:'Es el número por el que multiplica la tensión. Va en 10<sup>5</sup>, el máximo, y tiene que quedarse ahí en todas las medidas.'},
 mo:{t:'Electrómetro o deriva baja',v:()=>S.mo?'deriva baja':'electrómetro',d:'Va en deriva baja, para que el cero no se mueva mientras se mide, porque con tensiones tan pequeñas, el más leve cambio se nota.'},
 ze:{t:'Cero',d:'Lleva a cero la salida cuando en la entrada no hay tensión. En la práctica no hace falta tocarlo, porque la tensión que sobra se quita con el potenciómetro de la placa.'},
 tc:{t:'Constante de tiempo',d:'La salida viene a ser la media de la tensión durante ese tiempo. Cuanto mayor es, menos tiembla la última cifra, pero más hay que esperar tras cada cambio.'},
 bo:{t:'Botón blanco',d:'Descarga la entrada cuando el amplificador mide cargas, en la posición de electrómetro. Aquí mide una tensión, y no se usa.'}});
/* ----- polímetros ----- */
ayPol(AP,L,MIP,{n:'Polímetro naranja',d:'Mide '+I+', la corriente que recorre la hoja. En la primera serie se anota en cada medida; en la segunda sirve para comprobar que sigue en 10 A.'},
 {sel:{d:'Va en A⎓, corriente continua, en el alcance de 10 A. Con más corriente se fundiría su fusible.'}});
ayPol(AP,L,MUV,{n:'Polímetro azul',d:'Mide '+U+', la tensión a la salida del amplificador, que es 10<sup>5</sup> veces la tensión Hall. La última cifra no se queda quieta. Se anota el valor central y entre qué valores se mueve.'},
 {sel:{d:'Va en V⎓, tensión continua, en el alcance de 2 V, porque '+U+' es de décimas de voltio.'}});
/* ----- cables ----- */
AP.cab={n:'Cables'};
L.c1=Object.assign(ayCa(HZ,'P1','P2','P3'),{a:'cab',t:'Circuito de la placa',d:'Por aquí pasa '+I+', de la fuente grande al polímetro naranja, a la hoja de cinc y de vuelta.'});
L.c2=Object.assign(ayCa(HZ,'C1','C2','C3'),{a:'cab',t:'Circuito de las bobinas',d:'Lleva la corriente de las dos bobinas, que crea el campo. No tiene ninguna unión con el circuito de la placa.'});
L.c3=Object.assign(ayCa(HZ,'H1','H2'),{a:'cab',t:'Cables de la tensión Hall',d:'Unen los bordes de arriba y de abajo de la hoja con el amplificador. Por ellos casi no pasa corriente, y solo llevan la tensión que hay entre los dos.'});
L.c4=Object.assign(ayCa(HZ,'U1','U2'),{a:'cab',t:'Salida del amplificador',d:'Llevan al polímetro azul la tensión '+U+', ya multiplicada por 10<sup>5</sup>.'});
/* ----- la hoja ----- */
ayHoja(HOJA,.12);ayAp(AP,L,'esq',{n:'Esquema del montaje',p:[HOJA.g],d:'Son los circuitos que están montados en la mesa, con cada cable de su color. Son el de la corriente '+I+', que recorre la hoja de cinc; el que lleva la tensión de sus bordes al amplificador y al polímetro azul; y, abajo, el de las bobinas, que crean el campo. Con «Ver el esquema» se lee de cerca.'});
ayPon({AP,L,ini:ayIni('Con este montaje se mide la tensión Hall en un metal. Una corriente recorre una hoja de cinc metida en un campo magnético; el campo desvía las cargas hacia un borde, y entre los dos bordes aparece una tensión muy pequeña, que se amplifica y se mide.')})}
// los mandos del panel (tfe_ayu.js y cua_ayu.js, AYU.pan): qué se está haciendo al moverlos, y para qué
AYU.pan([
["Corriente de la placa","Corriente de la placa","Cambia la corriente que recorre la hoja de cinc, <i>I</i>, que se lee en el polímetro naranja. En la primera serie se lleva de 1 a 10 A, para ver cómo cambia <i>U</i><sub>H</sub>, y en la segunda se deja en 10 A.","Current of the plate","It changes the current that flows through the zinc foil, <i>I</i>, which is read on the orange multimeter. In the first series it is taken from 1 to 10 A, to see how <i>U</i><sub>H</sub> changes, and in the second it is left at 10 A.",{ref:"pA"}],
["Corriente de las bobinas","Corriente de las bobinas","Cambia la corriente del electroimán y, con ella, el campo, <i>B</i>, que se lee en el teslámetro. En la primera serie se deja fijo, cerca de 0,25 T, y en la segunda se va cambiando.","Current of the coils","It changes the current of the electromagnet and, with it, the field, <i>B</i>, which is read on the teslameter. In the first series it is left fixed, near 0.25 T, and in the second it is changed.",{ref:"srb_A"}],
["Potenciómetro de la placa","Compensación","Lleva <i>U</i> a cero cuando no hay campo. Los dos contactos de la hoja no están justo enfrente uno del otro, y por eso hay entre ellos una tensión que no es la Hall. Con este mando se descuenta.","Compensation","It takes <i>U</i> to zero when there is no field. The two contacts of the foil are not exactly opposite each other, and so there is a voltage between them that is not the Hall voltage. This knob discounts it.",{ref:"po"}],
[["Quitar campo", "Poner campo"],"Quitar y poner el campo","Apaga la fuente de las bobinas, para ajustar la compensación sin campo. Al volver a pulsarlo, la enciende, y el campo vuelve al valor que tenía.","Remove and apply the field","It switches off the source of the coils, to adjust the compensation without a field. Pressing it again switches it on, and the field goes back to the value it had.",{ref:"srb"}],
[["Ver el", "See the"],"Ver el esquema","Acerca la vista a la hoja con el esquema del circuito. Cada cable tiene en él el mismo color que en el montaje.","See the diagram","It brings the view closer to the sheet with the diagram of the circuit. Each wire has the same colour in it as in the setup.",{ref:"esq"}],
[["Volver al", "Back to the"],"Volver al montaje","Vuelve a la vista de todo el montaje.","Back to the setup","It goes back to the view of the whole setup."]]);
