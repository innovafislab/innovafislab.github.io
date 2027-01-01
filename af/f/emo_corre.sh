#!/bin/bash
# emo_corre.sh <app> [-v]: lo mismo que corre.sh, para las prácticas de Electromagnetismo, que se montan con common/emo_build.py (con build.py no arrancan: les faltan los módulos del bloque)
cd /home/claude/w/af; PHX=1 python3 common/emo_build.py $1 /home/claude/w/webrepo/_f_$1.html >/dev/null; cd f; node fis.js $1 2>&1 | grep -v "agent\|google\|llowed\|README\|same thing\|connect_rej\|TODO BIEN"; [ -f $1.json ] && grep -q '"vertical"' $1.json && node fis.js $1 393 714 2>&1 | grep "EXC\|MAL\|rror"; python3 fis.py $1 $2; [ -d out/$1_v ] && python3 fis.py $1_v $2; true
