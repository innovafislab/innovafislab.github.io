#!/bin/bash
# publica.sh "<título de la práctica>" "<descripción del commit>": como af/pub.sh, pero la página pasa por cierra.js, porque además es la plantilla de todas las demás
set -e; A=amp-cmg; W=/home/claude/w/webrepo; F=app-amp-campo-magnetico.html; git -C $W pull -q --rebase --autostash origin main
cd /home/claude/w/af/common; python3 build.py $A $W/_$A.html; node --expose-internals ../$A/cierra.js $W/_$A.html $W/$F $W/_cierre.html; mv $W/_cierre.html $W/$F
python3 - <<'PY'
import json
p='/home/claude/w/vin/af/cfg.json';c=json.load(open(p));c['amp-cmg']['file']='app-amp-campo-magnetico.html';json.dump(c,open(p,'w'),ensure_ascii=False,indent=1)
PY
cd /home/claude/w/vin/af; timeout 400 node cap.js $A 2>/dev/null; python3 mk.py go $A; node card.js $A 2>/dev/null | tail -8
cd $W; git add "$F" laboratorios.html img/vinetas; git status --short | head -8; [ -n "$SOLO" ] && exit 0; git commit -q -m "Ampliación de Física: $1

$2

$(cat ~/.firma 2>/dev/null)"
for i in 1 2 3 4; do git pull -q --rebase --autostash origin main && git push -q origin main && break; sleep $((RANDOM % 8 + 3)); done
git log --oneline -1; git fetch -q; git status -sb | head -1
