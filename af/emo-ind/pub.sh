#!/bin/bash
# pub.sh "descripción": la Inducción de Electromagnetismo, rehecha con lo último de af/amp-ind y publicada en main (nunca con force). Lo pasa quien cambie Inducción en Ampliación, después de publicar la suya, o quien cambie aquí la guía. Antes, para probarla: python3 gen.py; python3 ../common/build.py emo-ind /home/claude/w/webrepo/_emo-induccion.html; en af/t, node emo-ind_beh.js (y DEDO=1)
set -e; cd "$(dirname "$0")"; W=/home/claude/w/webrepo; git -C $W pull -q --rebase --autostash origin main; python3 gen.py; python3 ../common/build.py emo-ind; python3 ../common/ficha.py
cd $W; git add app-emo-induccion.html lib/ficha.js; git diff --cached --quiet && { echo "no hay nada que publicar"; exit 0; }
git commit -q -m "Electromagnetismo: Inducción electromagnética: ${1:-al día con la de Ampliación}

$(cat ~/.firma 2>/dev/null)"
for i in 1 2 3 4 5; do git pull -q --rebase --autostash origin main && git push -q origin main && break; sleep $((RANDOM % 8 + 3)); done
git log --oneline -1; git status -sb | head -1
