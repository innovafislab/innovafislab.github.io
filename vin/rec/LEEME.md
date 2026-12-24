# Recursos: calibre, multímetro y las dos viñetas

`calibre.html`, `multimetro.html` y las tarjetas de «Recursos» (`laboratorios.html`, `index.html`) usan imágenes hechas con Blender, con luz de verdad. No giran: se ven de frente. Lo que se mueve (corredera, rueda, puntas, cables, cifras) lo mueve la página por encima.

**Imágenes.** Los guiones están en `bl/`; se copian a una carpeta con Blender como módulo de Python (`pip install bpy`, 5.3) y se lanzan con sus trozos: `python calibre.py cuerpo corredera varilla pieza detR detN`, `python poli.py placa poli_ cambios cables rueda`, `python vinetas.py aparatos 1440 72` y `python vinetas.py errores 1440 72`. Antes, `marcas.py` (escalas grabadas del calibre), `papel.py` (la hoja con la gráfica dibujada a lápiz) y `calco.js` (lo escrito en la cara del multímetro, sacado de la propia página) dejan sus texturas en `tex/`. Las rutas son las de este taller (`/home/claude/w/bl`); si cambian, se cambian arriba en cada guion. Sin tarjeta gráfica, el tablero tarda unos 12 minutos y cada viñeta, 6.

**Pasarlas a la web.** `parches.py` (pega en el tablero los trozos vueltos a sacar), `webp.py original:nombre:calidad:bordes:puntos:sombra…`, `rueda.py` (las 22 posiciones de la rueda en una hoja) y `tarjetas.py` (las dos viñetas y su sitio en las páginas).

**Páginas.** El dibujo está en `calibre.js` y `multimetro.js`; `pon_calibre.py` y `pon_multimetro.py` lo ponen en su página (con `ver`, en una copia con `_` delante para mirarla). Lo demás de cada página (tareas, cálculo, avisos) no se ha tocado. `multimetro_prueba.js` hace las nueve tareas arrastrando con el ratón y `calibre_prueba.js` mueve la corredera; `bl/pag.js` saca una foto de una página.
