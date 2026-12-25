# Borrador cuántico (`app-cua-borrador-cuantico.html`)

Es una página suelta, con una versión anterior del motor: no se monta con `build.py`. Lo que hay aquí son los cambios que se le han hecho encima, por orden, y se aplican con dos programas sobre la página que había el 25 dic 2026 por la tarde (`git show 77a330f5:app-cua-borrador-cuantico.html > antes.html`, en `main`):

1. `mesa.py entrada salida`: la mesa (madera clara de canto negro), la pared de paneles, la sala de las demás prácticas y los tonos que cambian con ellas. El dibujo de la madera lo toma de `common/cua_motor.js`, para que sea el mismo.
2. `ayuda.py entrada salida`: «Mostrar ayuda», con `common/fai_sil.js`, `common/cua_ayu.js` y los textos y sitios de `ayu.js`; el doble clic sobre vidrio y el botón de atrás.

Para retocar un texto de la ayuda basta con `ayu.js` y volver a pasar los dos. `bor_beh.js` la prueba entera (ratón con la ayuda puesta y quitada, y dedo en el móvil de pie y tumbado).

En la página, para probar desde la consola: `__bc.view(az, el, d, x, y, z)`, `__bc.camState()`, `__bc.AYU()`.
