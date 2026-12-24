#!/bin/bash
# bash af/flu_pub.sh "mensaje": monta las diez de Acústica y Fluidos, mira la consola de cada una y las publica en main
set -e; cd /home/claude/w/webrepo; git pull -q --rebase --autostash origin main; cd /home/claude/w/af
for a in rot vac vis dar arq ten den mod vib ond; do python3 common/build.py $a >/dev/null; done
R=$(timeout 560 node t/consola.js app-flu-liquido-rotacion app-flu-vaciado-deposito app-flu-viscosidad-agua app-flu-darcy-weisbach app-flu-arquimedes app-flu-tension-superficial app-flu-densidad-temperatura app-flu-modos-normales app-flu-vibracion-cuerdas app-flu-ondas-sonoras 2>&1 | grep "^app-flu"); echo "$R"
[ $(echo "$R" | grep -c " bien$") = 10 ] || { echo "NO PUBLICO"; exit 1; }
cd /home/claude/w/webrepo; git add app-flu-*.html img/vinetas/flu-*.webp; git commit -qm "$1

$(cat ~/.firma 2>/dev/null)" || echo "sin cambios"; for i in 1 2 3 4; do git pull -q --rebase origin main && git push -q origin main && break; sleep 5; done; git log --oneline | head -1; git status -sb | head -1
