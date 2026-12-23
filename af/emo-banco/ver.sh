#!/bin/bash
# ver.sh <app> nombre:az,el,dist,x,y,z[:js] … : monta la página, mira si arranca y saca las vistas afinadas a scr/<nombre>.jpg. AF=0: sin afinar
A=$1; shift; cd /home/claude/w/af; F="proxy\|ERR_FAILED\|accounts.google\|If a host\|Allowed domains\|Use the Read\|ReadPixels"
python3 common/emo_build.py $A /home/claude/w/webrepo/_$A.html | tail -1; cd t
E=$(timeout 70 node err.js _$A.html ${T:-3500} 2>&1 | grep -v "$F"); echo "$E" | head -14; echo "$E" | grep -q "app true" || exit 1
[ $# = 0 ] && exit 0; cd ..; V=1; [ "$AF" = 0 ] && V=; NB=1 AF=$V timeout ${TO:-330} python3 emo-banco/cerca.py $A "$@" 2>&1 | grep -v "$F\|^afina"
cd t; for v in "$@"; do n=${v%%:*}; [ -f ce_${A}_$n.png ] && convert ce_${A}_$n.png -crop +14+66 +repage -quality 88 /home/claude/w/scr/$n.jpg && rm ce_${A}_$n.png; done; ls -la --time-sort=yes /home/claude/w/scr/*.jpg 2>/dev/null | head -0; true
