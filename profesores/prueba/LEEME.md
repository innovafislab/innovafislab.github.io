# Pruebas de la página «Profesores», sin entrar en SharePoint

- `emu.js`: imitación mínima de cómo pinta SharePoint el formato de una lista (expresiones, `forEach`, tarjetas que se abren unas sobre otras, diseños guardados en una columna y los estilos que deja pasar).
- `NODE_PATH=$(npm root -g) SAL=/tmp node prueba.js 0 1875 930`: monta el mosaico con fotos de mentira y recorre el visor (flechas, ampliar, volver, miniaturas y cerrar). Los pasos, en `pasos*.js`; con `FOT=1`, la página de fotos de una práctica.
- `… node prueba.js 0 1875 930 1 x ./cubre.js`: mira punto a punto si se puede pulsar en cualquier sitio de la foto.
- `node seco.js`: ejecuta el guion entero (`../guion.js`) contra un SharePoint en memoria y dice qué cambiaría.

Lo que SharePoint no deja, comprobado en la página de verdad: cerrar la primera tarjeta desde dentro o con Escape, `calc()` y el operador `!` en las fórmulas (la tarjeta sale vacía), `pointer-events` y poner una página de SharePoint dentro de una tarjeta.

El visor está puesto en la página desde el 30 dic 2026 y comprobado en ella a 1875×930 y 1280×590: abrir, flechas, miniaturas, ampliar, mover, volver y cerrar.
