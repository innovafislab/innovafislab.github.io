/* ================= la ayuda: qué es cada cosa ================= */
// Los nodos y los vientres no tienen cuerpo: sus zonas van con la cuerda. nd(i): el punto a i medios husos del vástago; los que no hay se van lejos
{const nd=i=>()=>S.on&&D.mx>.0012&&i<2*NH?MX(D.x+(XP-D.x)*i/(2*NH),YC,0):MX(0,-9,0),imp=[1,3,5,7,9,11,13,15],par=[2,4,6,8,10,12,14],an=()=>S.on&&D.mx>.0012,
 hu=AYT.huso(72,.0016,SC,u=>{const v=u*N0,i=Math.min(N0-1,Math.floor(v)),k=v-i,m=a=>a[i]+(a[i+1]-a[i])*k;return [D.x+(XP-D.x)*u,YC+m(D.C),m(D.A)]});
hu.si();
ayuda({R:{Generador:'pan'},AP:{
 gen:{n:'Generador de funciones',p:[GNG],d:'Produce la señal que hace vibrar la cuerda. Al cambiar su frecuencia se buscan los modos normales, que aparecen a las frecuencias en las que la cuerda vibra con mayor amplitud.'},
 vib:{n:'Vibrador',p:[VBO,EJB],d:'Transmite a la cuerda la señal del generador: mueve uno de sus extremos arriba y abajo y envía ondas hacia la polea. Al desplazarlo por la mesa cambia la longitud <i>L</i> que vibra. Funciona como un altavoz, con una bobina y un imán.'},
 cue:{n:'Cuerda',sol:true,si:hu.si,z:hu.z,i:()=>{hu.si();return AUGON?1:0},d:['Es lo que se estudia. La onda que envía el vibrador se refleja en la polea, y a ciertas frecuencias la onda que va y la que vuelve forman una onda estacionaria de gran amplitud: un modo normal.','Modo normal a cámara lenta. Los puntos de un mismo huso oscilan a la vez, y los del huso contiguo, en sentido opuesto. El número de husos es el número de modo, <i>n</i>.']},
 pol:{n:'Polea',p:[PSO,POL],d:'Es el otro extremo fijo de la cuerda, donde se reflejan las ondas. Además dobla la cuerda hacia abajo, para que el peso que cuelga la tense.'},
 pes:{n:'Portapesas y pesa',p:[PEB],d:'Dan a la cuerda la tensión <i>T</i> = <i>mg</i>, con <i>m</i> = 20 g. La tensión interviene en la frecuencia de los modos y hace falta para calcular la densidad lineal de la cuerda. Al acercar el vibrador a la polea bajan, y al alejarlo suben, pero la tensión no cambia.'},
 cin:{n:'Cinta métrica',p:[CTA.K,CTA.H,CTA.T],d:'Mide la longitud <i>L</i> de la cuerda que vibra, del vástago al eje de la polea. De ella dependen las frecuencias de los modos. Al tocarla, el generador se apaga para poder medir.'}},
L:{
 nod:{a:'cue',sol:true,si:an,n:1,z:par.map(i=>zCaja(-.0085,.0085,-.0090,.0090,-.006,.006,null,nd(i))),t:'Nodo',d:'Punto de la cuerda que no se mueve, porque en él la onda que va y la que vuelve se anulan siempre. Los nodos separan los husos, que hay que contar para saber el número de modo <i>n</i>.'},
 vie:{a:'cue',sol:true,si:an,n:1,z:imp.map(i=>zCaja(-.0100,.0100,-.0240,.0240,-.006,.006,null,nd(i))),t:'Vientre',d:'Punto en el que la cuerda vibra con más amplitud. Es donde mejor se aprecia si se ha llegado al máximo cuando se busca la frecuencia de un modo.'},
 pan:{a:'gen',p:[DGM],t:'Pantalla',d:'Muestra la frecuencia con la que se hace vibrar la cuerda, en hercios. Cuando la amplitud es máxima, la lectura es la frecuencia de un modo. La cifra que brilla más es la que cambian los botones.'},
 b01:{a:'gen',p:[BTB[0],BTB[1]],t:'Subir y bajar',d:'Cambian la frecuencia para buscar los modos. Suben o bajan una unidad la cifra seleccionada, y siguen cambiándola si se mantienen pulsados.'},
 b2:{a:'gen',p:[BTB[2]],t:'Cifra',d:'Elige qué cifra cambian «Subir» y «Bajar». Las decenas y las unidades sirven para acercarse a un modo, y las décimas, para encontrar con precisión el máximo de amplitud.'},
 b3:{a:'gen',p:[BTB[3]],t:'Onda',d:'Cambia la forma de la señal. Para excitar un solo modo se usa la senoidal, que contiene una única frecuencia. La triangular, la de diente de sierra y la cuadrada contienen varias.'},
 amp:{a:'gen',p:[KNB],t:'Amplitud',d:'Regula la amplitud con la que vibra la cuerda. Conviene subirla si los husos no se distinguen bien. No cambia las frecuencias de los modos.'},
 vas:{a:'vib',p:[EJB],t:'Vástago',d:'Es el extremo de la cuerda que mueve el vibrador. Se desplaza tan poco que se puede considerar fijo, y por eso la longitud <i>L</i> se mide desde él.'},
 blo:{a:'vib',p:[VBO],z:zCaja(-.0180,.0040,.0600,.0672,.0470,.0600,VIB,new THREE.Matrix4().makeRotationY(VGI)),t:'Palanca de bloqueo',d:'Bloquea el vástago mientras se ata la cuerda, para no dañar el vibrador. Durante la práctica tiene que estar en «Libre», porque si no la cuerda no vibra.'},
 eje:{a:'pol',p:[POL],z:zCil('z',-.030,.030,.0052,0,0,PLG),t:'Eje de la polea',d:'Señala dónde acaba la parte de la cuerda que vibra, que es el punto en el que toca la polea, justo encima del eje. La longitud <i>L</i> se mide hasta aquí.'}}})}
