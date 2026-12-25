/* ================= la ayuda: qué es cada cosa ================= */
{const YY=()=>YO+(D.as?D.y:S.y),CH=[[0,0,0],[0,0,.01]],hC=()=>{if(D.q<1)return false;AYT.chorro(CH,V3(XS,YO,0),V3(vO(Math.max(D.as?D.y:S.y,RD)),0,0),YP0);return true};
ayuda({AP:{
 dep:{n:'Depósito',sol:true,z:[zCil('y',0,.0245,.082,TX,0,SC),zCil('y',.0245,YT,RO,TX,0,SC)],d:'Es mucho más ancho que su tubo de salida. Cada segundo sale por el tubo la misma agua que baja en el depósito: por eso dentro el nivel desciende despacio y fuera el agua va cientos de veces más deprisa.'},
 gri:{n:'Grifo',p:[GR.B,GR.K],d:'Llena otra vez el depósito. Ciérralo antes de medir: si entra agua mientras sale, el nivel baja más despacio y el tiempo no vale.'},
 fre:{n:'Fregadero',sol:true,z:AYT.freg(SX0,SX1,-SZ,SZ),d:'Recoge el agua. Fíjate en dónde cae el chorro: con el depósito lleno llega lejos, y según baja el nivel se va acercando.'},
 cro:{n:'Cronómetro',p:[STW.B],d:'Mide lo que tarda el nivel en bajar de una marca a otra. Lo manejas tú, a ojo, y por eso cada tiempo se mide tres veces.'},
 cal:{n:'Calibre',p:[CAL],d:'Mide por dentro los dos diámetros, con las orejas. El del tubo es el delicado: es pequeño y en la fórmula va al cuadrado, así que su error pesa mucho. Tócalo para medir.'}},
L:{
 agu:{a:'dep',sol:true,tam:.30,z:AYT.agua(TX,RI,YF,YY),t:'Agua',d:'Empuja con más fuerza cuanto más alta está sobre el tubo. Según baja el nivel, sale cada vez más despacio: los últimos centímetros tardan mucho más que los primeros.'},
 ...AYT.cinta('dep',TX,RO,YO,.370,.0092,[5,10,15,20,25,30,35].map(h=>h/100),'De papel, con una raya por milímetro. Su cero está en el centro del tubo de salida, porque lo que empuja es el agua que queda por encima de él.'),
 tub:{a:'dep',p:[TUB],t:'Tubo de salida',d:'De latón. En él está lo que se busca: el agua se encoge al entrar y roza con la pared, y sale más despacio de lo que saldría sin rozamiento. El coeficiente <i>α</i> dice cuánto.'},
 tap:{a:'dep',p:[TAP],t:'Tapón',d:'De goma. Cierra el tubo mientras se llena el depósito. Al quitarlo, el agua empieza a salir. Tócalo para ponerlo o quitarlo.'},
 pie:{a:'dep',p:[DEP],t:'Pie',d:'Ancho y pesado, para que el depósito no vuelque: lleno, guarda más de cuatro litros de agua. Lo levanta un poco para que el chorro libre el borde del fregadero.'},
 cho:{a:'dep',sol:true,n:1,si:hC,z:zHilo(CH,.0050,SC),t:'Chorro',d:'El agua sale en horizontal y cae como una piedra lanzada desde una mesa: cuanto más deprisa sale, más lejos llega.'},
 ...AYT.grifo('gri',GR,MGS[0],'Se gira para abrir y cerrar el agua. En el panel lo hace «Abrir grifo».'),
 des:{a:'fre',p:[FRG.B],z:zCil('y',-SD-.010,-SD+.010,.0215,(SX0+SX1)/2+(SX1-SX0)*.354,-2*SZ*.283,SC),t:'Desagüe',d:'Se lleva el agua. El fondo del fregadero baja un poco hacia él.'},
 ...AYT.cro('cro',STW),...AYT.cal('cal','d'),
 pre:{a:'dep',p:()=>ARR.filter(o=>!o.v).map(o=>o.g),si:()=>AUGON,n:1,t:'La presión del agua',d:'Empuja la pared hacia fuera, y más cuanto más hondo: cada centímetro de agua que hay encima añade siempre lo mismo. Las flechas crecen por igual de una a otra.'},
 vel:{a:'dep',p:()=>ARR.filter(o=>o.v).map(o=>o.g),si:()=>AUGON&&!S.p,n:1,t:'La velocidad de salida',d:'Solo depende de la altura de agua que queda por encima del tubo, no de cuánta agua hay. Por eso el chorro va perdiendo fuerza.'}}})}
