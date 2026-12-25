/* ================= la ayuda: qué es cada cosa ================= */
{const YY=()=>YA+(D.as?D.y:S.y),CH=[[0,0,0],[0,0,.01]],hC=()=>{if(QD(D.u)<.5)return false;AYT.chorro(CH,V3(XC,YC,0),V3(0,-Math.max(D.u,.15),0),D.z<.02?YS+.0006+VA.y(S.V):FRG.y);return true},cu=Array.from({length:19},(_,i)=>CUR.getPointAt(i/18).toArray());
ayuda({AP:{
 dep:{n:'Depósito',sol:true,z:[zCil('y',0,YF,.0566,TX,0,SC),zCil('y',YF,YT,RO,TX,0,SC)],d:'El agua que guarda empuja a la de la tubería. El grifo repone la que sale: así el nivel, y con él la velocidad, no cambia mientras se mide.'},
 tue:{n:'Tubería',sol:true,z:zHilo([[X0,YA,0],[XE,YA,0]],.0060,SC),d:'Horizontal, lisa y de la misma anchura en todo su recorrido. Por eso el agua no pierde altura ni velocidad al avanzar: lo que el rozamiento le quita es presión, y se ve en los seis tubos.'},
 tab:{n:'Tablero',p:[TBA],d:'Blanco, para que el agua se vea bien. Lleva una raya cada centímetro, y el cero está a la altura del eje de la tubería.'},
 vas:{n:'Vaso',sol:true,z:zCil('y',.0700,.1450,.0525,0,0,VAS),d:'Recoge el agua durante un tiempo que se mide: el volumen entre el tiempo es el caudal, y el caudal entre la sección de la tubería es la velocidad <i>u</i>. Tócalo para empezar.'},
 gri:{n:'Grifo',p:[GR.B,GR.K],d:'Echa en el depósito justo el agua que sale. Al elegir otro nivel, se abre o se cierra hasta que el agua llega, y entonces lo mantiene.'},
 fre:{n:'Fregadero',sol:true,z:AYT.freg(SX0,SX1,SZ0,SZ1),d:'Recoge el agua que no cae en el vaso.'},
 cro:{n:'Cronómetro',p:[STW.B],d:'Mide cuánto tiempo cae agua en el vaso. Cuanto más, mejor: tu reacción tarda siempre lo mismo, y en un tiempo largo casi no se nota.'},
 cal:{n:'Calibre',p:[CAL],d:'Mide el diámetro interior de la tubería, con las orejas metidas en la boca de la salida. En la fórmula entra también dentro de la velocidad, al cuadrado, así que hay que medirlo con cuidado. Tócalo.'},
 reg:{n:'Regla',p:[RGL],d:'De plástico, de 50 cm, con divisiones de 1 mm. Mide la distancia <i>L</i> entre el primer tubo y el último. Tócala para medir.'}},
L:{
 agu:{a:'dep',sol:true,tam:.20,z:AYT.agua(TX,RI,YF,YY),t:'Agua',d:'Cuanto más alto está el nivel, más deprisa va el agua por la tubería. Se cambia para medir con velocidades distintas.'},
 dec:{a:'dep',sol:true,z:zCaja(-.0082,.0082,YA-.005,YA+.452,RO-.004,RO+.0015,SC,MX(TX,0,0)),t:'Cinta graduada',d:'De papel, con una raya por milímetro y el cero en el eje de la tubería. Solo sirve para repetir un nivel: lo que se mide son las alturas de los tubos.'},
 rac:{a:'tue',p:[PIE],t:'Racor',d:'Une la tubería al depósito y aprieta una junta para que no se escape el agua. Al entrar en la tubería el agua se arremolina: por eso el primer tubo está unos centímetros más allá, donde ya va en orden.'},
 cis:{a:'tue',sol:true,z:zHilo(cu,.0060,SC),t:'Cuello de cisne',d:'La tubería sube un poco antes de soltar el agua. Así va siempre llena. Si acabara recta, entraría aire por la boca y las alturas de los tubos no valdrían.'},
 cho:{a:'tue',sol:true,n:1,si:hC,z:zHilo(CH,.0055,SC),t:'Agua que sale',d:'Toda la que pasa por la tubería. Se recoge en el vaso para saber cuánta es cada segundo.'},
 ...Object.fromEntries(COL.map((q,i)=>['co'+i,{a:'tue',sol:true,z:zCil('y',YA+.0060,YA+.0055+HC,.0043,q.x,0,SC),t:'Tubo '+(i+1),d:i===0?'Es un medidor de presión: el agua sube por él hasta que su peso equilibra la presión que hay debajo. Su altura es <i>h</i><sub>1</sub>.':i===5?'El último. Su agua está más baja que la del primero: lo que falta es la energía que el rozamiento ha convertido en un calor muy pequeño, que no se nota. Su altura es <i>h</i><sub>2</sub>.':'El agua sube por él hasta que su peso equilibra la presión que hay debajo. De un tubo al siguiente baja siempre lo mismo, porque hay la misma tubería entre ellos.'}])),
 men:{a:'tue',sol:true,n:1,z:[0,5].map(i=>zCaja(-.0042,.0042,-.0012,.0030,-.0042,.0042,COL[i].m)),t:'Superficie del agua',d:'El agua moja el vidrio y sube un poco por los bordes: por eso es curva. Se lee siempre en el punto más bajo.'},
 cas:{a:'tue',sol:true,z:COL.map(q=>zCil('y',YA+.0020,YA+CASH+.0018,.0082,q.x,0,SC)),t:'Uniones',d:'Cada tubo entra en un agujero de la pared de la tubería. Es pequeño y está a ras: si asomara por dentro, haría remolinos y la altura del agua saldría falsa.'},
 re1:{a:'tab',p:[TBA],z:[X1-.0162,X6+.0162].map(x=>zCaja(x-.0116,x+.0116,-.018,.450,.0001,.0060,TBA.g)),t:'Reglas',d:'De aluminio, con una raya por milímetro. Solo hay dos, junto al primer tubo y al último, porque son las dos alturas que se leen.'},
 aba:{a:'tab',p:[TBA.AB],t:'Abrazaderas',d:'De plástico. Sujetan la tubería y los tubos para que no se muevan del tablero. La tubería tiene que quedar horizontal: si no, las alturas también cambiarían por la inclinación.'},
 esv:{a:'vas',sol:true,n:1,z:zCaja(-.0220,.0220,.0100,.1200,.0460,.0530,VAS),t:'Escala del vaso',d:'En mililitros: cada raya son 20 mL. Un vaso aprecia poco porque es ancho; por eso conviene recoger bastante agua.'},
 ...AYT.grifo('gri',GR,MGS[0],'Se gira para dar más o menos agua. Aquí se maneja arrastrándolo, o con el deslizador «Nivel».'),
 ...AYT.cro('cro',STW),...AYT.cal('cal','d'),
 lin:{a:'tue',p:[LP],si:()=>AUGON,n:1,t:'Línea naranja',d:'Une las alturas a las que sube el agua en cada punto de la tubería. Es una recta que baja: el rozamiento quita lo mismo en cada centímetro.'},
 lia:{a:'tue',p:[LE],si:()=>AUGON,n:1,t:'Línea azul',d:'La energía total del agua en cada punto: la altura naranja más <i>u</i>²/2<i>g</i>, lo que le corresponde por moverse. Va paralela a la naranja porque la velocidad no cambia.'},
 li0:{a:'tue',p:[L0],si:()=>AUGON,n:1,t:'Línea horizontal',d:'El nivel del depósito. Es la energía que tendría el agua en toda la tubería si no hubiera rozamiento.'}}})}
