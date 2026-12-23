# Quién lleva cada bloque

| Puesto | Bloque de `laboratorios.html` | Archivos en `main` | Carpetas y módulos en `taller` |
|---|---|---|---|
| 1 | Acústica y Fluidos (`#fluidos`) y el motor común | `app-flu-*` | `af/common/`, `af/f/`, `af/t/` y las diez carpetas actuales |
| Meteorología | Meteorología y Clima (`#meteo`) | `app-met-*`, `app-calorimetria.html`, `app-conveccion.html` | no usa el taller |
| Termodinámica | Termodinámica y Física Estadística (`#termo`) | `app-tfe-*` | `af/tfe-*`, `af/common/tfe_*.js` |
| Electromagnetismo | Electromagnetismo (`#electromagnetismo`) | `app-emo-*` | `af/emo-*`, `af/common/emo_*.js` |
| Cuántica | Física Cuántica (`#cuantica`) | `app-cua-*` | `af/cua-*`, `af/common/cua_*.js` |
| Mecánica | Mecánica Clásica (`#mecanica`) | `app-mec-*` | `af/mec-*`, `af/common/mec_*.js` |

## Bloques libres

El coordinador dice a cada puesto cuál le toca. Al empezar, se pasa su fila a la tabla de arriba y se sube este archivo antes de tocar nada más, para que los demás lo vean.

| Bloque | Archivos en `main` | Carpetas y módulos en `taller` |
|---|---|---|
| Circuitos Eléctricos (`#circuitos`) | `app-cir-*` | `af/cir-*`, `af/common/cir_*.js` |
| Física Aplicada, IOI (`#faioi`) | `app-ioi-*` | `af/ioi-*`, `af/common/ioi_*.js` |
| Laboratorio de Física (`#fisica`) | `app-fis-*` | `af/fis-*`, `af/common/fis_*.js` |
| Ampliación de Física (`#ampliacion`) | `app-amp-*` | `af/amp-*`, `af/common/amp_*.js` |

Las simulaciones de FAI de Ingeniería Mecánica (`app-fai-*` y `online/`) no se tocan: están en uso. Los demás bloques no se tocan sin avisar antes al coordinador.

## Prácticas sin simulación

Electromagnetismo: inductancia de solenoides, curva de carga de un condensador, momento de espiras en campos magnéticos, capacidad de esferas metálicas, pérdidas por histéresis, efecto Hall en metales, puente de medida RLC.

Circuitos: manejo básico del osciloscopio, teorema de Thévenin, máxima transferencia de potencia, dinámica de circuitos RC, medición de impedancias.

Termodinámica: equivalente mecánico del calor, capacidad calorífica de los gases, capacidad calorífica de los metales, expansión de Joule-Thomson.

«Dinámica de circuitos RC» está en Circuitos y en Electromagnetismo: la hace quien lleve Circuitos (`app-cir-rc.html`) y la enlaza en los dos sitios.

## En marcha

Cada uno apunta aquí la práctica que tiene entre manos y la fecha, y la quita al publicarla.

Termodinámica, primer puesto: ha pasado a Física Cuántica (23 dic 2026). El equivalente mecánico del calor queda libre y a medias en `af/tfe-mec` (lo hecho y lo que falta, en su `NOTAS.md`); la de los gases, también libre.

Termodinámica, segundo puesto (para no repetir, empieza por el final de la lista): expansión de Joule-Thomson y, después, capacidad calorífica de los metales (desde el 23 dic 2026). La de los gases, la que antes quede libre de las dos.

Electromagnetismo: campo magnético terrestre y transformador, rehechos con el motor nuevo (desde el 23 dic 2026); después, las siete que faltan.

Cuántica: las nueve prácticas ya tienen simulación. Se rehacen ocho con el motor nuevo, con la misma física, los mismos mandos y la misma guía (el borrador cuántico se queda como está). Ahora, la banda prohibida del germanio (desde el 23 dic 2026).

Mecánica: las simulaciones del bloque, rehechas con el motor nuevo y con sonido (desde el 23 dic 2026), en este orden: momento y momento angular, teorema de Steiner, oscilaciones forzadas, rueda de Maxwell, giróscopo y vibración de cuerdas. Las tres que también están en IOI (momento y momento angular, Steiner y giróscopo) las hace Mecánica como `app-mec-*`: quien lleve IOI no tiene que repetirlas, solo enlazarlas.
