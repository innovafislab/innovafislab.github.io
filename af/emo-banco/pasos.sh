#!/bin/bash
# pasos.sh <app> <ancho> <alto> <dpr> <nombre> 'js1' 'js2' …: abre la página una vez y saca una imagen después de cada trozo de código → scr/<nombre>_0.jpg, _1.jpg … NB=1: sin montar
A=$1; W=$2; H=$3; D=$4; N=$5; shift 5; cd /home/claude/w/af/t; F="proxy\|ERR_FAILED\|accounts.google\|If a host\|Allowed domains\|Use the Read\|ReadPixels\|afina"
[ -z "$NB" ] && python3 ../common/emo_build.py $A /home/claude/w/webrepo/_$A.html | tail -1; export P=_$A.html
L=$(python3 -c "import json,sys;print(json.dumps([[str(i),j,int(__import__('os').environ.get('ESP','500'))] for i,j in enumerate(sys.argv[1:])]))" "$@"); rm -f ps_*.png
timeout ${TO:-500} node ../emo-banco/multi.js $W $H $D ps_ "$L" 2>&1 | grep -v "$F"
for f in ps_*.png; do [ -f "$f" ] && convert "$f" ${CR:+-crop $CR +repage} -quality 87 /home/claude/w/scr/${N}_$(echo $f | sed 's/ps_//;s/\.png//').jpg && rm "$f"; done; ls /home/claude/w/scr/${N}_*.jpg | wc -l
