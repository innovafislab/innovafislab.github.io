# El gato de la esfera pequeña

En «Capacidad de esferas metálicas», la esfera de 1 cm es un espejo. Quien acerque mucho la vista ve reflejado a un gato, en el sitio de quien mira, y el pelo se le pone de punta según la tensión a la que esté la esfera. La figura es propia: se modela aquí, con sus medidas, y no usa ninguna foto ni ningún personaje.

Archivos, en el orden en que se usan:

- `forma.py`: la forma, como distancia a la superficie (cabeza, cuerpo, párpados, nariz y orejas).
- `malla.py`: de esa distancia a las mallas (`malla.npz`).
- `pelo.py salida.npz t densidad`: el pelo, con su color, de peinado (t = 0) a de punta (t = 1). Las orejas casi no se erizan, para que el gato se siga reconociendo en pequeño.
- `escena.py`: los ojos, la luz del laboratorio y el retrato, con Blender (`pip install bpy`).
- `todo.sh`: los cinco retratos. `ver.sh`: uno, rápido, para mirar un cambio.
- `empaca.py calidad`: los cinco, en una sola imagen WebP, dentro de `common/emo_gat.js`.
- `espejo.js`: el material de la esfera (`efCg`, en `common/emo_esf.js`). Calcula por dónde cruza cada rayo reflejado el plano en el que está quien mira.
- `pon.py`: mete todo en las fuentes y en la página publicada, sin volver a montarla.

Las rutas de los guiones son las de la máquina en la que se hizo.
