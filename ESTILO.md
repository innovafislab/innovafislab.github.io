# Cómo son las simulaciones: distribución, mandos y criterios

Todas las simulaciones de la web siguen el mismo patrón. Quien haga una nueva copia este patrón, no inventa otro. El motor del taller (`af/common/`) ya lo trae resuelto casi todo; aquí está el porqué y lo que hay que vigilar.

## Simulaciones de referencia

Ábrelas y úsalas antes de empezar, en ventana grande y en tamaño de móvil. Hay capturas en `referencias/`.

| Para fijarse en | Simulación (archivo en `main`) | Código en el taller |
|---|---|---|
| Aparatos eléctricos, cables, osciloscopio, lecturas en recuadros | Vibración de cuerdas (`app-flu-vibracion-cuerdas.html`) | `af/vib` |
| Piezas sueltas, agua, calibre, elegir una pieza u otra | Principio de Arquímedes (`app-flu-arquimedes.html`) | `af/arq` |
| Muchos mandos en poco sitio, líquidos, termómetro | Tensión superficial (`app-flu-tension-superficial.html`) | `af/ten` |
| Dos partes en la misma práctica, portátil con programa | Ondas sonoras acopladas (`app-flu-ondas-sonoras.html`) | `af/ond` |
| Montar un circuito a mano, polímetros, ventanita del esquema, rótulos en la mesa | Ley de Ohm (`app-amp-ley-ohm-3d.html`) | no |
| Calidad de los objetos y botones de visualización | Borrador cuántico (`app-cua-borrador-cuantico.html`) | no |
| Fuentes, polímetros y bobinas | Inducción, Campo magnético, Resistencia interna, Condensador (`app-amp-*.html`) | no |

De las que no están en el taller se puede leer el código en el propio HTML.

## Pantalla grande (portátil)

- Cabecera de una línea: flecha de volver, título, partes y, justo detrás, «Encuesta»; a la derecha, «Ficha» y «Ocultar guía rápida» (el profesor, 29 dic 2026: «Encuesta», «en la parte izquierda», «a la derecha de eso, cuando se acabe»). La ficha es el documento de la práctica: su botón va relleno; la guía es un atajo, y el suyo, en blanco (en el móvil, «Guía / rápida» en dos líneas). Las partes, con números arábigos: «Parte 1: tiempo». Si cada parte tiene su ficha, son prácticas distintas y el alumno hace solo una: el botón dice «Ficha P1» o «Ficha P2», según la pestaña, y el aviso que abre la guía lo explica. Rótulos y aviso los pone `lib/ficha.js` (común a todas; se hace con `af/common/ficha_base.js` y `af/common/ficha.py`): la página sigue escribiendo «Ocultar guía». «Ficha» enseña la ficha de la práctica en el sitio de la guía (`lib/ficha.js`, común a todas; 27 dic 2026). Si la práctica tiene partes, sus pestañas van en la cabecera, y la cabecera no se mueve al cambiar de pestaña. Se comprueba con `node af/t/cabecera.js página…`, en español y en inglés. En un móvil estrecho, si los nombres de las partes no caben en una línea, cada pestaña lleva el número y, debajo, el nombre (`emo_tab.js` y `emo_css.html`): no se acorta la que no está elegida, porque así cambiaban de ancho al pasar de una a otra.
- La escena ocupa todo lo que queda a la izquierda de la guía. La guía, siempre con el mismo ancho en todas las simulaciones, se puede ocultar.
- Arriba a la izquierda de la escena, en este orden: «Vista inicial», el botón naranja de visualización y el de reinicio (↺).
- Debajo de «Vista inicial», el botón de pantalla completa: un cuadrado con las cuatro esquinas y, dentro, una cruz para volver a la pantalla que se tenía. Lo pone `lib/pantalla.js`, común a todas (el original, `af/common/pantalla.js`), y sale también en el móvil de pie; tumbado no, porque ahí la página ya se pone sola a pantalla completa. Lo que una práctica ponga arriba a la izquierda empieza debajo de él, en `top:var(--pcy)`; las lecturas en columna (`.pin.lect.col`, `.vsi` y `.vis`) ya lo hacen solas, y el encuadre le deja libre su esquina. A pantalla completa solo se añaden, en la esquina de arriba a la derecha, dos símbolos del tamaño de la cruz, el de Word (la ficha) y el de la guía, sin texto ni títulos: «no quiero que añadas nada más, porque si no se pierde inmersión». Al pulsar uno, su panel sale a la derecha, con el ancho de siempre, y la simulación se queda con el resto (en el móvil, encima, como la guía); el que se está viendo va en azul, y al pulsarlo otra vez se cierra. Los pone el mismo archivo. Los mandos, si van arriba, bajan solos 38 px. Lo que una práctica ponga debajo de los mandos baja con ellos: `top:calc(110px + var(--pdm,0px))`; y lo que ponga en esa esquina en el móvil empieza debajo de los símbolos: `top:max(50px,var(--pdy,0px))`. Las dos variables solo valen algo a pantalla completa. Ahí el montaje tiene que salir igual de grande que sin los símbolos.
- Los mandos van en un panel pequeño dentro de la escena, en el rincón donde menos estorbe: 268 px de ancho, agrupados, sin título. Para hacerle sitio se desplaza el encuadre; nunca se achica el montaje.
- Los recuadros de lectura son ampliaciones de lo que hay que leer (regla, dinamómetro, termómetro) y pantallas de los aparatos, cada uno con su rótulo corto y su unidad. Si el montaje es ancho, van en fila abajo a la izquierda; si es alto, en columna en el lado izquierdo, para que el aparato se vea más cerca (pedido de Rubén, 23 dic 2026). Se amplían a su vez con la rueda o con dos dedos.
- También lleva recuadro lo que no se lee, pero hay que mirar de cerca para hacer bien la medida: en los dos Arquímedes, el vaso, para ver cómo entra la esfera en el agua y si la cubre del todo. En el de Acústica y Fluidos se quitó el 24 de diciembre de 2026, el profesor lo echó en falta en el móvil el 28 y ha vuelto. En el móvil de pie, si junto al montaje queda un hueco sobre el fondo, el recuadro va ahí, suelto (`zone:false`, `#pinV` en `af/arq`), y el montaje no se hace más pequeño.
- Nada tapa el montaje en la vista inicial: ni botones, ni panel, ni recuadros.

## Móvil en vertical

- Arriba la cabecera, después la escena (la mayor parte de la pantalla) y debajo solo los mandos, lo más compactos posible: deslizadores en una línea, botones en una o dos filas. Todo a la vista, sin tener que desplazarse.
- La guía se abre con su botón y tapa la escena; «atrás» vuelve primero al experimento y solo desde ahí sale de la práctica.
- El montaje se coloca para esta forma: si hace falta, las piezas cambian de sitio (como en `af/ond`, con `LAY`) para llenar la altura. No vale la misma vista horizontal en pequeño.
- Cada dial que se gira con el ratón tiene además su deslizador, porque con el dedo es difícil.
- Lo que se arrastra con el dedo va por encima del dedo, para que se vea dónde se suelta.

## Móvil en horizontal

- Los mandos pasan solos a una columna estrecha a la derecha. La escena llena el alto de la pantalla.

## Vista inicial

- Cercana, con el montaje lo más grande posible y sin cortar ningún aparato; la mesa sí se puede cortar. En perspectiva, de 20° a 40° de altura. Nunca desde arriba.
- Se comprueba mirándola en 1500×900, 1280×720, 430×860, 393×714 y 860×400.
- La escena no se reescala ni se reencuadra sola durante el experimento.

## Cámara y gestos

- Arrastrar gira; rueda o dos dedos acercan hacia el punto donde está el puntero o los dedos; dos dedos o botón derecho desplazan. Al girar con zoom, se gira alrededor del objeto que se mira.
- Doble clic en un aparato, donde no haya nada que pulsar ni girar, lo acerca; otro doble clic vuelve a la vista anterior. Dos pulsaciones seguidas en una tecla o en un mando son dos pulsaciones y no mueven la vista.
- La rueda del ratón hace zoom siempre, también encima de un mando. Rubén lo pidió para todo Acústica y Fluidos el 23 de diciembre de 2026 por la tarde («quieres hacer zoom sobre algo y en vez de hacer zoom estás moviendo el dial»). El 25 de diciembre lo pidió para todas las prácticas y todos los aparatos: «el scroll del ratón nunca debe mover los diales de los aparatos o multímetros». Los diales solo se mueven pinchando y arrastrando, con el ratón o con el dedo. En los bloques publicados antes con la rueda en los mandos, se quita.
- Un dial se mueve con su deslizador, arrastrándolo o tocando un número de su escala.
- Un conmutador deslizante de un aparato se coge por su botón y se arrastra de un sitio a otro, sin que la vista gire (29 de diciembre de 2026: «pincho con el ratón sobre el deslizador y lo intento deslizar hacia abajo y lo que hace es rotar en vez de bajarlo […] tengo que pinchar siempre sobre la misma zona, aunque el deslizador esté abajo»). Un clic en otro sitio de la ranura, o en su rótulo, lo lleva allí. Es `common/desliza.js`.
- Lo que se arrastra y es fino o pequeño (el brazo del que cuelga un dinamómetro, su gancho, una pesa) se coge también un poco por encima, por debajo y al lado, con el ratón y con el dedo: «si uno no lo hace justo en el gancho, no baja» (28 de diciembre de 2026). Es `mar:1` en `KEYS`; cómo funciona, en `af/motor/LEEME.md` («Manejo»).
- Tocar un cable por cualquier punto coge uno de sus extremos.

## Mandos

- Deslizadores: pista muy fina y oscura, botón redondo claro. A los lados, «−» y «+» como serigrafiados, sin aspecto de botón. Son continuos: el alumno elige la medida. Los hace `mcSl`.
- Selector de parte o de pieza: fila de segmentos unidos, el elegido en oscuro (`mcTabs`).
- Acción principal: un solo botón azul oscuro, a todo el ancho, con su icono («Pulsar el hilo», «Recoger agua»). Tiene que saberse cuál pulsar sin entender el idioma (`mcActs` con `go:true`).
- Acciones secundarias (medir, vaciar): botones claros.
- El botón naranja muestra lo que no se ve: corrientes, campos, fuerzas, o la cámara lenta. Apagado al abrir, sin leyendas ni textos al pulsarlo. Los campos se dibujan quietos (uno alterno oscila) y solo se mueven las corrientes. Capa sutil, visible desde cualquier lado. Si el rótulo es largo, en dos líneas.
- Nada cambia de tamaño ni se mueve al usarlo: un texto que cambia no salta de renglón ni desplaza la imagen. En el móvil, si el panel encoge, la escena crece y todo salta. Por eso, al pasar a medir, la fila que no toca no se quita: se queda en su sitio, apagada (`apaga(fila, cuándo)`, en `common/pan_fijo.js`; los botones de `mcActs`, con `off`), y las filas que se sustituyen miden lo mismo. El botón con un rótulo que cambia guarda el sitio del más largo (`<span data-l="Seguir" data-e="Freeze">Parar</span>`, en el mismo archivo). Se comprueba con `node af/t/botones.js página…`, que pulsa todos los botones en todas las partes.

## Lecturas y medidas

- Es un gemelo de la práctica real: solo lo que se ve en el laboratorio. Sin gráficas que no existan en el experimento.
- Lo que se lee, se lee en el aparato, con la precisión que tiene ese aparato: una regla con medios milímetros no da 34,59 cm. Nada escrito dos veces.
- Todo aparato indica sus unidades, sin tapar la graduación.
- Lo que no se mide o es engorroso (masas, diámetros pequeños) se da como dato con su error, en la guía.
- Valores reales con su dispersión: piezas iguales con pequeñas diferencias, ruido y rozamiento como en el laboratorio. Cada sesión, un montaje algo distinto.
- Con esas medidas, el alumno tiene que llegar al resultado de la ficha dentro del error.
- Coma decimal; unidades del sistema internacional; la unidad imaginaria, i.

## Al abrir y al volver

- Al abrirla, todo está ya montado, encendido y midiendo algo. No hay que encender ni ajustar nada antes.
- Al salir y volver a entrar en la misma sesión se conserva lo último. Al actualizar la página en el navegador, la práctica empieza de cero, como con ↺, con los mismos aparatos. El profesor, 29 dic 2026, del Motor de Stirling, que se abría ya calibrado: «si me salgo para atrás y vuelvo a entrar vale, pero si le doy al botón de arriba del explorador de actualizar […] sí debería volver a empezar». Lo hace `sesIni` (`core.js`), sin poner nada en la práctica, y se comprueba con `node af/t/sesion.js página.html`.

## Luz, fluidez y sonido

- Luz de día y colores limpios. Nada de tono gris ni de niebla: cada aparato tiene que distinguirse de la mesa y de la pared de un vistazo, también el calibre.
- Fluida en un portátil normal, sin tarjeta gráfica. La sombra de lo que se mueve va con la pieza, nunca detrás. Al parar, la imagen queda nítida y no se vuelve a desenfocar, sobre todo números y escalas.
- Sonidos que salgan de lo que ocurre: un motor suena más agudo si gira más deprisa, un chorro según su caudal, una gota cuando cae. Discretos, con un altavoz para quitarlos.
- Los tres están resueltos en `af/motor/`.

## Aparatos y montaje

- Forma, bornes, mandos y conexiones, los del montaje real de la ficha. Sin marcas. Rótulos en español.
- Cables cortos y directos, con curvas suaves, de colores distintos por circuito (rojo, azul, amarillo, negro), con las clavijas metidas en su borne. Ninguno atraviesa nada.
- Junto a cada polímetro, un rótulo en la mesa, como grabado, que diga qué mide.
- Lo blanco es blanco, no gris. Los dígitos de siete segmentos, bien ensamblados.
- Materiales con vida: grano, roces, cantos gastados, reflejos. También por detrás: tapa, tornillos, rejilla, placa y cable de red.
- Cada efecto sale de su causa: una barrera cuenta solo si algo corta el haz; si cae agua de una manguera, la manguera la lleva dentro.
- Lo que se mueve se nota que se mueve: una correa corre, un eje gira, un indicador tiembla.

## Guía

Es una guía rápida para hacer la práctica, no otra ficha. El profesor, el 28 dic 2026: «una guía rápida, como al grano para hacer la práctica […] con la idea, las fórmulas, las tablas que hay que rellenar, si hay algún error que haya que nombrar […]. Ya si el alumno quiere desarrollar más, que se vaya a la ficha».

Los apartados son siempre los mismos y en este orden: Objetivo, El experimento, Fundamento, Qué hacer, Tabla, Datos y errores, Vista. Modelos: `af/fis-cai/guia.html` (una parte) y `af/emo-ind/guia.html` (varias). Longitud: de 200 a 350 palabras a la vista en cada parte.

- **Objetivo.** Una frase, y si hay partes, una por parte: qué se mide y a partir de qué.
- **El experimento.** Justo después del objetivo: un dibujo pequeño que se mueve y uno o dos párrafos. El profesor: «yo tengo que salir del primer párrafo sabiendo qué es el efecto». El dibujo no es el montaje: enseña lo que pasa y por qué, en dos, tres o cuatro casos seguidos, cada uno con una frase corta (dos renglones) y con los nombres y símbolos escritos en el propio dibujo, los de la ficha. Las frases van debajo, todas a la vista y quietas (el profesor, 30 dic 2026: «a veces es un poco estresante porque […] se pasa muy rápido el texto […] al final son 4 o 5 frases y ya cada uno que lo lea a su ritmo»), así que seguidas tienen que leerse como un texto; una rayita a la izquierda marca la del caso que se ve. Una flecha o un rótulo nunca van sobre un relleno de un tono fuerte (la del empuje, azul sobre una esfera verde, no se veía): el cuerpo, claro (`MT` en `esq.py`) o hueco, y si no hay más remedio, con halo (`HA`). El texto no repite lo que ya cuenta el dibujo. Da dos vueltas y se queda quieto en el último caso, que tiene que valer de esquema; una flechita lo repite. Sin transitorios ni nada que no se mida, con los objetos en el orden y con los colores de la mesa, y colores suaves. Cómo se hace, en `BLOQUES.md`.
  **Que se sepa siempre de qué se habla.** El profesor, el 30 dic 2026, del dibujo de Efecto Hall: «¿a qué bordes te refieres? […] Pones flechas […] que no se sabe lo que es […] coger colores que se identifiquen con el propio experimento, que no se repitan entre sí». Lo que se nombra en una frase se dice cuál es y dónde está («el borde superior de la hoja»), y ese nombre sale escrito en el dibujo. Toda flecha, carga, borde o raya lleva su símbolo o su nombre. Cada magnitud, de un solo color, que no se use para otra cosa en ese dibujo, y el mismo que tiene en la mesa o en la capa de lo que no se ve. Un mismo objeto se llama siempre igual, en el dibujo, en el texto, en la ayuda y en los mandos. Y sin alargar: se cambian unas palabras por otras. **Nada se pisa en ningún momento de la animación**, no solo en la imagen final: ni una flecha, una carga o una pieza que se mueve pasa por encima de un rótulo, ni una flecha por encima de otra de distinto color (en Efecto Hall, las del campo se apartan al paso de la carga que lleva las fuerzas). `python3 af/t/dib_ligeras.py web`, y después `node af/t/dib_cruza.js es|en páginas…` busca los cruces en toda la animación y `node af/t/dib_casos.js` saca las imágenes para mirarlas; las 77 guías tardan un minuto. Modelo: `af/esq/emo_hal.py`.
- **Fundamento.** La ley, su ecuación y qué es cada símbolo. Sin deducciones ni nada que ya cuente la ficha y no haga falta para medir. Una ecuación por línea, con aire, en KaTeX; en español, sen y tg. **Los símbolos, en lista** (el profesor, 30 dic 2026: «mejor que poner un texto debajo de lo que es cada cosa […] μ₀, dos puntos, lo que es; debajo, n₂, lo que es […] muy esquemático […] más rápido de ver»). Primero, una frase corta que dice qué pasa, sin nombrar los símbolos; después, la ecuación; y debajo, la lista de los suyos, uno por renglón, en letra algo menor, en dos columnas si son más de cinco y caben. La lista de la ecuación principal los lleva todos, también el de la izquierda del igual; la de las demás, solo los nuevos. Lo que es cada cosa se dice en pocas palabras y sin artículo («espiras de la bobina secundaria»). Detrás de lo que se quiere medir, y solo de eso, «(objetivo de la práctica)», en cada parte lo suyo. Nada de «donde *n*₁ son…, y *f*, la…» detrás de una ecuación. La escribe `python3 af/common/ley.py`, en los dos idiomas, y `node af/t/ley.js página.html` mira que quede bien. Modelo: `af/amp-ind/guia.html`.
- **Qué hacer.** Un párrafo con el estado de partida («Al abrir, …») y, después, los pasos numerados (`<b>1. Mide las tensiones.</b>`), en orden y sin saltos, con el porqué de cada uno cuando no salta a la vista. El profesor, el 28 dic 2026: «yo sigo las instrucciones, pero no sé qué estoy haciendo». Lo que se dice que hay al abrir tiene que ser lo que hay. El mismo procedimiento, intervalo, pasos y repeticiones que la ficha, nombrando los botones tal como están escritos. Acaba en qué se representa, qué recta se ajusta y qué se obtiene, sin decir cómo sale de la pendiente o de la ordenada: eso lo deduce el alumno.
- **Tabla.** Las columnas de la ficha, con su unidad y «± ε» donde haga falta, y solo las filas primera, «…» y última. Las lecturas repetidas, «3 veces». Al lado del título, `<small class="rw">(rellenar en Word)</small>`, tal cual: `lib/ficha.js` lo convierte en un enlace, «rellenar en el Word de la ficha», que abre la ficha por esa misma tabla. La encuentra por los símbolos de la cabecera, así que tienen que ser los de la ficha.
- **Datos y errores.** Los datos que el alumno no puede medir, con su error, y algún aviso si hace falta. El error de cada medida no se dice, porque lo deduce él, y tampoco se le hacen las gráficas ni los ajustes. El profesor, el 28 dic 2026: «una cosa es explicarle para los alumnos y otra es que tú les hagas la práctica». Se admiten las gráficas que explican algo, las de la ficha y las pantallas de los aparatos. En los polímetros se dice «alcance».
- **Vista.** La frase común («Arrastra para girar, usa la rueda o dos dedos para acercar y haz doble clic en un aparato para verlo de cerca. ↺ lo deja todo como al abrir.») y, solo si hace falta, un aviso de manejo o de seguridad.
- Texto seguido, sin viñetas ni guiones largos para incisos. Frases sencillas y completas. La versión inglesa dice lo mismo, frase por frase, con los botones como salen en inglés.

## Mostrar ayuda

Con el botón encendido, lo que se señala queda rodeado por un aro y un recuadro dice qué papel tiene en la práctica. Cómo se pone y cómo se comprueba: `af/common/tfe_ayu.md`.

- Primero, para qué sirve en esa práctica; cómo es por dentro, solo si explica algo del experimento. Lo evidente (un cable, un soporte, la mesa) no lleva texto.
- Cada frase tiene que ser verdad y tener sentido dicha en clase: primero, lo que esa cosa hace físicamente; después, cómo se aprovecha en la práctica. Así, una resistencia «se opone al paso de la corriente» y, «como el osciloscopio solo mide tensiones, se mide la de la resistencia y se divide entre *R*»; no «sirve para ver la corriente». Sin aparatos que «ven», «notan», «piden» o «mandan», y sin frases a medias («Para *R*.»). El profesor, el 28 dic 2026: «Imagínate que voy a clase y digo […] ¿para qué sirve una resistencia? Para ver la corriente. […] Ese tipo de frases, cuidado».
- Cada botón, mando, piloto, interruptor y borne de un aparato lleva el suyo, se use o no. El profesor, el 28 dic 2026: «todos los botones de los aparatos estar explicados y saber su función cuál es». Si no se usa, se dice.
- Todo texto dice para qué está esa pieza en el experimento, no solo qué es. El profesor, el 29 dic 2026, de los condensadores de Inductancia: «no dices por qué se ponen unos condensadores, para qué sirven […] el alumno tiene que saber no solo que algo es un solenoide, sino cuál es su función en la práctica».
- El mismo mando dice lo mismo en todos los bloques: `common/ayu_gen.js`.
- Cada deslizador, casilla y botón del panel lleva también el suyo, que dice qué se cambia con él y para qué. Va en `AYU.pan([…])`, al final de `ayu.js` (el formato, en `af/common/tfe_ayu.md`). El profesor, el 28 dic 2026: «el mostrar ayuda debería también coger a los sliders que pongo ahí abajo e incluso a las casillas. Si yo lo selecciono, me debería indicar qué estoy haciendo». Se busca por el rótulo: si a un mando se le cambia el nombre, hay que cambiarlo también ahí.
- Cada recuadro se lee solo, sin haber leído los demás. Lo que nombra y no es lo señalado se dice qué es y dónde está la primera vez; los símbolos, también. El profesor, el 30 dic 2026, de «Mide *I*, la corriente que recorre la hoja»: «¿qué hoja? […] ¿Cuánto te cuesta poner la hoja de zinc? Situada dentro del campo magnético». Nada de «la primera serie» ni «el otro mando»: se dice qué se está cambiando y qué mando es.
- Hasta unos 240 caracteres, en frases cortas y sin guiones largos, en español y en inglés.
- Sin dos puntos, salvo que hagan falta de verdad. El profesor, el 28 dic 2026: «esto es muy de IA, evita los 2 puntos». La segunda mitad va con «porque», «así que», «que» o «y», o en otra frase, y así se ve qué relación tiene con la primera. `node af/t/dospuntos.js` dice cuáles quedan. Lo mismo vale para las guías.

## En la web

- La tarjeta de la práctica lleva una captura real de su simulación, recortada cerca de lo que la identifica, en claro y en oscuro, con la ecuación fundamental encima.
- Las simulaciones funcionan también en modo oscuro.
- Las fichas de los profesores no se tocan. Las rúbricas no se publican.
