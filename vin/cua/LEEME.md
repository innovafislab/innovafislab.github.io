# «Tipos de errores», como un cuaderno de laboratorio

El profesor pidió el 25 de diciembre de 2026 que `errores.html` pareciera notas tomadas a mano, porque en el laboratorio el alumno trabaja con cuaderno y bolígrafo: «muy, muy bonito estéticamente», claro y con la misma información. El texto seguido puede ir a ordenador; las fórmulas, los dibujos y las gráficas, a mano.

**La página.** Un cuaderno de espiral sobre una mesa de roble. A la izquierda, en el margen, el texto impreso; a la derecha, en la hoja de cuadros, lo escrito a mano: azul para escribir, rojo para resultados y errores, naranja para las medidas sueltas y verde para las funciones de Excel. Lo de `errores.html` se cambia ya en la propia página: el CSS, el texto y el guion van dentro.

**La letra.** `lib/mano/mano.js`. Cada letra es un trazo (puntos por los que pasa la pluma), con presión y un pequeño temblor distinto cada vez, y se dibuja en SVG. Las fórmulas se escriben casi como en LaTeX, en el atributo `data-tex`. Los dibujos (`data-fig`; `data-c` es su ancho en cuadros) están en el guion de la página, hechos con `Lienzo`. El texto normal sigue en la página, para el buscador, los lectores de pantalla y la traducción: al pasar a inglés se vuelve a escribir. La primera vez que se ve cada bloque, se escribe solo; con «reducir movimiento», sale ya escrito.

**Las imágenes** (`lib/mano/*.webp`). `cuaderno.py` (Blender: mesa, espiral y lápices; usa `../rec/bl/com.py`) y `imagenes.py carpeta espiral lapices mesa grano`, que las pasa a la web y saca el grano del papel.

**Pruebas**, con la página servida en el puerto 8791: `prueba.py` (abre y cierra apartados, vídeos, enlaces, idioma, modo oscuro y móvil), `cap.py` (una foto de la página en el tamaño que se pida), `anim.py` (cómo se va escribiendo) y `zonas.py` (trozos ampliados).

`alumnos/errores.html` es una copia aparte, con el aspecto de antes, y no se ha tocado.
