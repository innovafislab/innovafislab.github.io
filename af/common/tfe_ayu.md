# La ayuda: qué papel tiene cada cosa en la práctica (`tfe_ayu.js`)

Lo que pidió el profesor el 25 de diciembre de 2026, a las 12:16: en cada práctica, un botón a mayores, «Mostrar ayuda», como el de Manejo del equipo básico; pero no solo para los mandos, sino para «cada cosa interesante»: el aparato entero y, dentro de él, cada parte. «Que el alumno pueda con el ratón ir poniendo el ratón encima»; «no solo decir para qué vale, sino dar una frase de contexto o algo así de situación, en los casos que sea necesario». Su ejemplo: en la difracción de electrones, de qué está hecha la pantalla para que se vean, y a dónde van los electrones después de chocar, cómo se cierra el circuito.

Con el botón encendido, lo que se señala queda rodeado por un aro que sigue su contorno real (también el de un cable, un trípode o una pinza), y un recuadro, siempre del mismo tamaño, dice qué es. En el móvil, el primer toque explica y el segundo, sobre lo mismo, usa la pieza. Vale para los dos motores y para cualquier cosa de la escena. Apagado no cuesta nada.

## Cómo se pone

1. En `app.json`, `"tfe_ayu.js"` al final de `mods`.
2. En `c.js`, justo antes de `const API=…`, una línea `//@@FILE ayu.js`; y `AYU` dentro de `API` (la prueba lo usa).
3. En la carpeta de la práctica, `ayu.js`, con una llamada a `ayuda({AP, L})`. El botón se pone solo, al lado del naranja, y el recuadro busca su sitio: donde menos montaje tapa, sin pisar botones ni panel.
4. En la guía, en «Vista», una frase: «Con «Mostrar ayuda», pon el ratón sobre un aparato o una de sus piezas (en el móvil, tócala) y un recuadro dice para qué sirve en la práctica».

```js
ayuda({
 AP:{ // los aparatos. n: nombre; d: lo que se dice del aparato entero (sin d, solo da nombre a sus partes); p: de qué está hecho
  din:{n:'Dinamómetro',p:[DIN.g],d:'Dentro lleva un muelle…'},
  bot:{n:'Botella',p:[BOT],d:'…'}},
 L:{ // las partes y los mandos. a: su aparato; t: título; d: texto
  esc:{a:'din',p:[DIN.S],t:'Escala',d:'…'},
  cer:{a:'din',z:zCil('z',.007,.0125,.005,0,-.052),t:'Tornillo del cero',d:'…'},
  gas:{a:'bot',sol:true,z:zCil('y',.01,.30,.11,0,0,BOT),t:'Aire',d:'…',si:()=>AUGON}}});
```

## De qué está hecha cada cosa

- `p`: un `Body`, un grupo, una malla, una clave de `KEYS`, una función que devuelve cualquiera de ellos (para lo que cambia: el cilindro que está montado) o una lista. Si una parte no lo dice, vale el de su aparato.
- `z`: una zona, o varias, si la parte está dentro de un cuerpo hecho de una pieza: `zCaja(x0,x1,y0,y1,z0,z1,en,m)`, `zCil('x'|'y'|'z', desde, hasta, radio, u, v, en, m)` (u, v: el centro en las otras dos coordenadas), `zEsf(x,y,z,r,en,m)`, `zHilo([[x,y,z]…],r,en,m)`. En metros y en los ejes de la primera pieza de `p`, los mismos en que se construyó en `a.js`; `en` dice otros, y `m` añade una matriz (algo inclinado). El aro rodea lo que hay de la pieza dentro de la zona, así que no hace falta afinarla. Lo que gira o cae se sigue solo: la zona va con su pieza.
- `z` puede ser una función: recibe el punto señalado, en esos ejes, y devuelve su zona o nada. Para una placa de agujeros: la fila o la columna de ese agujero.
- `s`: dónde se señala, si no es lo mismo que rodea el aro: una zona, o varias, que valen aunque el rayo no toque nada (hasta lo primero opaco). Para un filamento finísimo, un cilindro a su alrededor; para el desplazador de un motor, la parte que se ve, y el aro lo rodea entero.
- `tr:[x,y,z]`, o una lista: de una malla que junta muchas piezas, solo la que pasa por ese punto. Un cable de un haz se señala con un punto cualquiera de su recorrido (`tr` puede ser una función, si el cable cambia). Si ya se sabe qué trozo es, `[malla, primer vértice, último]`.
- `mat`: solo las mallas de ese material, o de esa lista.
- `sol:true`: lo que no tiene cuerpo (un haz de luz, el aire, un campo). La forma es la de la propia zona. Para un hilo o un haz fino, `zHilo`, que se deja señalar aunque mida menos de un punto.
- `si:()=>…`: solo existe a veces (con el botón naranja encendido, en la parte 2…).

Lo que baja del tablero (una botella en el suelo, un cable que cae por detrás) solo se rodea donde la mesa no lo tapa.

Dentro de un vidrio también se llega: el rayo atraviesa lo transparente. De todo lo que hay donde se señala gana lo más pequeño; si no conviene, `n:1` pasa por delante.

## Los textos

El profesor, el 25 de diciembre de 2026, viendo la balanza de Calor latente y el disco poroso de Joule-Thomson: «¿Cuál es su función en la práctica?… ¿Qué pasa con el gas cuando pasa por el disco poroso? ¿Se comprime, se expande? ¿Qué tipo de proceso es? ¿Como consecuencia de ello se calienta, se enfría?… Luego puedes explicar, el tubo es de cristal para que esté bien aislado». «No ahora vamos a dar física de balanzas. Y a lo mejor se pone esta balanza u otra».

- Lo primero, el papel de la cosa en esa práctica: qué se mide o se consigue con ella y para qué se usa ese dato, o qué le pasa ahí al gas, al hielo o al aire, qué proceso es y qué consecuencia tiene.
- De qué está hecha o cómo es por dentro, al final, y solo si explica algo del experimento (el fieltro que aísla, el vidrio que no deja pasar el calor). De un aparato que podría ser otro (balanza, polímetro, cronómetro, fuente), nunca.
- Sin texto lo que se ve a simple vista: cables, mangueras, soportes, la mesa. Los botones, mandos, pilotos, interruptores y bornes de un aparato, sí: todos, uno a uno (véase «Los mandos de los aparatos»).
- Cada texto se entiende solo: los símbolos (*T*₁, Δ*p*) se nombran ahí mismo, y son los de la ficha. Tono universitario, sin comparaciones de andar por casa.
- Prueba rápida: si el texto valdría igual en otra práctica, está sin hacer.
- `d` puede ser una lista, con `i:()=>…`, que dice cuál toca (latón o aluminio, encendido o apagado, lo que enseña una pantalla); `t`, también. `v:()=>…` pone a la derecha un valor vivo; solo si no se lee ya en el aparato.
- En dos idiomas: `{es:'…',en:'…'}` en `n`, `t` o `d`. Cambia solo cuando cambia `<html lang>`.
- Hasta unos 240 caracteres: el recuadro mide lo que el más largo. Frases cortas, sin guiones largos, sin listas, sin adelantar resultados ni decir cómo se saca la magnitud de la recta.
- `pr:1` en un aparato: pasa por delante de lo que lo rodea, como `n:1` en una parte (un termómetro metido en un vaso).

## Los mandos de los aparatos

El profesor, el 28 de diciembre de 2026, a las 02:56: «sobre todo donde hay aparatos, ¿vale? Pues generadores, osciloscopios, lo que sea, no todos los botones se describen en la ayuda […]. Entonces el alumno, el que sea curioso, lo que sea, pues yo creo que deberíamos todos los botones de los aparatos estar explicados y saber su función cuál es». Así que cada botón, tecla, mando, interruptor (también el de detrás), piloto y borne de un aparato tiene su propio texto, se use o no en la práctica.

- Lo que se usa lo explica la práctica, con su papel en ella. Lo demás sale de los textos comunes, para que el mismo mando diga lo mismo en todos los bloques; si no se usa, el texto acaba en «En esta práctica no se usa.».
- `common/ayu_gen.js`, detrás de `tfe_ayu.js` en `mods`: `AYG(clave, u)` da el título y el texto, en los dos idiomas (`u=0`, no se usa). Claves: `p.` polímetros, `f.` fuentes, `g.` generadores de aguja, `o.` osciloscopio digital, `d.` generador digital, `a.` osciloscopio analógico, `t.` teslámetro, `c.` cronómetro de mano, `h.` termómetro de precisión, `b.` balanza. `AYD(título, title, texto, text, u)`, para un texto suelto. `AYS`, la escala de un selector, función por función. `AYK('cr0')`, las mallas de una clave de `KEYS`, y `AYB(…)`, su caja agrandada, para `s`: un botón medio hundido se señala también en su rótulo.
- `common/ayu_par.js`, detrás del anterior: los mismos textos en parejas (`AYP`), los tres bornes de detrás de la barrera de luz, la fuente universal, el rectificador, el amperímetro, el motor y el freno de `mec_ele.js`, y el generador y el vibrador de cuerdas.
- `common/ayu_cal.js`: las partes del calibre (nonio, tornillo, apoyo del pulgar, bocas para interiores y varilla), que solo se señalan de cerca; de lejos manda el aparato entero, que es el que dice qué se mide con él. `ayCal(L)`, o `...ayCalF()` en Física.
- Dónde está cada mando lo sabe el módulo de cada bloque: `cir_ayt.js` y `cir_ayo.js`, `emo_ayt.js`, `amp_ayt.js`, `cua_ayt.js`, `tfe_ayt.js`, `met_ayt.js`, `fis_ayu.js`, `mec_ayt.js`, `fai_ayt.js` y `flu_ayt.js`.
- Una clave de `L` no puede llamarse como una de `AP`: la pisa, y ese aparato se queda sin texto sin que nada avise. `vivos.js` lo dice.
- Estos nombres ya son globales en unas páginas o en otras: `AYT`, `AYX`, `AYG`, `AYD`, `AYK`, `AYB`, `AYS`, `AYP`, `AYPF`. Antes de poner otro, buscarlo en `af/`.

## Los mandos del panel

El profesor, el 28 de diciembre de 2026, a las 19:05, de la constante de Planck: «el mostrar ayuda debería también coger a los sliders que pongo ahí abajo e incluso a las casillas. Si yo lo selecciono, me debería indicar qué estoy haciendo». Al señalar un deslizador, una casilla o un botón (o al tocarlo, en el móvil) se rodea el mando, y también la pieza que mueve, y el recuadro dice qué se cambia y para qué. En el móvil, el primer toque en un botón solo lo explica; un deslizador se explica y se mueve a la vez.

Va al final de `ayu.js`, después de `ayuda({…})`:

```js
AYU.pan([
 // rótulos, título, texto, título en inglés, texto en inglés, {ref, seg, sel}
 [["Cero"],"Cero","Ajusta el amplificador para que marque 0 con la célula tapada…","Zero","It adjusts the amplifier…",{ref:"ampZ"}],
 [["Señal"],"…","…","…","…",{seg:1,ref:"gen"}]]);
```

- Rótulos: cómo empieza lo que pone en el mando, o su nombre para lectores de pantalla (`aria-label`, el `n` de `mcSl`), entero. En inglés se traducen con el diccionario de la práctica; si el rótulo lleva etiquetas dentro («Medir *R*»), hay que poner también el inglés. Gana la primera entrada que coincida, así que los rótulos cortos, al final.
- `ref`: la clave de la pieza que mueve (de `AP` o de `L`). `seg`: el número de la fila de casillas, para explicarla entera. `sel`: el selector de un mando que está fuera del panel (en la cabecera).
- Si a un mando se le cambia el nombre, hay que cambiarlo también aquí.
- En `cua_ayu.js` y en `emo_ayu.js` (Manejo del equipo básico) funciona igual. Un módulo que cambie `HL.show` tiene que llamar al anterior (`f(clave)`), y no a `AYU.va`: si no, al mover un deslizador con el dedo, el texto de la pieza tapa el del mando (pasaba en `cir_ayu.js`).

## Cómo se comprueba

`node tfe-banco/ayuda.js <app> [1366x768 393x714…] [--foto carpeta] [--naranja] [--js "__app.setP(2)"]`, con la página montada en `webrepo/_<app>.html` y el servidor en el puerto 8790. Señala cada cosa con el ratón (o el dedo) y dice si sale la que toca, si no se alcanza, si el recuadro la tapa o se sale, y qué mallas del montaje quedan sin explicar. Con `--foto` deja una imagen de cada una, y `python3 tfe-banco/hojas.py carpeta 1366x768 salida 620 3 4` las junta en hojas para mirarlas.

Los mandos, con la página publicada (o la que se va a publicar) en `webrepo/` y el mismo servidor:

- `node tfe-banco/mandos.js salida <página> [aparato…]` hace una foto de frente de cada aparato con el aro de todo lo que se explica de él. Lo que queda sin aro no está explicado. Con `AZ=180`, por detrás.
- `node tfe-banco/vivos.js <página>…` dice qué mandos que se pueden tocar no tienen texto propio, y qué claves se pisan. En Mecánica y en los textos con `tr` da avisos de más.
- `node tfe-banco/panel.js <página>…` recorre todas las partes y casillas y dice qué mando del panel no tiene texto en `AYU.pan`, en los dos idiomas, y qué texto no usa ningún mando. `node tfe-banco/dedo.js <página>…` toca cada deslizador con el dedo y comprueba que se queda explicado el mando, y no la pieza.
- `node tfe-banco/textos.js <página>…` dice qué queda sin traducir y qué textos pasan de largo; con `OUT=archivo.json`, los guarda todos.

Si algo no cabe aquí, se dice en `BLOQUES.md` y se añade; el archivo es de Termodinámica.
