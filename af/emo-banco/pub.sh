#!/bin/bash
# pub.sh <carpeta de la app> <clave de vin/emo/cfg.json> "<descripción del commit>": monta la página definitiva con el motor del bloque, rehace la viñeta, cambia la tarjeta y publica en main (nunca con force)
set -e; A=$1; K=$2; W=/home/claude/w/webrepo; git -C $W pull -q --rebase --autostash origin main; cd /home/claude/w/af/common; python3 emo_build.py $A
F=$(python3 -c "import json;print(json.load(open('/home/claude/w/af/$A/app.json'))['file'])"); T=$(python3 -c "import json;print(json.load(open('/home/claude/w/af/$A/app.json'))['title'])")
python3 - "$K" "$F" <<'PY'
import json,sys
p='/home/claude/w/vin/emo/cfg.json';c=json.load(open(p));c[sys.argv[1]]['file']=sys.argv[2];json.dump(c,open(p,'w'),ensure_ascii=False,indent=1)
PY
cd /home/claude/w/vin/emo; timeout 1500 node cap.js $K 2>/dev/null; python3 mk.py go $K
N=$(python3 -c "import json;print(json.load(open('/home/claude/w/vin/emo/cfg.json'))['$K']['name'])"); for f in $W/img/vinetas/$N.webp $W/img/vinetas/$N-dk.webp; do [ "$(stat -c%s $f)" -gt 9000 ] || { echo "viñeta vacía: $f"; exit 1; }; done
cd $W; git add "$F" laboratorios.html img/vinetas; git status --short | head -8; git commit -q -m "Electromagnetismo: $T

$3

$(cat ~/.firma 2>/dev/null)"
for i in 1 2 3 4 5; do git pull -q --rebase --autostash origin main && git push -q origin main && break; sleep $((RANDOM % 8 + 3)); done
git log --oneline -1; git fetch -q; git status -sb | head -1
