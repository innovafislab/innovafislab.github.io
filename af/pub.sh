#!/bin/bash
# pub.sh <carpeta de la app> "<título de la práctica>" "<descripción del commit>": monta la página definitiva, rehace la viñeta (cfg.json ya preparado, eq_<app>.json medido), cambia la tarjeta y publica en main.
# Firma del commit: el contenido de ~/.firma (una o dos líneas), si existe
set -e; A=$1; W=/home/claude/w/webrepo; git -C $W pull -q --rebase --autostash origin main; cd /home/claude/w/af/common; python3 build.py $A
F=$(python3 -c "import json;print(json.load(open('/home/claude/w/af/$A/app.json'))['file'])")
B=$(python3 -c "import json;print(json.load(open('/home/claude/w/af/$A/app.json')).get('labn','Acústica y Fluidos'))")
python3 - "$A" "$F" <<'PY'
import json,sys
p='/home/claude/w/vin/af/cfg.json';c=json.load(open(p));c[sys.argv[1]]['file']=sys.argv[2];json.dump(c,open(p,'w'),ensure_ascii=False,indent=1)
PY
cd /home/claude/w/vin/af; timeout 400 node cap.js $A 2>/dev/null; python3 mk.py go $A; node card.js $A 2>/dev/null | tail -8
cd $W; git add "$F" laboratorios.html img/vinetas; git status --short | head -8; git commit -q -m "$B: $2

$3

$(cat ~/.firma 2>/dev/null)"
for i in 1 2 3 4; do git pull -q --rebase --autostash origin main && git push -q origin main && break; sleep $((RANDOM % 8 + 3)); done
git log --oneline -1; git fetch -q; git status -sb | head -1
