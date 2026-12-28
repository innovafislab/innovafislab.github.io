/* ================= la ayuda: qué es cada cosa ================= */
{const hP=()=>S.w&&D.s>.0004&&!CM.u[0];
const X={ple:Object.assign({a:'pla',p:[LED]},AYD('Piloto','Light','Se enciende mientras la placa está calentando.','It lights up while the plate is heating.'))};
ayuda({R:{Rueda:'esf',Brazo:'bra',Anillo:'ani',Termómetro:'ter'},AP:{
 din:{n:'Dinamómetro de torsión',p:[DIA,RUB,BRB,MAR],d:'Mide la fuerza <i>F</i> con la que el agua tira del anillo, de unos pocos milinewtons. Al girar la rueda, el brazo tira del anillo hacia arriba hasta igualar esa fuerza, y la aguja indica su valor.'},
 ani:{n:'Anillo',p:[ANB],d:'Al salir del agua arrastra una película de agua, que tira de él hacia abajo. La fuerza en el momento en que esa película se rompe es la que permite calcular la tensión superficial.'},
 jer:{n:'Jeringuilla',p:[JER,EMK],d:'Sirve para bajar poco a poco el nivel del agua, de modo que el anillo vaya saliendo de ella sin moverlo. Si se empuja, el agua vuelve al vaso para repetir la medida. Arrastra el émbolo, o usa «Jeringuilla».'},
 pla:{n:'Placa con agitador',p:[PLA,PKB,MGB,TEC[0].B,TEC[1].B],d:'Calienta el agua para repetir la medida a distintas temperaturas y ver cómo cambia la tensión superficial. Además puede remover el agua, para que toda esté a la misma temperatura.'},
 ter:{n:'Termómetro',p:[TER.g],d:'Mide la temperatura del agua en el momento en que se rompe la película. Hay que anotarla con cada fuerza, porque se representa la tensión superficial frente a la temperatura.'},
 cal:{n:'Calibre',p:[CAL],d:'Mide el diámetro del anillo, 2<i>R</i>. El radio interviene en la ecuación <i>F</i> = 4π<i>Rσ</i>, con la que se obtiene la tensión superficial. Tócalo para medir.'}},
L:{...X,...ayCal({}),
 rue:{a:'din',p:[RUB],t:'Rueda y aguja',d:'Con la rueda se aumenta la fuerza que sostiene el anillo a medida que la película tira más de él. Cerca de la rotura hay que girarla muy despacio, porque la aguja marca entonces la fuerza <i>F</i> que se busca.'},
 esf:{a:'din',p:[DIA],z:zCil('z',-.0145,.0110,RDI+.0005,0,0,DIA.g),t:'Escala',d:'En ella se lee la fuerza <i>F</i> que señala la aguja, de 0 a 10 mN, con una raya cada 0,1 mN. Al tocar un número, la aguja se coloca en él.'},
 bra:{a:'din',p:[BRB,MAR],t:'Brazo y zona blanca',d:'Indica si la fuerza de la rueda iguala a la del agua. La lectura solo vale con el brazo en el centro de la zona blanca. Si está por debajo hay que aumentar la fuerza, y si está por encima, disminuirla.'},
 cer:{a:'din',p:[DIA],z:zCaja(-.016,.016,-.016,.016,-.1140,-.0940,DIA.g),t:'Botón del cero',d:'Se usa antes de empezar para compensar el peso del anillo, con el anillo en el aire y la aguja en 0. Así la escala indica después solo la fuerza que ejerce el agua.'},
 pel:{a:'ani',sol:true,n:1,si:hP,z:zCil('y',0,1,RAN+.0022,0,0,SC,()=>MX(0,D.H,0).multiply(new THREE.Matrix4().makeScale(1,Math.max(.0006,D.s),1))),t:'Película de agua',d:'Es la que ejerce la fuerza que se mide. Tiene dos caras, una por fuera del anillo y otra por dentro, y cada una tira de él a lo largo de su perímetro, 2π<i>R</i>. Por eso <i>F</i> = 4π<i>Rσ</i>.'},
 ima:{a:'pla',sol:true,z:zCaja(-.0130,.0130,YF,YF+.0080,-.0130,.0130,SC),t:'Barra agitadora',d:'Al girar remueve el agua, para que el termómetro indique la temperatura de todo el vaso. La hace girar un imán que hay dentro de la placa.'},
 kpl:{a:'pla',p:[PKB],t:'Mando de la temperatura',d:'Elige la temperatura de la placa, para llevar el agua a la temperatura de cada medida. La del agua queda algo por debajo, y es la que se lee en el termómetro.'},
 sca:{a:'pla',p:[TEC[0].B],t:'Interruptor de la calefacción',d:'Enciende la calefacción de la placa. Se puede apagar para medir mientras el agua se enfría.'},
 kag:{a:'pla',p:[MGB],t:'Mando del agitador',d:'Regula la velocidad del agitador que remueve el agua.'},
 sag:{a:'pla',p:[TEC[1].B],t:'Interruptor del agitador',d:'Pone en marcha el agitador que remueve el agua. Hay que apagarlo antes de medir la fuerza, porque el agua en movimiento rompe la película antes de tiempo.'},
 fpe:{a:'ani',p:[A_W.g],si:()=>AUGON,n:1,t:'El peso del anillo',d:'Tira del anillo hacia abajo, pero no forma parte de la fuerza que se lee, porque se compensó antes de empezar con el botón del cero.'},
 fhi:{a:'ani',p:[A_T.g],si:()=>AUGON,n:1,t:'La fuerza del hilo',d:'Es la fuerza con la que el brazo sostiene el anillo. Equilibra el peso del anillo y la fuerza de la película, que es la que se quiere medir.'},
 fsu:{a:'ani',p:()=>A_S.map(o=>o.g),si:()=>AUGON&&!!S.w,n:1,t:'La tensión superficial',d:'Es la fuerza que se quiere medir: la que ejerce la película sobre el anillo, hacia abajo y a lo largo de todo su perímetro.'}}})}
