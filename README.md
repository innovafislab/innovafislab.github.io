# Taller de las simulaciones 3D

Código con el que se montan las simulaciones 3D de las prácticas. La web está en la rama `main`; aquí, en `taller`, solo está el código fuente. Cada simulación es un único HTML que `build.py` arma con el motor común y la carpeta de la práctica.

## Preparar el sitio de trabajo

Las rutas de los guiones son fijas: todo va en `/home/claude/w`.

```
mkdir -p /home/claude/w && cd /home/claude/w
git clone --branch main   https://github.com/innovafislab/innovafislab.github.io webrepo
git clone --branch taller --single-branch https://github.com/innovafislab/innovafislab.github.io taller
bash taller/prepara.sh
```

`prepara.sh` enlaza `af` y `vin`, compila el comprobador físico, excluye de git las páginas de prueba y arranca el servidor local (puerto 8790). Si el contenedor se reinicia, hay que volver a lanzarlo.

## Antes de empezar

Lee `ESTILO.md`: dice cómo se reparte la pantalla en portátil y en móvil, cómo son los mandos, las lecturas y la guía, y en qué simulaciones fijarse. Las capturas están en `referencias/`.

## Quién lleva qué

`BLOQUES.md` lo dice. Nadie toca los archivos de otro bloque.

- En `main`, cada uno cambia solo sus `app-<prefijo>-*.html`, sus viñetas `img/vinetas/<prefijo>-*.webp` y, dentro de `laboratorios.html`, solo las tarjetas de su bloque.
- En `taller`, cada uno trabaja en las carpetas de sus prácticas (`af/<práctica>/`). `af/common/` y `af/motor/` son de todos y las mantiene el puesto 1. Si hace falta algo nuevo, se crea un módulo propio (`af/common/<prefijo>_<nombre>.js`) y se pide en `mods` del `app.json`. Los módulos de otros se pueden usar, no cambiar.
- `vin/af/cfg.json` y `BLOQUES.md` son compartidos: se añade la entrada propia y se sube enseguida.
- Antes de subir, siempre `git pull --rebase`. Nunca `push --force`. Commits pequeños y directos.

## Hacer una práctica

1. Leer su ficha en `webrepo/fichas/` (el texto y las fotos del montaje) y la tarjeta de `laboratorios.html`. Buscar cómo son de verdad los aparatos: mismo número de bornes, mismos mandos, mismas conexiones. Sin marcas y con los rótulos en español. Las fotos de fabricantes solo se miran; no se suben.
2. Crear `af/<práctica>/`: `app.json`, `scn.js`, `a.js` (piezas), `c.js` (estado, física, panel), `guia.html`. La mejor plantilla es `af/vib` (aparatos eléctricos) o `af/arq` (piezas y agua). En `app.json`, además de título, archivo y `mods`, `lab` y `labn` dicen a qué bloque pertenece: `"lab":"electromagnetismo","labn":"Electromagnetismo"`.
3. `python3 af/common/build.py <práctica> /home/claude/w/webrepo/_<práctica>.html` y mirarla de cerca: `AF=1 python3 af/f/cerca.py <práctica> nombre:az,el,dist,x,y,z ...` deja `af/t/ce_<práctica>_<nombre>.png`.
4. Comprobar la física del montaje: `bash af/f/corre.sh <práctica>` no debe dejar pendientes. En `af/f/<práctica>.json` van los estados y las parejas de piezas que se tocan a propósito.
5. Medirla como un alumno (guion `af/t/<práctica>_med.js`): lo que sale tiene que cuadrar con la teoría dentro del error.
6. Viñeta: entrada en `vin/af/cfg.json` (con `lab`), `node vin/af/eq.js <práctica>`, `bash vin/af/prev.sh <práctica>`. El montaje entero: ningún elemento cortado, salvo que el profesor lo pida (25 dic 2026).
7. `bash af/pub.sh <práctica> "<título>" "<qué cambia>"` publica en `main`. Después, `git add`, `commit` y `push` en `taller`.
8. El botón «Ficha»: con la tarjeta ya en `laboratorios.html`, `python3 af/common/ficha.py` pone sus fichas en `lib/ficha.js`, que se sube también.

`af/NOTES.md` tiene las notas del motor y los tropiezos ya resueltos. `af/common/fino.js` trae el detalle fino: hilo bobinado (`hiloMat`, `devanado`), cordón torcido (`cordMat`), roscas (`rosca`), tornillos (`tornC`) y manguera transparente (`mangT`). `af/common/phy.js`, los aparatos: cajas con su espalda (`cajaPH`, `espaldaPH`), mandos, conectores BNC, nueces, pinzas, dinamómetros. `af/common/osc.js`, el osciloscopio. `af/ond/a.js`, el portátil.

## Dos motores

`af/common/` es el motor con el que empezaron todos los bloques. `af/motor/` es el nuevo (23 dic 2026): sombras en el mismo fotograma, luz de día con mesa azul y pared blanca en vez del fondo gris, más fluido en un portátil sin tarjeta gráfica, ventanitas en columna en los montajes altos y sonidos. Se elige con `"motor": 2` en el `app.json`; `build.py`, `pub.sh` y las pruebas se llaman igual. `af/motor/LEEME.md` dice qué trae y cómo pasar una práctica. El antiguo no cambia: lo que ya está hecho sigue funcionando.

## Listón

- Que cueste distinguirla de una foto, también con el zoom al máximo y por detrás.
- Ninguna pieza atraviesa a otra, flota ni sobra. Todo efecto sale de su causa.
- Cables cortos, con curvas naturales y bien enchufados.
- Lo que se lee, se lee en el aparato y con su precisión; nada duplicado.
- Ligera: hasta unos 170 000 triángulos y 45 llamadas de dibujo (`node af/t/info.js <práctica>`), para que vaya bien en un portátil sin tarjeta gráfica.
- Buena vista inicial en vertical (móvil) y en horizontal, con el montaje lo más grande posible.
