#!/bin/bash
# pubv.sh "descripción" <clave de vin/emo/cfg.json>…: rehace solo las viñetas (captura y tarjeta), sin tocar las apps, y las publica en main (nunca con force). Sirve también para las prácticas de este bloque cuya app es de otro
D=$1; shift; W=/home/claude/w/webrepo; git -C $W pull -q --rebase --autostash origin main; cd /home/claude/w/vin/emo
for K in "$@"; do timeout 1500 node cap.js $K 2>/dev/null; python3 mk.py go $K; N=$(python3 -c "import json;print(json.load(open('cfg.json'))['$K']['name'])"); for f in $W/img/vinetas/$N.webp $W/img/vinetas/$N-dk.webp; do [ "$(stat -c%s $f)" -gt 9000 ] || { echo "viñeta vacía: $f"; exit 1; }; done; done
cd $W; git add laboratorios.html img/vinetas; git status --short | grep -v "^??"; git commit -q -m "Electromagnetismo: $D

$(cat ~/.firma 2>/dev/null)"
for i in 1 2 3 4 5; do git pull -q --rebase --autostash origin main && git push -q origin main && break; sleep $((RANDOM % 8 + 3)); done
git log --oneline -1; git status -sb | head -1
