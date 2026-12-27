#!/bin/bash
# como trozos.sh, para el fondo casi nítido de Maxwell (27 dic 2026): 18 puntos por grado y el diafragma mucho más cerrado. Deja los trozos en D
cd "$(dirname "$0")"; D=${D:-/home/claude/w/fo3}; mkdir -p $D; BL=${BL:-/home/claude/w/bvenv/bin/python}
for a in ${2:--60 0 60 120 -120 -180}; do b=$((a+61)); a0=$((a-1)); [ -f $D/t$a.exr ] && continue; NIT=1 FOC=${FOC:-9} $BL lab.py $D/_t$a.exr 1116 ${1:-40} $a0 $b -34 34 > $D/log$a.txt 2>&1 && mv $D/_t$a.exr $D/t$a.exr; done; echo fin > $D/fin
