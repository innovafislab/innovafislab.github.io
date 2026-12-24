#!/bin/bash
# fisv.sh <app> [s|v]: como fis.sh, pero solo en apaisado (s) o en vertical (v), y sin límite de tiempo: para montajes con muchas posturas, en segundo plano
F="agent\|google\|llowed\|README\|same thing\|connect_rej\|TODO BIEN\|triángulos"; cd /home/claude/w/af; [ -n "$NB" ] || PHX=1 python3 common/emo_build.py $1 /home/claude/w/webrepo/_f_$1.html >/dev/null; cd emo-banco
if [ "$2" = v ]; then node fis.js $1 393 714 2>&1 | grep -v "$F"; cd ../f; python3 ../emo-banco/fis.py $1_v; else node fis.js $1 2>&1 | grep -v "$F"; cd ../f; python3 ../emo-banco/fis.py $1; fi; echo fin
