# Las manos que cambian piezas (Cuántica)

`common/cua_manos.js` (`MANOS`) dibuja una o varias manos, cada una con las posturas que trae el archivo de datos de la práctica (`CUMH`):

- `common/cua_manoz_d.js`, Efecto Zeeman: la mano izquierda pone y quita el polarizador, cogido por el vástago (`cua-zee/pol.js`).
- `common/cua_manoh_d.js`, Series espectrales: las dos manos cambian el tubo (`cua-hid/cam.js`).

La malla de partida, sus pesos y el tono medio de la piel son de MakeHuman, de dominio público (CC0). Lo demás está calculado aquí.

## Lo primero: qué puede hacer un brazo

Una mano con cinco dedos bien hechos sigue pareciendo rota si el brazo no puede estar así. Antes de dar por buena una postura, y en todos los instantes del movimiento:

1. Decidir qué mano es, izquierda o derecha, y dónde está de pie la persona. La matriz con un espejo la hace izquierda.
2. La pronación (lo que gira el antebrazo sobre sí mismo) va de la palma hacia abajo (unos 85°) a la palma hacia arriba (unos −85°), pasando por el pulgar arriba (0°). Pasado uno de esos topes, el brazo parece dislocado, aunque entre un sitio y otro gire poco: lo que importa es el ángulo, no solo cuánto cambia.
3. La muñeca se dobla hasta unos 60° hacia atrás o hacia delante y unos 25° a los lados.
4. El codo queda por fuera del brazo y por encima de la mesa, entre la mano y el hombro.
5. Girar, como mucho, a unos 110° por segundo.

`cuerpo.py` lo mide todo sobre lo que de verdad se dibuja (`saca_zee.js` lo saca de la página) y dice además qué atraviesa a qué. Con un plato, un disco o una tapa hay que mirar antes por dónde se cogería: por el canto de una pieza plana la palma queda de una forma muy concreta, y a veces solo se puede con la otra mano o por otro sitio. El polarizador se coge por el vástago porque así la misma mano sirve para la mesa (palma hacia abajo) y para el banco (pulgar arriba), con un cuarto de vuelta de antebrazo entre los dos.

Como en la Rueda de Maxwell, el brazo se desvanece de los 15 a los 25 cm de la muñeca: no hacen falta ni el codo ni el resto. Lo hace por una línea que en la pantalla es recta, se mire desde donde se mire, y una tapa que no se ve cierra la manga: visto desde el codo no parece un tubo hueco. Su sombra en la mesa acaba un poco antes que él.

## Series espectrales: el cambio de tubo

Hay una sola funda negra para los dos tubos, y con una mano no se puede sacar el tubo de ella: por eso son dos. La derecha baja la tensión a cero (gira el mando de 78° en 78°, soltándolo para volver a cogerlo) y luego maneja los tubos; la izquierda lleva la funda. Con el mando a 75 mm de la mesa, la mano lo coge con la palma casi vertical y el antebrazo casi horizontal: así la muñeca se dobla unos 60° y no más. La izquierda coge la funda girada 35° alrededor de ella, para que el antebrazo venga de delante, que es donde está la persona.

`saca_hid.js` saca el movimiento de la página; `cuerpo_hid.py` y `muneca.py` miden pronación, muñeca y velocidades; `cruces_hid.py`, lo que atraviesa a qué (solo deben salir las yemas con lo que cogen), y `asoma.py`, si la piel sale por la tela de su propia manga.

## Cómo se hacen

Los guiones esperan estar en `/home/claude/w/mano`, con `ras.c` compilado como `ras.so` (`gcc -O3 -march=native -shared -fPIC`).

1. Las posturas: `coge_v.py` (V, el vástago del polarizador; `disco.py`, su forma) y, para los tubos espectrales, `coge.py` (T, la funda; P, el tubo por un extremo) y `coge_k2.py` (K, el mando de la fuente, con la mesa como límite). Buscan los ángulos de los dedos y el sitio de la mano sin que nada entre en la pieza ni en la mesa. El resultado queda en `coge_*.npy`. `verv.py` dibuja V en la mesa y en el banco.
2. `expo3.py salida zee` o `expo3.py salida hid`: aplasta las yemas donde tocan, hace las posturas abiertas (W, B, A), calcula la luz que le llega a cada punto desde cada parte, en nueve números (`prt.py`), y escribe el archivo de datos. Las caras, la piel y la manga salen de `base_d.js`.
3. Para rehacer la piel: `piel.py` y `pinta.py` (necesitan `skin_young_caucasian_male2_bare.jpg`, del paquete `ara3d-data` de npm), y la manga, `manga3.c`.

Todas las posturas van en el marco de la palma: se pasa de una a otra moviendo solo los dedos.

**El pulgar.** En `mano_D.json`, y en `common/fis_mano_d.js`, de donde sale, la uña y la yema del pulgar están intercambiadas: la uña de verdad, la que está modelada en la malla, mira hacia (.57, .74, .35) con la mano en reposo. Aquí se usa la de la malla.
