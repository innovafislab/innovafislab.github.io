/* ================= la ayuda: qué es cada cosa ================= */
{const cu=Array.from({length:19},(_,i)=>CUR.getPointAt(i/18).toArray());
const X=ayCrT({});
ayuda({R:{h1:'re1',h2:'re1',Vaso:'vas',Cronómetro:'cro'},AP:{
 dep:{n:'Depósito',sol:true,z:[zCil('y',0,YF,.0566,TX,0,SC),zCil('y',YF,YT,RO,TX,0,SC)],d:'Proporciona la presión que mueve el agua por la tubería. La altura <i>H</i> del nivel determina la velocidad del agua, y se cambia para medir el factor de fricción <i>f</i> a distintas velocidades.'},
 tue:{n:'Tubería',sol:true,z:zHilo([[X0,YA,0],[XE,YA,0]],.0060,SC),d:'Es el tramo en el que se estudia el rozamiento. Como es horizontal y de sección constante, la velocidad del agua no cambia, y la energía que se pierde por rozamiento aparece como una bajada de presión.'},
 vas:{n:'Vaso',sol:true,z:zCil('y',.0700,.1450,.0525,0,0,VAS),d:'Recoge el agua que sale durante un tiempo <i>t</i> para medir el caudal, <i>Q</i> = <i>V</i>/<i>t</i>. Con el caudal se calcula la velocidad <i>u</i> del agua en la tubería. Tócalo para empezar a recoger agua.'},
 gri:{n:'Mando del grifo',p:[GR.K],d:'Regula el agua que entra en el depósito para que el nivel elegido no cambie mientras se mide. Aquí se ajusta solo.'},
 cro:{n:'Cronómetro',p:[STW.B],d:'Mide el tiempo <i>t</i> durante el que cae agua en el vaso, para calcular el caudal. Conviene que sea largo, para que el error al pulsar, de una o dos décimas de segundo, influya poco.'},
 cal:{n:'Calibre',p:[CAL],d:'Mide el diámetro interior <i>D</i> de la tubería, necesario para calcular la velocidad del agua, el número de Reynolds y el factor de fricción. Tócalo para medir.'},
 reg:{n:'Regla',p:[RGL],d:'Mide la distancia <i>L</i> entre el primer tubo vertical y el último, que es la longitud de tubería en la que se produce la pérdida de carga medida. Tócala para medir.'}},
L:{...X,...ayCal({}),
 dec:{a:'dep',sol:true,z:AYT.cinta(TX,RO,YA,.450,.0082),t:'Cinta graduada',d:'Sirve para leer la altura <i>H</i> del agua en el depósito y repartir las medidas entre la más baja y la más alta. El cero está en el eje de la tubería.'},
 col:{a:'tue',sol:true,z:COL.map(q=>zCil('y',YA+.0060,YA+.0055+HC,.0043,q.x,0,SC)),t:'Tubos verticales',d:'Indican la presión en seis puntos de la tubería: cuanto mayor es, más alto sube el agua. La diferencia entre el primero y el último, <i>h</i><sub>1</sub> − <i>h</i><sub>2</sub>, es la pérdida de carga con la que se calcula <i>f</i>.'},
 re1:{a:'tue',p:[TBA],z:[X1-.0162,X6+.0162].map(x=>zCaja(x-.0116,x+.0116,-.018,.450,.0001,.0060,TBA.g)),t:'Escalas',d:'Sirven para leer las alturas <i>h</i><sub>1</sub> y <i>h</i><sub>2</sub> del agua en el primer tubo y en el último, de las que sale la pérdida de carga. Se lee el punto más bajo de la superficie del agua.'},
 cis:{a:'tue',sol:true,z:zHilo(cu,.0060,SC),t:'Cuello de cisne',d:'Mantiene la tubería siempre llena de agua, porque se eleva antes de la salida. Si entrara aire, las alturas en los tubos verticales no indicarían bien la presión.'},
 lin:{a:'tue',p:[LP],si:()=>AUGON,n:1,t:'Línea naranja',d:'Une las alturas del agua en los tubos verticales y muestra cómo disminuye la presión a lo largo de la tubería. Es una recta porque la pérdida de carga es la misma en cada centímetro.'},
 lia:{a:'tue',p:[LE],si:()=>AUGON,n:1,t:'Línea azul',d:'Muestra la energía total del agua, expresada como altura. Está una distancia <i>u</i>²/2<i>g</i> por encima de la línea naranja. Baja igual que ella, y esa bajada es la energía que se pierde por rozamiento.'},
 li0:{a:'tue',p:[L0],si:()=>AUGON,n:1,t:'Línea horizontal',d:'Marca el nivel del depósito, que es la energía total que tendría el agua en toda la tubería si no hubiera rozamiento. Lo que la separa de la línea azul es la energía perdida.'}}})}
