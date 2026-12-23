#!/bin/bash
# m2v.sh <app> nombre:az,el,dist,x,y,z[:js]…: varias vistas de la escena, afinadas, en una sola carga → scr/<nombre>.jpg (NB=1: sin montar; W, H, D: tamaño)
A=$1; shift; cd /home/claude/w/af/t; [ -z "$NB" ] && python3 ../common/emo_build.py $A /home/claude/w/webrepo/_$A.html | tail -1
L=$(python3 - "$@" <<'PY'
import sys,json
o=[]
for a in sys.argv[1:]:
    n,v,*j=a.split(':',2);js=(j[0]+';' if j else '')+'document.querySelectorAll(".pin,.mctl,.ctls,.foto").forEach(e=>e.style.visibility="hidden");__app.view('+v+')'
    o.append([n,js,600])
print(json.dumps(o))
PY
); rm -f mv_*.png; P=_$A.html AF=1 timeout ${TO:-290} node multi.js ${W:-1180} ${H:-780} ${D:-1.25} mv_ "$L" 2>&1 | grep -v "proxy\|accounts.google\|If a host\|Allowed domains\|Use the Read\|^afina"
for f in mv_*.png; do [ -f "$f" ] && n=$(echo $f | sed 's/mv_//;s/\.png//') && convert "$f" -gravity northwest -crop ${CR:-70%x90%+16+82} +repage -quality 90 /home/claude/w/scr/$n.jpg && rm "$f" && ls -la /home/claude/w/scr/$n.jpg | cut -c20-; done
