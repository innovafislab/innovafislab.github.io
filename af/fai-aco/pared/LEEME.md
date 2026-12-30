# La pared de Péndulos acoplados: cinco propuestas (30 dic 2026)

El profesor: «en la pared de péndulos acoplados […] como está muy sosaina, está toda blanca, pues puedes poner alguna pizarra o algún papel con lo que a ti te parezca […] pon por defecto una, pero si quieres ponme aquí varias propuestas». Van numeradas, y se las mandé por el chat con ese número.

1. **Los relojes de Huygens** (`huygens.js`): dos relojes colgados de la misma viga acaban en oposición. Estuvo puesta una hora.
2. **Los columpios atados** (`../muro.js`): la que está puesta, elegida por el profesor. Es «Solo el 1», con niños. «Pues realmente como aquí no tenemos sincronización, casi prefiero el de quién empuja a quién».
3. **Las mareas** (`mareas.js`): la de la Luna y la del Sol hacen un batido de 15 días. La curva está calculada.
4. **Dibujado por dos péndulos** (`armonografo.js`): lámina con la curva de un armonógrafo, calculada.
5. **Un péndulo en un rascacielos** (`torre.js`): lámina con el péndulo de 660 toneladas del Taipei 101.

Las tres primeras son pizarras (`pizarraG`, de `common/fis_muro.js`); las dos últimas, papel entre dos listones (`laminaP`, en `lamina.js`), que se balancea al tocarlo.

- Verlas en la práctica: `python3 af/fai-aco/pared/monta.py [n…]` las monta en `_acoN.html`, sin tocar la publicada.
- Ver un dibujo suelto: `node ver.cjs salida.png dibMareas 640 470 2.4`.
- Poner otra: en `../a.js`, cambiar el archivo y la llamada (las cinco están escritas en `monta.py`, tabla `P`); si es una lámina, también la línea de `viste` y la de `paso` que pone `monta.py` (tabla `V`); y su texto en `../ayu.js` (`piz`). Después, `python3 af/esq/monta.py fai-aco`.
