#!/bin/bash
# sube.sh "mensaje": guarda en la rama taller lo de este bloque y escribe la versión (para monta.js)
cd /home/claude/taller && git add -A af/common/emo_* af/emo-* && git commit -qm "Electromagnetismo: $1"; git pull --rebase -q && git push -q origin HEAD:taller 2>&1 | grep -v "agent-proxy" ; git rev-parse HEAD
