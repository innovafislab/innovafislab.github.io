#!/bin/bash
# los seis trozos de 60 grados, con un grado de más por cada lado; se salta los que ya estén
# BL: un python con el módulo bpy de Blender (pip install bpy). Después: $BL une.py; $BL junta.py 1.28 ../common/fis_fondo2.js 84
cd "$(dirname "$0")"; mkdir -p tr; D=$PWD/tr; BL=${BL:-/home/claude/w/mano/bl/bin/python}
for a in 0 -60 60 -120 120 -180; do b=$((a+61)); a0=$((a-1)); [ -f tr/t$a.exr ] && continue; FOC=1.8 $BL lab.py $D/_t$a.exr 744 ${1:-96} $a0 $b -34 34 > tr/log$a.txt 2>&1 && mv tr/_t$a.exr tr/t$a.exr; done; echo fin > tr/fin
