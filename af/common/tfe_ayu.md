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
- `si:()=>…`: solo existe a veces (con el botón naranja encendido, en la parte II…).

Lo que baja del tablero (una botella en el suelo, un cable que cae por detrás) solo se rodea donde la mesa no lo tapa.

Dentro de un vidrio también se llega: el rayo atraviesa lo transparente. De todo lo que hay donde se señala gana lo más pequeño; si no conviene, `n:1` pasa por delante.

## Los textos

El profesor, el 25 de diciembre de 2026, viendo la balanza de Calor latente y el disco poroso de Joule-Thomson: «¿Cuál es su función en la práctica?… ¿Qué pasa con el gas cuando pasa por el disco poroso? ¿Se comprime, se expande? ¿Qué tipo de proceso es? ¿Como consecuencia de ello se calienta, se enfría?… Luego puedes explicar, el tubo es de cristal para que esté bien aislado». «No ahora vamos a dar física de balanzas. Y a lo mejor se pone esta balanza u otra».

- Lo primero, el papel de la cosa en esa práctica: qué se mide o se consigue con ella y para qué se usa ese dato, o qué le pasa ahí al gas, al hielo o al aire, qué proceso es y qué consecuencia tiene.
- De qué está hecha o cómo es por dentro, al final, y solo si explica algo del experimento (el fieltro que aísla, el vidrio que no deja pasar el calor). De un aparato que podría ser otro (balanza, polímetro, cronómetro, fuente), nunca.
- Un cronómetro, un calibre, una balanza o un polímetro llevan una sola explicación. Las teclas, juntas: cuál puede hacer falta y que las demás no se usan. Lo que no se toca en la práctica se dice de entrada.
- Sin texto lo que se ve a simple vista: cables, mangueras, soportes, pilotos, interruptores, la mesa.
- Cada texto se entiende solo: los símbolos (*T*₁, Δ*p*) se nombran ahí mismo, y son los de la ficha. Tono universitario, sin comparaciones de andar por casa.
- Prueba rápida: si el texto valdría igual en otra práctica, está sin hacer.
- `d` puede ser una lista, con `i:()=>…`, que dice cuál toca (latón o aluminio, encendido o apagado, lo que enseña una pantalla); `t`, también. `v:()=>…` pone a la derecha un valor vivo; solo si no se lee ya en el aparato.
- En dos idiomas: `{es:'…',en:'…'}` en `n`, `t` o `d`. Cambia solo cuando cambia `<html lang>`.
- Hasta unos 240 caracteres: el recuadro mide lo que el más largo. Frases cortas, sin guiones largos, sin listas, sin adelantar resultados ni decir cómo se saca la magnitud de la recta.
- `pr:1` en un aparato: pasa por delante de lo que lo rodea, como `n:1` en una parte (un termómetro metido en un vaso).

## Cómo se comprueba

`node tfe-banco/ayuda.js <app> [1366x768 393x714…] [--foto carpeta] [--naranja] [--js "__app.setP(2)"]`, con la página montada en `webrepo/_<app>.html` y el servidor en el puerto 8790. Señala cada cosa con el ratón (o el dedo) y dice si sale la que toca, si no se alcanza, si el recuadro la tapa o se sale, y qué mallas del montaje quedan sin explicar. Con `--foto` deja una imagen de cada una, y `python3 tfe-banco/hojas.py carpeta 1366x768 salida 620 3 4` las junta en hojas para mirarlas.

Si algo no cabe aquí, se dice en `BLOQUES.md` y se añade; el archivo es de Termodinámica.
