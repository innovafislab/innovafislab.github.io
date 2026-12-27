#!/bin/bash
# La tela del paraguas de Curvas IDF, de principio a fin (un minuto): af/met-idf/paraguas/haz.sh
# tela.c calcula las arrugas y escribe el mapa de radios; mapas.c pone la cinta y calcula la luz que llega a cada punto; datos.py lo empaqueta en common/met_paraguas_d.js
# Para otra tela: el largo y el grueso, en P y LY (tela.c); cuánta sobra, en Exx, Eyy y Exy; por dónde va la cinta, YS; hacia dónde mira su extremo, el número que se le da a mapas
cd "$(dirname "$0")" && T=$(mktemp -d) && cp tela.c mapas.c datos.py "$T" && D=$PWD && cd "$T" && for f in tela mapas; do gcc -O3 -march=native -ffast-math -fopenmp $f.c -o $f -lm || exit 1; done && ./tela 6000 && ./mapas 3.45 && python3 datos.py 68 && cp met_paraguas_d.js "$D/../../common/" && rm -rf "$T"
