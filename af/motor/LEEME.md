# Motor 2 (23 dic 2026)

Lo usan las diez prácticas de Acústica y Fluidos. Está aparte de `af/common/`, que sigue igual: las prácticas de los demás bloques, y los módulos que tienen encima, no cambian ni hay que tocarlas.

Se hizo porque Rubén pidió tres cosas que valen para todos los bloques: que las sombras no vayan con retraso ni frenen un portátil normal, que se quite el tono gris («como si el día estuviera nublado») y que en los montajes altos las ventanitas vayan a la izquierda para ver el aparato más cerca. Después pidió sonidos.

## Usarlo

En el `app.json` de la práctica, `"motor": 2`. Con eso, `af/common/build.py`, `pub.sh`, el comprobador físico y las pruebas ya usan esta carpeta. Los módulos propios de cada bloque se siguen buscando en `af/common/`.

Para una práctica nueva es lo recomendable. Para pasar una que ya existe:

1. Quitar de `mods` los módulos que arreglaban la luz, el fondo, el ritmo o la nitidez del motor antiguo: aquí ya están resueltos, y se pisarían.
2. Declarar lo que se mueve al final de `a.js`: `movil(PIEZA, GRUPO, ...)`. Es lo único obligatorio.
3. Quitar `liveReq()`, `SCN.plt` y `uL.uMx`: ya no existen.
4. Mirarla y pasar sus pruebas.

## Luz (`luz.js`)

- Lo que no se mueve lleva la luz calculada de antemano, con más de cien direcciones. Lo declarado con `movil` se ilumina y da sombra en el mismo fotograma: no queda ninguna sombra atrás.
- **La sombra de los cables va aparte (`somc.js`)**: con un cable de unos milímetros, la luz por vértices (en una canaleta) o en la imagen de la mesa salía a manchas. `SOMC.abre()` antes de tenderlos, `SOMC.cierra()` después, y al final del montaje `SOMC.pon([superficies por las que pasan])`: `SOMC.mesa(x0,x1,z0,z1,altura,color)` o `supC(…)` (`canal.js`), para la canaleta. Se calcula una vez, al abrir. Ejemplo, `af/vib/a.js`; ahí también, la del dinamómetro, que se corre con él.
- Si algo se mueve y no se ha declarado, su sombra se queda donde estaba. `node af/t/mov1.js <práctica>` lo encuentra.
- `node af/t/luz2.js` compara la luz al vuelo con la calculada entera.
- Si al cambiar de parte salen a la mesa piezas que aún no tienen luz (los dos diapasones grandes), se verían negras un momento. `BAKE.request()` lo detecta (`BAKE.nuevo`) y `core.js` deja la imagen anterior hasta que la luz está: de 50 a 200 ms en el portátil. Las prácticas con su propio bucle tienen que mirarlo ellas.

## El laboratorio detrás, y luz de fotografía (`salah.js`)

Desde el 25 de diciembre, las diez prácticas de Acústica y Fluidos están sobre la mesa de `fis_sala2.js` (Laboratorio de Física), en medio de un laboratorio en tres dimensiones (`lab3d.js`, desde el 27: la mesa, apoyada en su suelo, a la altura de las demás y paralela a ellas), un poco desenfocado, como lo vería una cámara, y con el acabado de `fis_vis.js`. Así se pasa una práctica del motor 2 a este aspecto:

1. `env.js` de la práctica, con una sola línea: `//@@FILE fis_env.js`.
2. `scn.js`: el tablero (`tbl`) va de x −1,05 a 1,1 o 1,25 y de z −0,80 o −0,90 hasta unos 5 cm por delante del montaje; `tres:1180, mesa:{alb:[.170,.242,.330],col:'#7489a0'}, fov:40, peli:{ex:1.02}`.
3. `mods`: fuera `mec_luz.js`; `fis_real.js`, `lab3d_d.js`, `lab3d.js`, `fis_sala2.js`, `salah.js` y `fis_mate.js` antes de `fis_vis.js`, y `mec_m2.js` después.
4. `a.js` empieza con `salaH({az:…,k:1.05});mate();` y acaba con `mesaLisa();limpiaF();reflejoLigero();alcance();`.
5. Los cables que caían por detrás de la mesa antigua acaban en `...porBorde(x,TBL.z0,radio)`.

- `salaH`: como `sala`, pero vuelve a abrir el hueco del fregadero (`SCN.hole`) y dibuja la orilla del tablero antes que lo demás que es transparente. Con `sala` a secas, lo impreso en un vidrio que quede delante de la orilla de atrás sale cortado por una franja.
- `mate` (`fis_mate.js`, desde el 26 de diciembre): la mesa azul mate y el mueble gris cálido de Vibración de cuerdas, sin cambiar la luz ni el fondo. Los tonos están ajustados para que, con esta luz y esta curva, se vean como los de la mesa del motor. Los bancos del fondo ya van a juego en la foto.
- `limpiaF`: roces y polvo con mesura y varillas de acero claro. Como `limpio()`, pero vale también sin `phy.js`.
- `az` elige hacia dónde mira la mesa (grados; se va al lado más cercano): 0, dos filas de mesas y la pizarra; 90, una mesa de costado y las vitrinas; 180, una fila y la pizarra blanca; −90, las ventanas. Detrás de una escala impresa en vidrio, algo liso: mirar también las vistas de medida. El desenfoque es el mismo para todas (`lab3()`, en `lab3d.js`).
- `salaH` hace también que el fondo liso de los recuadros sea del color que el agua supone fuera de la imagen, y que lo que se ve a través del agua y del vidrio salga de ese mismo laboratorio (`tBc`, con `LAB3.vidrio`).
- `jx`: por dónde pasa la junta del tablero.
- El tablero está en y = 0 y el suelo en y = −0,90. El mueble y la sombra del suelo los pone `lab3d.js`: no hay que tocar nada en la práctica. Lo que cuelgue de la mesa puede bajar hasta el suelo.
- Los latones, azules y rojos que iban bien con la sala antigua salen aquí demasiado vivos: hay que rebajarlos.
- `node af/t/med.js <práctica>` y `corre.sh` no cambian. Al añadir líneas a `a.js`, `python3 af/f/corre_lineas.py <práctica> <n> [desde]` (desde `af/f`) corre los números de las dos listas, y `python3 fis.py <práctica>` las vuelve a comprobar sin repetir las capturas.

## La sombra de contacto de lo que se apoya en la mesa y se puede mover (`af/ond/a.js`, 28 dic 2026)

La sombra de lo que se mueve (`movil`) sale borrosa, y un mazo o un calibre apoyados en la mesa parecían flotar. `contacto()`, que llama `wSync()`, dice dónde están, y el tablero oscurece la mesa justo debajo con una fórmula: el mazo, con dos cápsulas (`CTO`: el mango y la goma), y el calibre, con su silueta (`uCl`, `uCs`), que se va al levantarlo. Es un trozo que se añade al sombreador de la mesa, sin tocar nada más: comparadas las dos imágenes punto por punto, solo cambian esas dos sombras. Es lo único que el profesor quiso conservar de la prueba siguiente.

## Probado y descartado: una versión más realista de Ondas sonoras (28 dic 2026)

Llevaba madera, metal y luz nuevos, y estuvo unas horas en la web al lado de la de siempre. Al profesor no le gustó: primero la vio oscura (13:45) y con brillos molestos en la mesa y en la tapa (13:51), y ya corregida, a las 16:13, mejor la vieja, en general: en la vista inicial las vetas de la madera se veían mejor antes y los diapasones parecían blancos. Se ha quitado de la web y de aquí; está en el historial (`af/ond-nueva`, hasta `b558fc20`). Lo aprendido:

- **La luz y los colores de lo publicado le gustan.** No se tocan si no lo pide, y si pide una cosa se hace esa y nada más.
- **Lo que mira es la vista inicial**, no los detalles de cerca. Una mejora que solo se aprecia al acercarse, para él no es una mejora.
- Un cambio de luz se mide antes de enseñarlo: claridad de cada zona frente a la publicada, y dando la vuelta entera al montaje.
- La velocidad se mide en su portátil, alternando las dos versiones en la misma tanda: aquí, sin tarjeta gráfica, salía un 9 % más lenta la que allí iba un 27 %.

## La sala del motor (`env.js`, `eng.js`)

Es la que sale si la práctica no trae la suya.

- Mesa azul de laminado, pared de azulejo blanco a 11 cm de la mesa y luz de ventana. El panorama es propio: se calcula con `af/sala/sala.c` y `mkenv.py`.
- La curva de tono no tiñe: lo blanco queda blanco. Los rojos y los naranjas muy vivos se apagan un poco solos (`rojo`, en `eng.js`), porque al profesor le parecían irreales («término medio»: ni gris ni saturado). Un material que ya tenía un rojo apagado casi no cambia. `SCN.mesa:{alb,col}` cambia el color de la mesa.
- Los bordes de la mesa son nítidos.

## Fluidez (`core.js`, `foto.js`, `som.js`)

- La nitidez es fija: ni se baja la resolución ni se mezclan fotogramas cuando algo se mueve. Se probó y Rubén lo vio enseguida: todo se emborrona, los números pequeños se rompen y la imagen tiembla.
- `aligera` guarda de cada pieza cuatro versiones con menos triángulos y elige según lo grande que se ve. `crease` funde las esquinas que coinciden: cada vértice de más se ilumina y se dibuja en cada fotograma.
- `invalidate(true)`: solo se ha movido la cámara. Entonces no se llama a `paso` ni se rehacen los recuadros. `invalidate()`: ha cambiado algo de la mesa.
- Mientras algo se mueve se rehace en cada fotograma la mitad de los recuadros, por turno; al pararse, todos. Se dibujan siempre al doble de tamaño: si solo se hiciera al pararse, cambiarían de aspecto en ese momento. Una vista de medida más grande, con `sy:true`, se dibuja el doble de alta (para que la línea del agua no salga a escalones).
- El grano y la viñeta se ponen en el último dibujo (`foto.js`), no en una capa de la página encima del lienzo: los recuadros salen sin grano y el navegador compone una capa menos. Las prácticas con su propia `AFI.vista` conservan la capa (`capaFoto`).
- En el portátil de Rubén (Intel UHD 620, 1800 × 960 puntos), con algo en marcha: de 19 a 21 ms por fotograma con la versión de la tarde, a 12 o 13.

### Solo se vuelve a dibujar lo que cambia (`trozos.js`, 2 ene 2027)

La escena entera cuesta de 25 a 40 ms en el portátil de Rubén, y casi siempre cambia muy poco: un mando que gira, unas cifras, una aguja. `trozos.js`, que va justo antes del arranque (`boot.js` lo trae), mira antes de cada dibujo qué piezas han cambiado y, si la vista es la misma, rehace solo los rectángulos de la imagen que ocupaban y ocupan, con su sombra y su reflejo en la mesa. Un deslizador baja de 25 o 30 ms por fotograma a menos de 10. En reposo la imagen es la misma, punto por punto, que dibujándola entera; en pleno cambio, lo tocado lleva una sola imagen, como antes, y al parar se afina.

- **No hay que avisar de nada.** Se descubre comparando cada malla con cómo estaba: sitio, vértices, material, dibujo, uniformes y si se ve o no. Basta con `invalidate()`, como siempre.
- **Las láminas transparentes que cambian sin parar** (los pulsos de la corriente, las líneas de campo, las flechas) se dibujan aparte y se ponen encima de la imagen guardada.
- **Las sombras lejanas esperan.** Cada sombra, en la mesa y en la pared, se rehace cuando lo que ha cambiado pasa del 2 % de la luz; una ancha y tenue que se corre un milímetro no se ve moverse. Al parar, todas.
- **Un mando redondo que gira donde está** da siempre la misma sombra: `BAKE.gira` le dice a `luz.js` que rehaga solo la luz que recibe él. Era más de la mitad de lo que costaba girarlo.
- **Lo que cambia sin parar y es pequeño** (las centésimas de un cronómetro, una cifra que baila) no estorba al afinado de lo demás: la escena entera se va afinando entre cambio y cambio, y al acabar se pone al día lo que haya cambiado.
- **Las sombras que se pintan en una imagen aparte** avisan de dónde han cambiado: `SOM.zl` (`amp_som.js`) da las partes de la mesa, y `somc.js` cuenta en `textura.__v` las veces que repinta la suya. Si otro módulo pinta una textura que usan los materiales, tiene que sumar uno a su `__v`: la textura es la misma y, si no, nadie se entera.
- **Cuando `luz.js` reparte de nuevo lo que se mueve** (`BAKE.nn` sube) cambian un poco todas las sombras, y se dibuja la escena entera una vez. Si no, se verían los bordes de los trozos.
- **Un cable que se estira, o las ruedas de un panel, que van en una sola malla,** se miran por tramos: solo se rehacen los que se han corrido más de un tercio de punto.

Lo que una práctica puede declarar, si hace falta:

- `malla.userData.cjt`: la caja que la encierra, en sus coordenadas, **cuando su forma la pone el programa de la tarjeta y no los vértices**: un chorro, un destello que siempre da la cara, las trazas del aire, una biela con varias copias. `[x0, y0, z0, x1, y1, z1]` si es siempre la misma; una función que la devuelva si cambia (se pregunta cada vez que cambia la malla o un valor de su material). Hace falta en toda malla con `frustumCulled = false` cuyo programa de vértices haga algo más que poner cada punto en su sitio; con `1` vale la caja de sus vértices. Si falta, no pasa nada malo, pero cada cambio suyo obliga a dibujar la escena entera: `t/cajas_trozos.js` dice cuáles son, y comprueba que las demás caben en su caja.
- `malla.userData.dond = () => [caja, …]`: cuando solo cambia su dibujo (un valor de su material), en qué partes de ella se nota. Para lo grande en lo que cambia poco, como un tablero con los niveles de unos tubos.
- `TROZOS.suave(u, si)`: un uniforme que cambia muy poco toda la imagen (la luz que da un haz, a oscuras). No obliga a rehacerla entera: se pone al día un sexto en cada fotograma. `si()` dice cuándo se nota.
- `TROZOS.no(u)`: un uniforme que se pone al dibujar y depende de la vista.
- `TROZOS.todo = () => true`: mientras lo diga, la imagen entera.

Para comprobarlo: `t/contra_trozos.js` abre la página nueva y la publicada con el mismo encuadre y compara las dos imágenes; `t/pines.js` y `t/vivo_tr.js` tocan mandos, pestañas y botones y comparan la pantalla, con sus recuadros, hecha a trozos y entera, en reposo y en marcha; `t/fino.js` mide cuánto tarda en afinarse la imagen y qué parte del tiempo lo está. `t/rev_trozos.js` toca cada mando, pestaña y botón y compara la imagen hecha a trozos con la entera, en pleno cambio y en reposo; `t/cajas_trozos.js` dibuja cada malla sola y mira si cabe en su caja; `t/motivos.js` cuenta, en cada situación, cuántas veces se dibuja la escena entera y por qué, y `t/quien.js`, qué mallas piden cada trozo; `t/sondeo.js` dice qué se recalcula en cada situación; `t/paso.js`, lo que cuesta cada deslizador, y cuánto es la luz; `t/coste.js`, qué materiales se llevan el tiempo de la escena entera. En una tarjeta de verdad, `t/lab_trozos.js` y `t/lab_coste.js`. En la consola de una página, `__app.AFI.TZ.ver()` cuenta lo que ha pasado (`mot`, por qué se dibujó entera; `por`, la malla que lo pidió), y `TZ.on=false` lo apaga.

La tarjeta calcula de dos en dos puntos lo que cambia un dibujo de uno al siguiente: un trozo tiene que empezar en un punto par, contado desde abajo a la izquierda. Si no, los bordes finos salían distintos que en la imagen entera.

### El programa de cada pieza (`som.js`)

`SOMB` escribe el programa entero, en lugar de parchear el de three.js. Hace las mismas cuentas de luz, cada una una sola vez. En `frag` siguen valiendo `diffuseColor`, `normal`, `roughnessFactor`, `metalnessFactor`, `IR`, `vOP`, `vON`, `vWP`, `bumpN` y `radi`. Para el grano, mejor estas, que leen la textura una o dos veces y no tres:

- `tz(f,o)`: la textura de grano a `f` repeticiones por metro, desplazada `o`.
- `grd(f,o)`: valor y pendiente; `normal=incl(normal,grd(f,o).yz*alto)` da relieve sin escalones.
- `gW`: metros que mide un píxel sobre la pieza. Sirve para no dibujar lo que no se distingue.

`tri`, `bumpG` y `glyph(q,g)` siguen funcionando, y solo pesan en el material que las usa.

### Lo que se ha aprendido midiendo

- Lo caro en una Intel es leer texturas, y después los triángulos más pequeños que un píxel. Las cuentas salen casi gratis.
- `discard` obliga a sombrear antes de comparar la profundidad. La mesa y la pared van las últimas, y lo opaco se ordena de cerca a lejos.
- El panorama se lee en mapas cúbicos de 11 bits por color (`cubDe`): ni arcotangentes ni texturas de 16 bits.
- La frecuencia de la tarjeta cambia tanto de un momento a otro que una medida suelta no dice nada: hay que intercalar la versión nueva con la de antes y quedarse con los mínimos.

- La luz de cada vértice se calcula por rectángulos de píxeles: los puntos (sitio y dirección) van en una imagen, `gF` o `gM`, con el mismo orden que la de la luz, y cada pieza ocupa unas filas. Con `THREE.Points` salía lo mismo, pero el navegador monta un cuadradito por punto: en el portátil, 1,2 ms más por fotograma en `af/rot`, y el arranque, más lento. Quien cambie `B.L.P` o `B.L.N` a mano tiene que llamar a `deforma` (o a `needsUpdate`, como hasta ahora) para que se manden.

### Arranque (`pre.js`, `boot.js`)

- La primera vez que se abre una práctica, el navegador traduce sus programas, uno por material: con ANGLE, de 100 a 400 ms cada uno. `pideProgramas` pide a la vez los de la primera imagen y espera sin bloquear la página; los demás, después, de uno en uno. De unos 3,5 s a 2 en el portátil.
- El navegador guarda cada programa por su texto. Por eso lo que cambia de una práctica a otra (medidas del tablero, radio de un vaso) va en uniformes y no escrito en el programa: así, al pasar de una práctica a otra, dos tercios ya están traducidos. Dos materiales con el mismo texto comparten programa aunque tengan distinto `id`.
- Una función larga llamada varias veces se copia entera cada vez: mejor un bucle con el número de vueltas en una variable (`PINTA` bajó de 700 ms a 120).
- La imagen aparece (`#cv.ya`) cuando ya está calculada la luz de lo que no se mueve.
- `af/t/programas.js` comprueba este camino; en la máquina de pruebas no existe la extensión y, sin eso, no se ejecutaría nunca.

### Vidrio fino, tubos y gotas

En una pieza estrecha la superficie gira mucho dentro de un solo píxel, y si se mira un único punto salen motas y líneas a trozos que tiemblan. `glassMat` promedia el reflejo y el canto en cuatro puntos; el agua en tubos, los chorros y las gotas usan `PINTA`, que calcula el color entero en dos o cuatro puntos. No se ve en una captura con todo quieto, porque ahí la imagen ya está afinada: `af/t/vivo.js` saca las dos.

## Ventanitas

`fitV0` prueba la fila de abajo y la columna de la izquierda y se queda con la que deja el aparato más cerca. En un móvil apaisado, con cuatro recuadros o más, prueba también dos columnas a la izquierda: un montaje alto (Tensión superficial, Temperatura y densidad) sale un tercio más grande que con la fila. No hay que hacer nada.

Si en el recuadro hay una escala, `drawOrtho(..., {e:['y', origen, división, tope]})`: el eje ('x' o 'y'), la altura del cero (m), lo que mide una división (m; 1 mm si no se dice) y cuánto se puede acercar como mucho. Con eso cada división mide un número entero de píxeles y todas las rayas se ven iguales; sin eso, unas salen oscuras y otras casi no se ven.

El recuadro que repite una pantalla que ya se lee en la vista de partida no debe salir: en `af/vib/c.js`, el del contador solo aparece si ahí sus cifras miden menos de 8 puntos de alto (`repite`, en `common/emo_ven.js`, hace lo mismo).

Con `RECU.on=true` (una línea, detrás de los recuadros), cada recuadro de lectura se retira solo cuando lo que enseña ya se ve en el propio aparato casi igual de grande, de frente, sin un panel encima ni una pieza delante; al alejarse o ponerse de lado, vuelve. Los de `drawOrtho` no necesitan nada más (`rep`, en sus opciones: cuánto de frente hay que estar; 0,94 si no se dice). El de una pantalla busca en la escena la malla que lleva la misma `Disp`; si no la hay, `RECU.disp(lienzo, malla plana)`. `node af/t/repite.js _<práctica>` dice cuáles se retiran en cada vista de cerca.

En un móvil estrecho, si la fila de recuadros no cabe, se encoge (`columna(false)`).

El recuadro de una esfera con aguja gira con la aguja: la cámara del recuadro toma como «arriba» la dirección de la aguja, así que la aguja está quieta y lo que pasa es la escala, con los números siempre derechos (`ten/c.js`, «Rueda»). Al revés, con la escala quieta y la aguja saliéndose del recuadro, al profesor le mareaba.

## Una práctica en dos laboratorios

Con `?lab=mecanica` en el enlace, la flecha de la cabecera vuelve a ese laboratorio. Ya está en `boot.js`, para todas.

## Sonido (`son.js` y `s.js`)

Si la carpeta de la práctica tiene `s.js` con una función `sonar(dt)`, entran el sonido y su botón. Solo suena lo que en el laboratorio hace ruido: girar un mando, deslizar una regla o tener encendida una fuente, no. Lo continuo (agua, motores, cuerdas, diapasones) se calcula; los golpes y las teclas pueden ser grabaciones: con `//@@FILE mue.js` en `s.js`, `SON.golpe` usa las de `MUE` cuando tienen ese nombre. `common/flu_mue.py` escribe ese archivo con las que la práctica pide, y no más (boton, bascula, muesca, dial, rele, tope, vidrio, madera, capsula, gota, corcho; todas CC0). Con `gota`, `SON.gota` alterna seis gotas grabadas. `python3 common/flu_mue.py haz <carpeta>` prepara trozos nuevos a partir de grabaciones CC0 (quedan en `common/flu_gra.js`). `sonar` se llama 25 veces por segundo, mira el estado y pone los sonidos.

- `SON.agua(sitio,{metal,fc})`: agua que cae. `set({Q,v,L,a,k})`: caudal en mL/s, velocidad, columna de aire del recipiente (el tono sube al llenarse) y radio de la boca.
- `SON.vaso(sitio)`: un vaso que se llena del grifo (Darcy-Weisbach). `set(caudal en mL/s, velocidad, aire que queda en m, radio en m, fuerza)`. Son trozos de medio segundo de dos grabaciones (`MUE.vaso1`, simosco, Freesound 235555, de vacío a medio; `MUE.vaso2`, Maxyspb, Freesound 414077, de medio a lleno; CC0, tomadas de FSD50K), sacados al azar de donde resonaban como el vaso de la práctica y ajustados a su tono, que sube con el nivel. Las prepara `af/oido/vaso.py` y las empaqueta `common/flu_mue.py largo`. Con `SON.agua` no se notaba que el agua caía en un vaso: el cambio tiene que ser de timbre y de volumen, así que mientras se recoge lo demás baja.
- `SON.motor(sitio,{n,R,lo,hi,am})`: algo que gira o vibra. `set(vueltas por segundo, golpeteo, siseo)`.
- `SON.soplo`, `SON.zumba`, `SON.tonos`: aire, zumbido de armónicos, tonos puros. `SON.roce` (una pieza que se desliza) sigue ahí por las prácticas que lo usan, pero no convence: mejor no ponerlo.
- `SON.cuerda(sitio)`: el zumbido de una cuerda larga que va y viene (Modos normales): el aire que mueve, como el de un ventilador. `set(f, nivel, brillo, U)`, con U la velocidad del vientre (m/s). Un tono grave, √((2f)² + 35²) Hz (44 a 13 Hz, 63 a 26, 211 a 104), con los armónicos apagados por encima de 300 Hz, y aire que late con él, centrado en 50·U Hz. Es el quinto intento: con un tono de 300 Hz parecía un mosquito; con golpes, por flojos que sean, un helicóptero; con la grabación de un abejorro, un insecto volando cerca, y molestaba. No puede temblar ni llevar agudos (el centro, ponderado por el oído, a unos 400 Hz).
- `SON.golpe(cuál,{v,r,pos,t})`: metal, cristal, madera, mesa, goma, plastico, clic, salto, rele, corcho, pitido, dedo. `SON.gota`, `SON.crono`.
- `cam(clave,valor)`: avisa cuando algo cambia.

Volumen: lo que suena todo el rato, entre −36 y −28 LUFS; un chorro, sobre −26; un diapasón o una cuerda, entre −22 y −12; el zumbido grave de la cuerda de Modos normales, sobre −33 en resonancia (−40 en el altavoz de un portátil, que no da los graves). El altavoz se apaga para todas las prácticas a la vez (`ifl:mudo`).

`af/oido/` sirve para revisar los sonidos sin oírlos: `taller.js` los calcula en un momento, `oido.py` dice qué cree que suena un clasificador (YAMNet) y su volumen, y `tex.py` compara la textura con grabaciones reales. Ni el clasificador ni las grabaciones están en el repositorio: el primero sale del paquete npm `@apocaliss92/scrypted-yamnet` (solo el archivo `yamnet.tflite` y su lista de clases) y las segundas, de `github.com/karolpiczak/ESC-50`, que solo se usan para comparar. Van en `/home/claude/w/oido/modelo/` y `/home/claude/w/oido/esc/`, fuera del repositorio.

## Vidrio y agua (`wet.js`, `vas.js`)

- La ventana se refleja sin tapar lo que hay dentro (`sua`).
- Lo que está dentro del agua se declara (`ob`, `obW`) para verlo desplazado por la refracción: ejemplo, el termómetro y el anillo de `af/ten`. **Todo lo opaco que se pueda sumergir hay que declararlo**: sin eso, desaparece bajo el agua o sale encogido en otro sitio. Con `obL`, `uOl` da la altura de abajo de cada pieza (el anillo no llega al fondo).
- Si lo de dentro son piezas rectas quietas, mejor `seg` (ejemplo, la cuba de `af/den`): se dan los extremos, el radio y, si es hueca, el radio de dentro; valen inclinadas. Las opacas llevan un material propio con `opacity:.5` y sin `transparent`: no cambia cómo se ven, pero marca en la imagen dónde están, y así el agua no enseña trozos sueltos ni dobles. Cuesta menos que declararlas con `ob`.
- El agua toma lo que hay detrás de la imagen ya dibujada. Lo que en esa imagen está **delante** del recipiente no puede verse a través de él: la opacidad de la imagen lleva la distancia de cada punto (medio metro desde el recipiente más cercano, en pasos de 2 mm: `uDz` en `som.js`, `lejania` en `wet.js`), y donde lo de delante tapa, se rellena con el color de alrededor (`alre`). Va solo, también con los materiales sueltos de THREE; una calca transparente deja la distancia de lo que tiene debajo. No funciona con `seg`, que usa la opacidad para otra cosa.
- Lo que **atraviesa la pared** del recipiente (un tapón, un tubo, una llave) se declara con `pz: piezas([[[[x,y,z],[eje],longitud,radio,radio del agujero,'#color'],…],…])`, agrupando las que están juntas: el agua lo enseña en su sitio y agrandado. Sin eso se veía fuera de lugar o a trozos. Si una pieza se mueve, se cambia su sitio en la lista (la llave de `af/vis/c.js`); si no está puesta, radio 0 (el tapón de `af/vac/c.js`). No distingue formas: una llave se da como dos o tres cilindros.
- Un recipiente **dentro del fregadero** necesita `SCN.hon`, la profundidad del hueco: a través de él se ven las paredes y el fondo. Sin eso, los rayos pasaban por debajo de la mesa y el vaso salía a trozos (`af/dar`).
- Cerca del borde del recipiente el rizado y el menisco se achican solos: si la superficie sube más que la pared, el agua sale cortada.
- Lo que está **al lado** y se aleja de la cámara (el tablero de `af/dar`) se declara con `tab`: solo se ve si el rayo da en él. Sin eso, los números del tablero salían como motas dentro del depósito.
- `apo:[x,z,y,radio]` y `cf`: la base sobre la que está el recipiente y su color (`cfv`, si se toma de la pantalla: el cuadrado de su tono); con `dif:true`, el fondo no hace de espejo.
- Una escala pegada al recipiente lleva `agua:1`, y el líquido, `esc: esa.tras`: a través del agua se ve al doble de ancho, como en la realidad; una cinta de papel, por detrás, en blanco. `probeta` y `vaso` ya lo hacen.
- `fregadero(x0,x1,z0,z1,hondo,dx,dz,agua)` y `grifoLab(x,z,ángulo)` hacen el fregadero crema de reborde levantado y el grifo de tubo gris con el mando verde en la punta, como los de las mesas del laboratorio. Los usan `af/vac`, `af/vis` y `af/dar`. En `scn.js`, `SCN.hole` abre el hueco en la mesa.
- Lo que hay dentro de un hueco no refleja la ventana: `INOX([x0,x1,z0,z1])`, `GRES([x0,x1,z0,z1])` y `pool(…,{hue:[x0,x1,z0,z1]})` para un fregadero; con un quinto número, la altura de la boca, para una bandeja. Sin eso, el fondo salía blanco mirando a contraluz.
- Una lámina de agua sigue el contorno de su recipiente, también en las esquinas: un rectángulo en una bandeja de esquinas redondeadas asoma por fuera (`PBN` en `af/vis`).
- El líquido guarda su profundidad un milímetro más atrás que la cara de dentro del recipiente, que está en el mismo sitio. Si no, unas caras del vidrio la tapaban y otras no, y el agua salía con rayas verticales.
- Un chorro mira más cerca cuanto más cerca está de su boca: si no, el tubo del que sale aparecía pintado en el agua.
- La vena de un chorro no es un cilindro: su sección oscila al caer con las frecuencias de la tensión superficial, y esos relieves están quietos en el aire (`jet.js`, `uOnd`). Si las ondas viajan con el agua o crecen con el tiempo, acaba en picos.
- La orilla del agua va suavizada en el propio programa (`al`, en `liquidMat`): donde el agua solo ocupa una parte del punto, solo tapa esa parte. Así no hay escalones tampoco mientras algo se mueve.
- En una ventana de medida, la vista no sigue a lo que tiembla: se queda quieta mientras el agua no se aparte más de 1,5 mm (`sigue`, en `af/rot`). Si no, tiemblan la escala y los números en lugar del agua.
- En una ventana de medida no debe colarse nada de lo que está en marcha: chorros, gotas, flechas de la capa naranja. Se ocultan al dibujarla y se devuelven después (`W`, en `af/vac/c.js`).
- Lo que la capa naranja dibuja delante de un tablero opaco no se ve desde detrás (`nf`, en `af/dar/c.js`).
- Mirando a plomo una superficie de agua no hay nada que refractar: en una ventana de medida desde arriba, un disco (`SUP` en `af/vac`).

## Medir sobre el propio aparato (`medc.js`, `cinta.js`)

El profesor no quiere ventanas de medida: les quitan realismo. El calibre, la regla o la cinta salen de la mesa, van hasta la pieza y la cámara se acerca; un recuadro enseña ampliado lo que hay que leer. Al cerrar, todo vuelve a su sitio.

- `const CM=calAqui({...})`, con `cal.js` (si hay calibre) y `medc.js` en `mods`. Las opciones están explicadas al principio de `medc.js`. Hay que llamar a `CM.paso(dt)` en `paso`, a `CM.sync()` al aplicar el estado, y poner `...CM.keys` en `KEYS` y `CM.on?CM.sl():{…}` en `mcSl`.
- Ejemplos: con el calibre, una pieza que se saca a la mesa (`af/arq`, `af/ten`), una boca por dentro (`af/vac`, `af/dar`) o una pieza que no se mueve (`af/ond`); con una regla, `af/dar` y `af/vis`; con la cinta métrica, `af/mod`.
- Si para medir hay que parar o desmontar algo, que se vea por qué: el depósito se vacía por su llave antes de sacar el tubo y se vuelve a llenar al acabar (`saca` en `af/vis`, `para` en `af/dar`, `vacia` en `af/vac`). Se hace deprisa, con la práctica congelada: `D.as` y `D.y` son lo que se ve; `S` no cambia.
- `listo(i)`: cuándo puede salir la pieza. `ok()`: cuándo se puede leer.
- `medirAqui`, en `core.js`, es solo la parte de la cámara, el botón «Cerrar» y el paso atrás, para medir con otra cosa.
- `cinta(par,{L})`: cinta métrica de bolsillo. `ext(e)` saca `e` metros; las rayas no se deforman.

## Vidrio macizo, agua que tiembla y plástico lechoso

- `aguaTubo(…,{n:1.5,bo:radio del agujero})`: tubo capilar de vidrio grueso. Se ve lo de detrás invertido y ampliado, como en una varilla. `af/vis`.
- `liquidMat`: `rl`, lo borroso que sale el reflejo de la sala en una superficie grande que tiembla (3, en la cuba de `af/den`): sin él, las lámparas se reflejan como manchas blancas de borde duro.
- `glassMat`: `vl`, el color del velo tal como se ve (sin él toma el de la mesa, y un plástico blanco salía azul); `rg`, reflejo borroso; `ab`, lo que se ve por dentro. El vaso de `af/arq` es de polipropileno.
- `liquidMat`: `tx`, lo más que cuenta el recorrido para el color. En un depósito ancho visto desde arriba, el agua se ponía verde.
- `paso` puede devolver `'v'`: lo único que se mueve es una vibración pequeña. Entonces se preparan unas cuantas imágenes con `vibra(u)` y se alternan, sin volver a dibujar la escena. Con `vibra.cic`, en segundos, van en orden y fundidas: el rizado del agua de `af/den`.

## Escalas y ventanas de medida

- Una escala dibujada en el material se mide en cada dirección por separado: mirada de lado, un píxel abarca mucho más a lo largo que a lo ancho, y tomando el lado mayor desaparecían rayas y números. En el programa de la pieza, con `fw=max(fwidth(p),vec2(1e-4))`: `tick(p.x, paso, semiancho, fw.x)`, con el tamaño del píxel a través de las rayas (`fw.y` si van en y); `num(q,k,dFdx(p)/H,dFdy(p)/H)*ver(H,fw)`, con las derivadas de `p` y no las de `q`, y `ver` para que la cifra se apague solo cuando ya no cabe ni a lo ancho ni a lo alto. Las rayas que no caben en un píxel quedan en el gris que les toca; ya no hay que apagarlas.

- `escala`: con `xr` en lugar de `xn`, el número acaba siempre a la izquierda de su raya, tenga una cifra o tres. Con `xn` hay que comprobar que la raya larga no lo tacha.
- `num(q,k,dx,dy)`: si la casilla cambia a mitad de una cifra (el nonio), hay que darle `dx` y `dy`; si no, sale una raya clara partiendo la cifra.
- Una pieza que solo se enseña en una ventana de medida se aparca en y = 2,2, **en la capa 3** (`q.layers.set(3)`), y la ventana se dibuja con `mk:9`. En la capa 0 se ve flotando en cuanto se aleja la vista, y en la 1 deja una mancha en la mesa.
- Un cable de red llega hasta el suelo (y = -.648): por detrás de la mesa también se mira.

## Piezas cerradas

- `tube` y `cableAt` cierran sus dos puntas (`conTapas`); una manguera, con `hueca` (parte hueca del radio), enseña el hueco. Con `THREE.TubeGeometry` a secas, por la punta de un gancho se ve que no tiene nada dentro.
- Un torneado que no llega al eje va con `cl:true`, para que tenga también la cara de dentro.
- `THREE.ExtrudeGeometry` es una propia, en `eng.js`, con las mismas opciones que la de la biblioteca. Al matar el canto encoge el contorno de verdad: el tramo que llega a medir cero desaparece y los de al lado se cortan entre sí. Ni rendijas ni lazos en las esquinas más cerradas que el canto; y si el canto no cabe (una pared más fina que él), lo hace más pequeño. `fis_geo.js` y `fai_geo.js` ya no hacen falta (no estorban).
- El tablero con mordazas (`SCN.edge`) tiene su cara de abajo hasta detrás del mueble: mirando desde abajo ya no se ve la pared a través de la mesa.
- `node af/t/reves.js _<práctica>…` encuentra las caras del revés mirando cada pieza desde todos los lados, y `reves1.js` pinta de magenta una vista. Si un sitio sale en una sola vista y con miles de puntos, suele ser la cámara metida en otra pieza.

## Lo que va de un sitio a otro

- `ruta(puntos,u)`: recorrido suave a velocidad constante. Una pieza metida en un taladro o colgada de un gancho sale primero en la dirección en la que está libre, y entra igual.
- Que cada pieza tenga su propio avance (`D.q` en `af/ond`) y no un reloj común: si se elige otra a mitad de camino, sigue desde donde está y nada salta.
- Un cable que va de una pieza que se mueve a otra que no: calcular su trazado entero para varias posiciones y pasar de una a otra (`cables` en `af/mod`). Estirar sus vértices en una sola dirección acaba en un pellizco.
- Lo que depende de algo que se puede cambiar a mitad (la tensión de un hilo que vibra) se calcula en cada paso, no al empezar.

## El cronómetro del laboratorio (`cro.js`)

`cronoP(cronoM(…), {pos, run, marcha, cero})`: el amarillo, con los tres pulsadores vivos. MARCHA/PARO hace lo que mande la práctica; PARCIAL/A CERO congela y suelta la cifra o, parado, la pone a cero; MODO, la hora. En `mods`, `"cro.js", {"en": ["mec_viv.js", "mec_piezas.js"], "da": "cronoM,TEC,HORA"}`; en `paso`, `CR.paso(dt)`; en la pantalla, `CHR.set(CR.txt)`; en `KEYS`, `...CR.keys(vista)`. Al empezar una medida desde el panel, `CR.libre()`. Se prueba con `node af/t/cro.js _<práctica>`.

## Piezas hechas, medidas sobre las fotos del laboratorio

| Archivo | Qué es | Práctica de ejemplo |
|---|---|---|
| `gen.js` | generador de funciones digital, con sus cuatro botones, su mando y sus bornes. El de `af/mod` y `af/fai-cue` es otro (`af/mod/gen_n.js`), el de Física Aplicada a la Ingeniería | `af/fai-rlc` |
| `acu.js` | amplificador de baja frecuencia y contador digital | `af/vib` |
| `caja.js` | caja azul de sobremesa, con la quinta parte de triángulos | `af/vib` |
| `polea.js` | polea con su pinza (la de `af/mod` es la de `fai_vib.js`) | |
| `dinar.js` | dinamómetro de tubo, tumbado, con las medidas del de Física (`fis_apa.js`): se ve como un tubo de metacrilato grueso (reflexión total en los márgenes, línea de la lámpara) y su muelle tiene la constante que marca la escala | `af/vib` |
| `sujeta.js` | nuez gris, pinza universal, mordaza de mesa y base de tonel, con la rosca de sus tornillos | `af/vib` |
| `lampara.js` | lámpara, distribuidor de metacrilato en cruz y fotocélula | `af/vib` |
| `pc.js` | ordenador portátil, con su pantalla en un lienzo | `af/ond` |
| `pano.js` | paño blanco tendido en la mesa | `af/arq` |
| `mano.js`, `mano_d.js` | la mano que pulsa una cuerda | `af/vib` |
| `cro.js` | cronómetro amarillo | `af/vac` |
| `cal.js`, `cinta.js` | calibre, y cinta métrica | `af/vac`, `af/mod` |
| `vas.js` | vaso, probeta, fregadero, grifo, mangueras | `af/dar` |

Cada archivo explica al principio cómo se usa.

## Manejo

- Al alejar la vista, la cámara no pasa de 1,4 veces la distancia de la vista inicial (`LEJ`), y desde ahí la vista vuelve a centrarse en el montaje: ya no se pierde como una maqueta en medio de la sala.
- El aviso de volver a empezar tapa también el panel de mandos.

- Las ventanitas se agrandan y se vuelven a dejar como estaban con doble clic (dos toques en el móvil). El puntero lo dice: la lupa con el signo más, y con el signo menos cuando ya está agrandada (`.gra`, en `css.html`). La agrandada se coloca donde no tapa la cabecera del panel ni «Cerrar» (`sitio()`, en `core.js`).
- El doble clic acerca la vista donde no hay nada que pulsar. Una pieza con `tap` es un mando: dos pulsaciones seguidas son dos pulsaciones y la vista no se mueve. Lo que no sigue la regla, al final del `c.js`, con `dclPon({clave: v})`, que escribe `KEYS[clave].dcl`: `1`, o una función del punto tocado que diga que sí, donde sí acerca (la carcasa de un aparato de una pieza, la esfera que ya está puesta); `0`, un mando que solo se arrastra. Con el dedo, un mando de menos de 30 puntos en la vista general sí se acerca con el doble toque. Prueba: `node t/dcl.js página.html` (`DEDO=1`, `VER=1`, `SOLO=claves`).
- `KEYS[k].des:1`, en las piezas en las que el doble clic acerca (`dcl`) aunque respondan a un toque: solo acerca la vista. Sus dos toques se deshacen y se recorre el tiempo que ha pasado, así que una medida en marcha sigue igual. Hace falta en todo lo que con un toque empieza o para algo (cronómetro, vaso, probeta, grifo). `S` y `D` solo pueden llevar números, textos y listas.
- `KEYS[k].mar:1`, en lo que se arrastra y es fino o pequeño (una varilla, un gancho, una pesa): se coge también un poco al lado, a 18 puntos con el ratón y a 28 con el dedo, sea cual sea el zoom, y el puntero ya cambia ahí a la mano (`junto`, en `core.js`). `mar:.6`, un margen menor; `mar:()=>…`, si solo vale a veces (la esfera que cuelga, no las del paño). Manda siempre lo que haya justo debajo, si se arrastra; un toque sin mover sigue siendo de lo que hay debajo; y no se coge nada que esté tapado. Con `porGesto` (`common/gesto.js`), que solo recoge un gesto de arriba abajo, girar la vista sigue siendo igual de fácil. Para ver qué zona queda, en una copia de la página, un punto cada 5 píxeles y `pick` y `junto` en cada uno.
- Un conmutador deslizante (un botón que corre por una ranura y se queda en uno de sus sitios) se coge y se arrastra: `Object.assign(KEYS[k], desliza({P, F, h, r, bot, x, pinta, i, pon, suelta, va}))`, de `common/desliza.js`, que va en `mods`. Va con el puntero y encaja en cada sitio; un clic lo lleva al sitio, o al rótulo, que se toca. La ranura lleva su zona (`ranuraG`), en la cara del panel, y el botón otra, que se mueve con él. Ejemplos: los siete de `mec_osc.js` y, en los aparatos de Electromagnetismo, las piezas `pal` de `emo_viv.js`. Prueba: `node t/desliza.js página.html` (`DEDO=1`, con el dedo).
- Un clic coge lo primero que se ve: no cuentan las piezas con `visible=false`, propias o de su grupo, ni lo que queda detrás de la mesa (`toca`, en `core.js`). Una zona invisible para coger mejor algo pequeño va con `visible:false` en el **material**, no en la pieza. Los recipientes llevan `zonaV(grupo, clave, radio, y0, y1, x, z)` (`vas.js`): el doble clic en el vidrio acerca la vista, pero si dentro hay algo que se pueda tocar, gana lo de dentro.
- La disposición de los recuadros (fila o columna) y del panel se elige al abrir y ya no cambia, salvo que otra deje el montaje un 12 % más grande (`DISP`).

## Pruebas

- Encuadre: de las piezas grandes, además de vértices salteados, cuentan los que más sobresalen en 60 direcciones (`DIRF`, en `fit.js`); antes, el canto de un disco se podía meter bajo el panel.
- Encuadre: `SCN.cen:1` centra el montaje en todo el hueco libre aunque sea mucho más alto que él (un montaje apaisado en un móvil en vertical). Sin él, solo se corrige hasta media altura del montaje.
- `bash af/t/sintaxis.sh [práctica…]`: monta las prácticas (todas, si no se dice cuáles) y comprueba que ningún nombre del motor choca con uno suyo. Pasarla antes de subir un cambio del motor.
- `node af/t/revista.js <práctica>` y `python3 af/t/revista.py <práctica> hoja.png 3 0 12`: la práctica desde todos los lados y de cerca.
- `bash af/f/corre.sh <práctica>`: ninguna pieza cruza a otra, flota ni vuelca. Los nombres de las piezas llevan el número de línea de `a.js` (contando dentro lo que entra con `//@@FILE`): si se añade una línea, las justificaciones de `af/f/<práctica>.json` dejan de casar; `corre_lineas.py` las corre.
- `node af/t/<práctica>_beh.js`: se comporta como debe.
- `NOSON=1` monta la página sin sonido. En las pruebas, `window.__draw=false` no dibuja y `__frz` congela la física.
- `node af/t/tra.js <página> "A.diap(5)" /tmp/x az el dist x y z t0 dt n`: fotogramas de un movimiento. `vista.js`, lo mismo con un estado y varios puntos de vista; `hoja.py /tmp/x 3 640` los junta.
- `node af/t/mat.js <práctica…>`: cada estado (también los extremos) desde cinco lados. Un anillo que desaparecía bajo el agua solo se veía con la jeringuilla vacía y desde arriba.
- `node af/t/vuelta.js _<práctica>…` y `python3 af/t/vuelta.py _<práctica>`: diez vistas alrededor, bien encuadradas. `lejos.js`, piezas aparcadas a la vista. `ventanas.js`, las ventanas de medida a tamaño real.
- `node af/t/med.js <práctica>`: hace la medida completa (`<práctica>_med.js`) y escribe los resultados.
- `node af/t/cab.js <práctica…>`: cables que se atraviesan entre sí o a sí mismos.
- `vivo.js` y `vivo.py`, la imagen en movimiento frente a la afinada; `recuadros.js`, los recuadros a su tamaño; `tiembla.js`, qué cambia de un fotograma al siguiente; `encuadre.js`, la vista de partida en varios tamaños; `programas.js`, el arranque.
- Para comprobar un movimiento entero con `corre.sh`, añadir de momento a `estados` un estado cada 70 ms.
- `node af/t/fin.js <práctica…>`: lleva cada proceso hasta el final (el depósito se vacía y el chorro se acaba, el vaso se llena y rebosa, el motor se para) y comprueba que todo queda como debe. `F=1` guarda imágenes en `/tmp/fin`.
- `node af/t/mono.js _<práctica>…` (desde `af/t`): un alumno que toca todo al azar; con `FOTOS=/tmp/mm`, guarda imágenes. `N`, cuántas acciones; `SEM`, semillas.
- `node af/t/ventanas2.js salida <práctica…>`: las ventanas de medida con el agua corriendo y la capa naranja puesta.
- `SEM=3 N=9 node af/t/azar.js /tmp/az <práctica…>` y `python3 af/t/azar.py /tmp/az <práctica…>`: piezas al azar, de cerca y desde cualquier lado, con la práctica en estados al azar.
- `node af/t/barras.js <práctica…>`: barras de desplazamiento de más, en siete tamaños de ventana.
- El primer plano de un aparato (doble clic) no puede poner la cámara dentro del recorrido de algo que gira: en `af/rot`, el del cronómetro quedaba dentro de la celda.
- `node af/t/igual.js <práctica…> | python3 af/t/igual.py`: compara la versión de trabajo (`_<práctica>.html`) con otra de referencia (`_base_<práctica>.html`), punto por punto.
- `node af/t/cerca.js /tmp/ce _<práctica>` y `python3 af/t/hoja.py`: doble clic en cada aparato desde la vista inicial y una imagen de cada primer plano. `oculta.js`: clics que tocan algo que no se ve. `doble.js`: un doble clic a mitad de medida no la cambia (la lista de piezas va en el propio archivo). `dosdobles.js _<práctica>[:claves]`: el segundo doble clic devuelve a la vista de antes.
- `bash af/pub1.sh <práctica> <página sin .html> "mensaje"`: sube las fuentes a `taller`, monta con lo último de todos, mira la consola de la página y, solo si sale «bien», publica. Si otro puesto se adelanta, vuelve a intentarlo.

## Ayuda (`common/tfe_ayu.js` y `ayt.js`)

El módulo es de Termodinámica y se usa tal cual; `ayt.js` va justo antes en `mods` y añade lo que hacía falta aquí:

- Un aparato entero (los de `AP`) también puede tener varios textos, con `i`, como sus partes. El módulo solo lo hace en las partes: sin esto, la cuerda de cobre salía descrita como la de constantán.
- `AYT.huso(n, r, en, f)`: la zona que barre un hilo que vibra, para que el aro rodee el huso entero y no una posición (`mod/ayu.js` y `vib/ayu.js`).
- Al pulsar el botón naranja, el aro se rehace.
- `ayuda({R:{Fiel:'fie',…},AP:…})`: al señalar un recuadro de lectura (por el principio de su rótulo), el aro rodea en la escena lo que el recuadro amplía y el texto dice para qué sirve. El texto evita tapar ese recuadro si hay otro sitio.
- Con el dedo, el primer toque en lo que se arrastra (un mando, la rueda de un dinamómetro) solo lo explica; arrastrarlo sí lo mueve. Lo que actúa nada más tocarlo (un botón de mantener pulsado) empieza su `grab` con `if(AYT.primero(e))return null`.

Comprobar siempre la ayuda también con el botón naranja puesto (`node ayuda.js <práctica> … --naranja`, en `tfe-banco`) y con cada opción elegida (el otro líquido, el otro hilo, los otros dinamómetros).

## La línea de autoría (`common/autoria.html`)

No se ve en la web del grupo; solo sale si la página se abre desde otra. Las que se montan con `build.py` la llevan ya. A las demás se la pone `python3 af/common/autoria.py` (se puede repetir las veces que se quiera; conviene pasarla cuando alguien añade páginas).
