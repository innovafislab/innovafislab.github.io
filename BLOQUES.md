# Quién lleva cada bloque

| Puesto | Bloque de `laboratorios.html` | Archivos en `main` | Carpetas y módulos en `taller` |
|---|---|---|---|
| 1 | Acústica y Fluidos (`#fluidos`) y el motor común | `app-flu-*` | `af/common/`, `af/motor/`, `af/oido/`, `af/sala/`, `af/f/`, `af/t/` y las diez carpetas `rot vac vis dar arq ten den mod vib ond` |
| Meteorología | Meteorología y Clima (`#meteo`) | `app-met-*`, `app-calorimetria.html`, `app-conveccion.html` | `af/met-*`, `af/common/met_*.js` |
| Termodinámica | Termodinámica y Física Estadística (`#termo`) | `app-tfe-*` | `af/tfe-*`, `af/common/tfe_*.js` |
| Electromagnetismo | Electromagnetismo (`#electromagnetismo`) | `app-emo-*` | `af/emo-*`, `af/common/emo_*.js` |
| Cuántica | Física Cuántica (`#cuantica`) | `app-cua-*` | `af/cua-*`, `af/common/cua_*.js` |
| Mecánica | Mecánica Clásica (`#mecanica`) | `app-mec-*` | `af/mec-*`, `af/common/mec_*.js` |
| Física | Laboratorio de Física (`#fisica`) | `app-fis-*`, `simulador-newton.html` | `af/fis-*`, `af/common/fis_*.js` |
| Ampliación | Ampliación de Física (`#ampliacion`) | `app-amp-*` | `af/amp-*`, `af/common/amp_*.js` |
| FAI, Ing. Mecánica | Física Aplicada a la Ingeniería, IMec (`#fai`) | `app-fai-*` | `af/fai-*`, `af/common/fai_*.js` |
| Circuitos | Circuitos Eléctricos (`#circuitos`) | `app-cir-*` | `af/cir-*`, `af/common/cir_*.js` |

## Bloques libres

El coordinador dice a cada puesto cuál le toca. Al empezar, se pasa su fila a la tabla de arriba y se sube este archivo antes de tocar nada más, para que los demás lo vean.

| Bloque | Archivos en `main` | Carpetas y módulos en `taller` |
|---|---|---|
| Física Aplicada, IOI (`#faioi`) | `app-ioi-*` | `af/ioi-*`, `af/common/ioi_*.js` |

La carpeta `online/` y las `app-fai-*-exp.html` (simulaciones con código de los alumnos de FAI) no se tocan: están en uso. Los demás bloques no se tocan sin avisar antes al coordinador.

## Prácticas sin simulación

Electromagnetismo: inductancia de solenoides, curva de carga de un condensador, momento de espiras en campos magnéticos, capacidad de esferas metálicas, pérdidas por histéresis, efecto Hall en metales, puente de medida RLC.

Circuitos: manejo básico del osciloscopio, teorema de Thévenin, máxima transferencia de potencia, dinámica de circuitos RC, medición de impedancias.

«Dinámica de circuitos RC» está en Circuitos y en Electromagnetismo: la hace quien lleve Circuitos (`app-cir-rc.html`) y la enlaza en los dos sitios.

## En marcha

**Motor 2, más ligero (23 dic 2026, noche).** Un tercio menos por fotograma en el portátil del profesor, y sin motas en los vidrios finos. Todo lo que cambia está en `af/motor/LEEME.md`, «Fluidez». Las cinco prácticas de Electromagnetismo y las tres de Mecánica que ya usan el motor 2 se han montado con él: compilan sin avisos y se ven igual que antes. Si un bloque tiene módulos propios que cambiaban la luz o el sombreado para ir más deprisa, puede que ya no hagan falta: conviene medir con y sin ellos.

Cada uno apunta aquí la práctica que tiene entre manos y la fecha, y la quita al publicarla.

Termodinámica (un solo puesto, desde el 23 dic 2026): el bloque está completo. Publicadas: motor de Stirling (rehecho; el archivo que guarda se abre en `app-tfe-area-stirling.html`, que sigue igual), expansión de Joule-Thomson, capacidad calorífica de los gases, capacidad calorífica de los metales y equivalente mecánico del calor, con los aparatos de las fotos del laboratorio. El coeficiente adiabático es de Meteorología. Pendiente: en la capacidad calorífica de los gases, el laboratorio usa ahora unas fuentes nuevas que ya indican la tensión; cuando el profesor mande la foto, se cambia la fuente (y se mira si sobra el voltímetro) en la simulación, en su guía y en las figuras 4.1 y 4.2 que se le dieron para la ficha. Van con el motor común y módulos propios (`tfe_*.js`): `tfe_som.js` escribe entero el programa de cada pieza (de 20 a 13 ms por fotograma en el portátil, sin bajar la resolución al girar), `tfe_ima.js` redibuja solo lo que cambia y `tfe_luz.js` pone el color y la mesa de haya. Aparatos que pueden servir a otros: en `tfe_uni.js`, la fuente universal y el cronómetro amarillo con su cordón; en `tfe_aparatos.js`, la fuente de laboratorio, el polímetro y el trípode; en `tfe_piezas.js`, el dinamómetro, las pesas y el termómetro de precisión con su sonda.

Electromagnetismo: campo magnético terrestre y transformador, rehechos con el motor nuevo (desde el 23 dic 2026); después, las siete que faltan.

Cuántica: las nueve prácticas ya tienen simulación. Se rehacen ocho con el motor nuevo, con la misma física, los mismos mandos y la misma guía (el borrador cuántico se queda como está). Publicadas: banda prohibida del germanio, constante de Planck, Stefan-Boltzmann y Franck-Hertz (23 dic 2026). Ahora, interferencias y difracción. `cua_motor.js` pone por encima del motor común, sin tocarlo, unas cuentas de luz más ligeras (de 16 a 9 ms por fotograma en el portátil), la imagen siempre nítida y las lecturas que cambian sin redibujar la escena; `cua_son.js`, los sonidos; `cua_foco.js`, una lámpara del montaje que alumbra de verdad lo que tiene alrededor; `cua_osc.js`, un osciloscopio analógico en X-Y con la traza dibujada como una cinta (nítida a cualquier distancia y sin subir texturas).

Mecánica: las simulaciones del bloque, con el motor 2, sonido y los aparatos de las fotos del laboratorio (desde el 23 dic 2026). Publicadas: momento y momento angular, teorema de Steiner y oscilaciones forzadas. Ahora, el giróscopo. La rueda de Maxwell se queda en la versión anterior, por decisión del profesor: no se rehace. Vibración de cuerdas enlaza la práctica de Acústica y Fluidos, `app-flu-vibracion-cuerdas.html?lab=mecanica`. La flecha de la cabecera vuelve a Mecánica Clásica con `?lab=mecanica` (lo lee `boot.js`, para todas). Aparatos del laboratorio que pueden servir a otros: en `mec_piezas.js`, la puerta fotoeléctrica con su adaptador, el cronómetro amarillo, el trípode, la base redonda, la mordaza y cables que se apoyan en lo que tienen debajo; en `mec_ele.js`, la fuente universal, el rectificador y el amperímetro; en `mec-poh`, el péndulo de Pohl con su freno y su motor. Las tres que también están en IOI (momento y momento angular, Steiner y giróscopo) las hace Mecánica como `app-mec-*`: quien lleve IOI no tiene que repetirlas, solo enlazarlas.

Ampliación: las siete simulaciones del bloque (resistencia interna, ley de Ohm, condensador, campo eléctrico, campo magnético, inducción y carga específica), con la mesa, la luz y los sonidos del motor nuevo, y los aparatos comparados con las fotos (desde el 23 dic 2026).

FAI de Ingeniería Mecánica (encargado por el profesor el 23 dic 2026): publicados el circuito RLC y los péndulos acoplados (24 dic 2026), en 3D con el motor nuevo, con la misma física y el mismo código de montaje que la versión con código. Ahora, el péndulo de Pohl (oscilaciones amortiguadas) y los modos normales de la cuerda, que se copian de Mecánica Clásica y de Acústica y Fluidos, y la ley de Hooke, que parte de la del Laboratorio de Física. El péndulo simple espera a la de Física. En `fai_sop.js`, el material de los péndulos acoplados: base de tres brazos gris con desconchones, varilla de acero, nuez con gancho y mando de disco, pesa de latón de 50 g, portapesas de 10 g con pesas de ranura e hilo con nudos, lazos y cabos. Módulos propios del RLC, por si sirven a alguien: `fai_osc.js`, `fai_gen.js`, `fai_caj.js` (la caja de décadas naranja, con sus 28 interruptores), `fai_pro.js` y `fai_con.js` (clavijas apilables, cocodrilos, sonda, empalme en Y y cables); `fai_pal.js` dibuja todos los plásticos y metales lisos en una sola llamada y trae un modelador en milímetros.

Circuitos (encargado por el profesor el 23 dic 2026): las cinco que faltan, con el motor nuevo: manejo básico del osciloscopio, teorema de Thévenin, máxima transferencia de potencia, dinámica de circuitos RC (también para Electromagnetismo) y medición de impedancias. La ley de Ohm la hace Ampliación; aquí solo se enlazará. Publicadas: dinámica de circuitos RC (`app-cir-rc.html`, enlazada también en Electromagnetismo con `?lab=electromagnetismo`), manejo básico del osciloscopio (`app-cir-osciloscopio.html`), teorema de Thévenin (`app-cir-thevenin.html`) y máxima transferencia de potencia (`app-cir-potencia.html`). Ahora, medición de impedancias (`af/cir-imp`). Aparatos de las fotos del 30 oct 2026, que también salen en el circuito RLC de FAI, en módulos sueltos que cualquiera puede pedir en `mods`: osciloscopio digital de dos canales (`cir_osc.js`), generador de señales (`cir_gen.js`) y placa de inserción con resistencias, condensadores, bobinas, pinzas y sondas (`cir_pla.js`). La caja de décadas naranja es la de FAI (`fai_caj.js`). Ya están subidos y se pueden usar: se piden en `mods` detrás de `phy.js`, `emo_m2.js`, `emo_apa.js` y `emo_cab.js`, con `cir_base.js` el primero; `cir_sen.js` es lo que hace el osciloscopio (disparo, escalas, cursores, medidas y pantalla). Ejemplo de uso en `af/cir-banco`. Otros: `cir_pin.js` (la pantalla del osciloscopio, ampliada y con sus cursores), `cir_ban.js` (mandos y sonidos del osciloscopio y del generador), `cir_red.js` (la red de seis resistencias de Thévenin y de máxima potencia, piezas que van volando de un sitio a otro y hoja con el dibujo) y `cir_pol.js` (los alcances que le faltan al polímetro de `emo_pol.js`: 2, 200 kΩ y 2 mA; va detrás de él).

Física (un solo puesto, desde el 23 dic 2026): las siete prácticas pasan al motor 2, una a una. Publicadas: principio de Arquímedes (`af/fis-arq`), ley de Hooke (`af/fis-hoo`) y péndulo simple (`af/fis-pen`); FAI de Ingeniería Mecánica ya puede partir de las dos últimas. Ahora, rueda de Maxwell (se conservan la rueda, el soporte, el hilo y el rebote de la versión publicada, que al profesor le gustan mucho; no se toca la de Mecánica); después, plano inclinado, caída libre y leyes de Newton. Aparatos del laboratorio que pueden servir a otros: en `fis_apa.js`, el dinamómetro de tubo de 2 N con su muelle; en `fis_tub.js`, el tubo de la ley de Hooke, la nuez con gancho y mando azul y el pie negro de tres brazos; en `fis_vas.js`, las pesas ranuradas con su portapesas, la probeta de vidrio de base hexagonal y el paño blanco; en `fis_pen.js`, la nuez gris de fundición con palancas cromadas, el portaplacas forrado de corcho y la esfera de acero con su anilla; en `fis_vis.js`, `drawPers`, un recuadro en perspectiva (como `drawOrtho`, con una cámara de verdad).

Meteorología (encargado por el profesor el 23 dic 2026; deja de hacerlo otra IA y pasa al taller): todas las prácticas del bloque, rehechas con el motor nuevo. Calor latente y convección llevan dos apps: «App 1», la de Mattia (`app-calorimetria.html` y `app-conveccion.html`, tal como él las dejó), y «App 2», la nueva. Publicadas: coeficiente adiabático (`af/met-adi`, que también enlaza Termodinámica) y calor latente y calor específico (`af/met-cal`). Ahora, efecto invernadero (`af/met-inv`); después, irradiación solar, convección, curvas IDF y Earth.
