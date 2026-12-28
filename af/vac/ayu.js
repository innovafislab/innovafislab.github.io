/* ================= la ayuda: qué es cada cosa ================= */
const X=ayCrT({});
ayuda({R:{Nivel:'dec',Cronómetro:'cro'},AP:{
 dep:{n:'Depósito',sol:true,z:[zCil('y',0,.0245,.082,TX,0,SC),zCil('y',.0245,YT,RO,TX,0,SC)],d:'Contiene el agua que se vacía por el tubo de salida. Se mide cuánto tarda el nivel en bajar desde distintas alturas <i>H</i>, y de esos tiempos se obtiene el coeficiente de descarga <i>α</i>.'},
 gri:{n:'Mando del grifo',p:[GR.K],d:'Sirve para llenar el depósito por encima de la altura <i>H</i> antes de cada medida. Durante el vaciado tiene que estar cerrado: si entra agua, el nivel tarda más en bajar.'},
 cro:{n:'Cronómetro',p:[STW.B],d:'Mide el tiempo que tarda el nivel del agua en bajar de <i>H</i> a <i>h</i>. Hay que pulsarlo justo cuando el agua pasa por cada marca, y por eso cada medida se repite tres veces.'},
 cal:{n:'Calibre',p:[CAL],d:'Mide los diámetros interiores del depósito, <i>D</i>, y del tubo de salida, <i>d</i>. Los dos intervienen en la ecuación del tiempo de vaciado con la que se obtiene <i>α</i>. Tócalo para medir.'}},
L:{...X,...ayCal({}),
 dec:{a:'dep',sol:true,z:AYT.cinta(TX,RO,YO,.370,.0092),t:'Cinta graduada',d:'Sirve para leer las alturas <i>H</i> y <i>h</i> entre las que se mide el tiempo de vaciado. El cero está en el centro del tubo de salida, y las rayas rojas marcan las alturas de 5 en 5 cm.'},
 tub:{a:'dep',p:[TUB],t:'Tubo de salida',d:'Por él se vacía el depósito, y en él actúa el rozamiento que se estudia: el agua sale más despacio de lo que predice la ecuación de Bernoulli sin rozamiento. El coeficiente <i>α</i> expresa esa diferencia.'},
 tap:{a:'dep',p:[TAP],t:'Tapón',d:'Cierra el tubo de salida mientras se llena el depósito. Al quitarlo empieza el vaciado que se cronometra. Tócalo para ponerlo o quitarlo.'},
 pre:{a:'dep',p:()=>ARR.filter(o=>!o.v).map(o=>o.g),si:()=>AUGON,n:1,t:'La presión del agua',d:'Las flechas representan la fuerza del agua sobre la pared. La presión aumenta con la profundidad, y la que hay a la altura del tubo de salida es la que hace salir el agua.'},
 vel:{a:'dep',p:()=>ARR.filter(o=>o.v).map(o=>o.g),si:()=>AUGON&&!S.p,n:1,t:'La velocidad de salida',d:'Es la velocidad con la que sale el agua. Depende de la altura del nivel sobre el tubo, así que disminuye durante el vaciado, y los últimos centímetros tardan más en vaciarse que los primeros.'}}});
