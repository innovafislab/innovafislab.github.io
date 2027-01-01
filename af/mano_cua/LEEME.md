# La mano que coloca piezas (Cuántica)

De aquí sale `common/cua_manoz_d.js`, que usa `common/cua_manoz.js` (`CUMA`). La usa Efecto Zeeman (`cua-zee/pol.js` y `cua-zee/c.js`) para poner y quitar el polarizador.

La malla de partida, sus pesos y el tono medio de la piel son de MakeHuman, de dominio público (CC0). Lo demás está calculado aquí: el agarre, las posturas, el relieve y el color de la piel, las uñas, las venas, la manga y cuánta luz llega a cada punto.

Orden, si hay que rehacerla. Los guiones esperan estar en `/home/claude/w/mano`, con `ras.c` compilado como `ras.so` (`gcc -O3 -march=native -shared -fPIC`):

1. `agarre.py` y `afina.py`: la postura con la que se coge el disco (`disco.py`, su forma), sin que ningún dedo entre en él y con las yemas apoyadas. El resultado está en `agarre2.npy`.
2. `posturas.py`, `aplasta.py`: las tres posturas (relajada, abierta, cogiendo) y las yemas aplastadas donde tocan. Deja `cajas.npz`.
3. `prt.py`: la luz que llega a cada punto desde cada parte, en nueve números. Deja `prt.npz`.
4. `piel.py` y `pinta.py`: relieve y color de la piel, y las uñas. Necesitan `skin_young_caucasian_male2_bare.jpg`, del paquete `ara3d-data` de npm.
5. `manga3.c`: la tela de la manga. El resultado está en `manga.npz` (`x/k`, en metros; `exporta.py` lo quiere en `/tmp/manga_f.bin`, como `float32`): `./mg112 /tmp/manga_f.bin 3 .6 1500 1.055 1. 0 .0006 .20 .0045`.
6. `exporta.py`: junta todo en `cua_manoz_d.js`.
7. `recoge.py`: cómo sube la mano y cómo se inclina el disco al recogerlo de la mesa, para que nada se hunda (la tabla `POLR` de `pol.js`).
8. `malla.js` y `recoge2.py`: lo mismo para la mano izquierda, que es la que se usa desde el 1 de enero de 2027: entra por la izquierda y no tapa el monitor. Es la misma malla, vista en un espejo puesto en el plano del disco (matriz `PM` de `pol.js`); por eso el disco descansa en la mesa con la escala hacia abajo.

Para mirarla en la página: `serv.js` deja un navegador abierto; `m.sh`, `cam.sh`, `serie.sh` y `pique.sh` le piden fotos en el instante y desde el sitio que se quiera; `fin.js` comprueba que nunca se ve el final de la manga; `saca.js` y `cruces.py`, que nada se atraviesa.

**El pulgar.** En `mano_D.json`, y en `common/fis_mano_d.js`, de donde sale, la uña y la yema del pulgar están intercambiadas: la uña de verdad, la que está modelada en la malla, mira hacia (.57, .74, .35) con la mano en reposo. Aquí se usa la de la malla.
