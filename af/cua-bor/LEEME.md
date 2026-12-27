# Borrador cuántico (`app-cua-borrador-cuantico.html`)

Es una página suelta, con una versión anterior del motor: no se monta con `build.py`. Desde el 26 dic 2026 la fuente es la propia página publicada: los cambios se hacen en ella, y así los ha hecho también el repaso general (la llave del láser, el encuadre de SC1, el límite al alejarse, el detalle del nonio).

- La mesa azul de canto negro y la baldosa son las de las otras ocho. En la página: `LAMI`, el color de la mesa, y a su lado lo que cambia con la luz apagada; `SKY.fl`, lo que la mesa devuelve a las piezas. En pantalla da (132, 167, 193), como las demás.
- «Mostrar ayuda» se pone con `python3 ayuda.py página salida`, que toma `common/fai_sil.js`, `common/cua_ayu.js` y los textos y sitios de `ayu.js`. Se puede repetir sobre la página publicada: para retocar un texto basta con `ayu.js` y volver a pasarlo. Si alguien cambia un texto en la página, hay que traerlo a `ayu.js`.
- `bor_beh.js` la prueba entera (ratón con la ayuda puesta y quitada, y dedo en el móvil de pie y tumbado).

En la página, para probar desde la consola: `__bc.view(az, el, d, x, y, z)`, `__bc.camState()`, `__bc.AYU()`.
- `python3 mueble.py página salida` pone al mueble de la mesa el gris cálido y los cajones de las demás prácticas (los de `common/cua_mueble.js`). Se puede repetir.
- `ayuda.py` cambia `LNGU` por `LNG`: el módulo de la ayuda usa el primero, y esta página lleva su propio `LNG`.
- `python3 lab3d.py página salida` pone alrededor de la mesa el laboratorio de las demás prácticas (`common/lab3d.js` y `lab3d_d.js`). Se puede repetir, para traer la última versión.
