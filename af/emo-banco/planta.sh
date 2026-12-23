#!/bin/bash
# planta.sh <app> [js]: el montaje visto desde arriba, en apaisado y en vertical → scr/pl_<app>.jpg
A=$1; J=$2; cd /home/claude/w/af/t; [ -z "$NB" ] && python3 ../common/emo_build.py $A /home/claude/w/webrepo/_$A.html | tail -1; export P=_$A.html; rm -f pq_*.png; H="document.querySelectorAll('#pinL,.mctl,.ctls,header').forEach(e=>e.style.opacity=0);"
F="proxy\|ERR_FAILED\|accounts.google\|If a host\|Allowed domains\|Use the Read\|ReadPixels"
for d in "1300 800 a" "900 1250 b"; do set -- $d; L=$(python3 -c "import json,sys;print(json.dumps([['x',sys.argv[1],500],['',sys.argv[2],400]]))" "$H$J" "const g=document.querySelector('#gbtn');if(innerWidth>820&&!document.body.classList.contains('noside'))g.click();__app.view(0,1.449,${Z:-1.35},${C:-0,0,-.02})"); timeout 200 node ../emo-banco/multi.js $1 $2 1 pq_$3_ "$L" 2>&1 | grep -v "$F"; done
convert pq_a_.png pq_b_.png -background white -gravity north +append -quality 88 /home/claude/w/scr/pl_$A.jpg; rm -f pq_*.png
