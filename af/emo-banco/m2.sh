#!/bin/bash
# m2.sh <app> <W> <H> <dpr> <nombre> [js]: la práctica con el motor 2, afinada, tal como se ve → scr/<nombre>.jpg (NB=1: sin montar; CR=recorte)
A=$1; cd /home/claude/w/af/t; [ -z "$NB" ] && python3 ../common/emo_build.py $A /home/claude/w/webrepo/_$A.html | tail -1
L=$(python3 -c "import json,sys;print(json.dumps([['',sys.argv[1],700]]))" "$6"); rm -f mm_$5_.png; P=_$A.html AF=1 timeout ${TO:-280} node multi.js $2 $3 $4 mm_$5_ "$L" 2>&1 | grep -v "proxy\|accounts.google\|If a host\|Allowed domains\|Use the Read\|^afina"
[ -f mm_$5_.png ] && convert mm_$5_.png ${CR:+-crop $CR +repage} -quality 91 /home/claude/w/scr/$5.jpg && rm mm_$5_.png; ls -la /home/claude/w/scr/$5.jpg | cut -c20-
