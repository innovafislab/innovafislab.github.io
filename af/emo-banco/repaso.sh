#!/bin/bash
# repaso.sh <app>: monta la práctica con el motor de ahora y pasa todas las pruebas: nombres repetidos, errores, comportamiento, medidas de un alumno, colisiones en los dos formatos, caras del revés y vistas de cerca → /tmp/rep_<app>.log y scr/ce_<app>.jpg
A=$1; L=/tmp/rep_$A.log; F="agent-proxy\|accounts.google\|If a host\|Allowed domains\|Use the Read\|same thing"; cd /home/claude/w/af; { echo "== $A"; python3 common/emo_build.py $A /home/claude/w/webrepo/_$A.html; python3 t/dup.py /home/claude/w/webrepo/_$A.html
cd t; echo "-- comportamiento"; timeout 900 node ${A}_beh.js 2>&1 | grep -v "^ok \|$F"; echo "-- medidas"; timeout 900 node /home/claude/w/af/emo-banco/medh.js $A 1 2>&1 | grep -v "$F" | cut -c1-900
cd ..; echo "-- colisiones"; bash emo-banco/fisv.sh $A s 2>&1 | grep "CRUZA\|FLOTA\|VUELCA\|PEND\|EXC\|rror" | cut -c1-220; bash emo-banco/fisv.sh $A v 2>&1 | grep "CRUZA\|FLOTA\|VUELCA\|PEND\|EXC\|rror" | cut -c1-220
cd t; echo "-- caras"; node ../emo-banco/caras.js _$A.html 2>&1 | grep -v "$F" | awk '$1>.17' | head -12; echo "-- vistas"; node ../emo-banco/cercas.js $A 2>&1 | grep -v "$F"; echo FIN; } > $L 2>&1
