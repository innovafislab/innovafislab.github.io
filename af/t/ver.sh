#!/bin/bash
# ver.sh <app> <W> <H> <dpr> <columnas> '[["a","js",ms],...]' [dk]: monta la app, mira nombres repetidos, saca las vistas y las junta en z.png (borra antes la anterior)
A=$1; cd /home/claude/w/af/t; rm -f z.png zz_*.png; python3 ../common/build.py $A /home/claude/w/webrepo/_$A.html; D=$(python3 dup.py /home/claude/w/webrepo/_$A.html); [ "$D" = OK ] || { echo "$D"; exit 1; }
P=_$A.html timeout ${T0:-112} node multi.js $2 $3 $4 zz_ "$6" $7 > /tmp/ver.txt 2>&1; grep -v "agent-proxy\|google\|llowed\|README\|same thing\|connect_rej" /tmp/ver.txt | cut -c1-600 | head -12
python3 sheet.py z.png $5 1960 $(python3 -c "import json,sys;print(' '.join('zz_'+q[0]+'.png' for q in json.loads(sys.argv[1])))" "$6")
