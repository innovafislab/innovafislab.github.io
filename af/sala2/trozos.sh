#!/bin/bash
# los seis trozos de 60 grados del laboratorio que se ve detrás, con un grado de más por cada lado, a 18 puntos por grado y con el diafragma bastante cerrado (FOC); se salta los que ya estén. Deja en D los trozos (t*.exr) y, de cada uno, dónde están los tableros de las mesas (m*.exr). Con dos núcleos tarda una hora
# BL: un python con el módulo bpy de Blender (pip install bpy). Después: $BL junta.py 1.28 ../common/fis_fondo2.js 76
cd "$(dirname "$0")"; D=${D:-/home/claude/w/fo3}; mkdir -p $D; BL=${BL:-/home/claude/w/bvenv/bin/python}; export NIT=1 FOC=${FOC:-9}
for a in -60 0 60 120 -120 -180; do b=$((a+61)); a0=$((a-1)); for q in t m; do [ -f $D/$q$a.exr ] && continue; g=lab.py; n=${1:-40}; [ $q = m ] && { g=mesas.py; n=32; }; $BL $g $D/_$q$a.exr 1116 $n $a0 $b -34 34 > $D/log_$q$a.txt 2>&1 && mv $D/_$q$a.exr $D/$q$a.exr; done; done; echo fin > $D/fin
