#!/bin/bash
# planT.sh <app> <js> <nombre>: el montaje visto desde arriba, solo en vertical → scr/<nombre>.jpg (C=centro, Z=distancia; NB=1: sin montar)
A=$1; cd /home/claude/w/af/t; [ -z "$NB" ] && python3 ../common/emo_build.py $A /home/claude/w/webrepo/_$A.html | tail -1; export P=_$A.html; rm -f pt_*.png; H="document.querySelectorAll('#pinL,.mctl,.ctls,header').forEach(e=>e.style.opacity=0);document.body.classList.add('noside');"
L=$(python3 -c "import json,sys;print(json.dumps([['x',sys.argv[1],400],['',sys.argv[2],300]]))" "$H$2" "__app.view(0,1.449,${Z:-1.45},${C:-0,0,-.08})"); timeout 110 node ../emo-banco/multi.js ${W:-900} ${HH:-1250} 1 pt_ "$L" 2>&1 | grep -v "proxy\|ERR_FAILED\|accounts.google\|If a host\|Allowed domains\|Use the Read\|ReadPixels"
convert pt_.png -quality 88 /home/claude/w/scr/$3.jpg; rm -f pt_*.png
