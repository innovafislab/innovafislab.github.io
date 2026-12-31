# Faraday, reflejado en la esfera pequeña

De aquí sale `common/emo_far.js`, que usa Capacidad de esferas metálicas (`emo-esferas`): quien se acerca mucho a la esfera de 1 cm ve reflejado en ella a Faraday, sentado delante de la mesa, y el pelo se le pone de punta según la tensión de la esfera. Es la misma idea que el Galileo de la bola del péndulo (`common/fis_gal.js`).

La figura está calculada, no es una foto ni un retrato copiado. La malla, los objetivos de la cara, las pieles, los ojos y el traje de partida son de MakeHuman, de dominio público (CC0); el pelo, el cuello, el corbatín, el chaleco, la luz y la postura están hechos aquí. Se retrata con Blender (Cycles).

Para rehacerla, en `/home/claude/w/far` (los guiones esperan estar en `py/`):

1. `npm pack ara3d-data@1.4.0`, descomprimido en `npm2/`, y `pip download makehuman==1.3.2`, descomprimido en `mh/`. En `ven/`, un Python con `bpy`, `numpy`, `scipy` y `pillow`.
2. `mascara.py`: dónde nace el pelo, de la diferencia entre la piel con pelo rapado y la calva.
3. `todo.sh`: por cada uno de los cinco pasos, `cuerpo.py` (la malla, la cara y el gesto), `pelo.py` (30 000 pelos, de peinado con raya en medio a de punta) y `escena.py` (que llama a `ropa.py` y a `pon_pelo.py`). Deja `sal/F0.png` a `F4.png`. Tarda unos diez minutos.
4. `junta.py`: las reduce a la mitad y les da la vuelta, porque son un reflejo.
5. `empaca.py`: las guarda en `common/emo_far.js`.

El material que las refleja es `efCf`, en `common/emo_esf.js`: el rayo reflejado corta el plano z = .66, donde está sentado, y ahí se lee la figura.
