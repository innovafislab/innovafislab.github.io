#!/bin/bash
# pub.sh "<descripción del commit>": monta «Observación con Earth», rehace la viñeta (met-ear en vin/af/cfg.json) y publica en main. No vale af/pub.sh, que monta con el motor
set -e; W=/home/claude/w/webrepo; git -C $W pull -q --rebase --autostash origin main; python3 /home/claude/w/af/met-ear/monta.py
python3 - <<'P'
import json
p='/home/claude/w/vin/af/cfg.json';c=json.load(open(p,encoding='utf8'));c['met-ear']['file']='app-met-earth.html';json.dump(c,open(p,'w',encoding='utf8'),ensure_ascii=False,indent=1)
P
cd /home/claude/w/vin/af; timeout 400 node cap.js met-ear 2>/dev/null; python3 mk.py go met-ear; node card.js met-ear 2>/dev/null | tail -8
cd $W; git add app-met-earth.html laboratorios.html img/vinetas lib/meteo/tierra; git status --short | head -30; git commit -q -m "Meteorología y Clima: Observación con Earth

$1

$(cat ~/.firma 2>/dev/null)"
for i in 1 2 3 4; do git pull -q --rebase --autostash origin main && git push -q origin main && break; sleep $((RANDOM % 8 + 3)); done
git log --oneline -1; git fetch -q; git status -sb | head -1
