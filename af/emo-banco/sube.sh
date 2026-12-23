#!/bin/bash
# sube.sh "mensaje": guarda en la rama taller lo de este bloque y escribe la versión (para monta.js). Si otro sube a la vez, se vuelve a intentar
cd /home/claude/taller && git add -A af/common/emo_* af/emo-* af/f/emo-* af/t/emo-* vin/emo && git commit -qm "Electromagnetismo: $1"
for i in 1 2 3 4 5; do git pull --rebase -q 2>/dev/null; git push -q origin HEAD:taller 2>/dev/null && break; sleep $((i*2)); done
git fetch -q; [ "$(git rev-parse HEAD)" = "$(git rev-parse origin/taller)" ] || echo "sin subir"; git rev-parse HEAD
