#!/bin/bash
# pubt.sh "<descripción>" [app…]: vuelve a montar y publica en main las prácticas del bloque (todas, si no se dice cuáles) sin rehacer sus viñetas: para cambios que no se ven en la primera imagen (sonidos, mandos, guía). Nunca con force
set -e; M=$1; shift; W=/home/claude/w/webrepo; L=${@:-emo-transformador emo-campo-terrestre emo-inductancia emo-carga-condensador emo-momento-espiras emo-histeresis emo-esferas emo-hall emo-puente-rlc emo-equipo-basico}
git -C $W pull -q --rebase --autostash origin main; cd /home/claude/w/af/common; for a in $L; do python3 emo_build.py $a | tail -1; git -C $W add $(python3 -c "import json;print(json.load(open('/home/claude/w/af/$a/app.json'))['file'])"); done
cd $W; git diff --cached --stat | tail -12; git commit -q -m "Electromagnetismo: $M

$(cat ~/.firma 2>/dev/null)"
for i in 1 2 3 4 5; do git pull -q --rebase --autostash origin main && git push -q origin main && break; sleep $((RANDOM % 8 + 3)); done
git log --oneline -1; git fetch -q; git status -sb | head -1
