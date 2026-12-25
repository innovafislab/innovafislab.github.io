# pub10.sh "mensaje" [prácticas] : las diez de Acústica y Fluidos (o las que se digan) de una vez, en un solo cambio de la web. Como pub1.sh: sin «bien» en todas, no se publica nada
M=$1; shift; cd /home/claude/w; F=$(cat ~/.firma)
declare -A P=([rot]=liquido-rotacion [vac]=vaciado-deposito [vis]=viscosidad-agua [dar]=darcy-weisbach [arq]=arquimedes [ten]=tension-superficial [den]=densidad-temperatura [mod]=modos-normales [vib]=vibracion-cuerdas [ond]=ondas-sonoras)
L=${@:-rot vac vis dar arq ten den mod vib ond}
cd taller; git add -A; git commit -q -m "$M" -m "$F"; git fetch -q origin taller; git rebase --autostash FETCH_HEAD >/tmp/reb.txt 2>&1 || { tail -3 /tmp/reb.txt; echo "CONFLICTO en taller: no se publica"; exit 1; }
cd ../webrepo; git pull -q --rebase --autostash || { echo "CONFLICTO en la web: no se publica"; exit 1; }
cd ..; N=(); for a in $L; do python3 af/common/build.py $a >/dev/null || { echo "no se monta $a"; exit 1; }; N+=(app-flu-${P[$a]}); done
R=$(node af/t/consola.js "${N[@]}" 2>&1 | grep "^app-flu"); echo "$R" | cut -c1-200; for n in "${N[@]}"; do echo "$R" | grep -q "^$n bien" || { echo "NO SE PUBLICA: $n"; exit 1; }; done
cd webrepo; for n in "${N[@]}"; do git add $n.html; done; git commit -q -m "$M" -m "$F"; for i in 1 2 3 4 5; do git pull -q --rebase --autostash && git push -q 2>/dev/null && break; sleep $((i*3)); done; git log --oneline -1 | cat; git status -sb | head -1
cd ../taller; for i in 1 2 3; do git push -q origin HEAD:taller 2>/dev/null && break; git fetch -q origin taller; git rebase --autostash FETCH_HEAD | tail -1; done; git log --oneline -1 | cat; git status -sb | head -1
