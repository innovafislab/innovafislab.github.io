# pub.sh app página "mensaje": sube las fuentes a la rama taller, monta con lo último de todos, comprueba la consola (si no sale «bien», no publica) y sube la web
cd /home/claude/w; F=$(cat ~/.firma)
cd taller; git add -A; git commit -q -m "$3" -m "$F"; git fetch -q origin taller; git rebase --autostash FETCH_HEAD >/tmp/reb.txt 2>&1 || { tail -3 /tmp/reb.txt; echo "CONFLICTO en taller: no se publica"; exit 1; }
cd ../webrepo; git pull -q --rebase --autostash || { echo "CONFLICTO en la web: no se publica"; exit 1; }
cd ..; python3 af/common/build.py $1 || exit 1; R=$(node af/t/consola.js $2 2>&1 | grep -v "agent\|google\|llowed\|README\|same thing"); echo "$R" | head -4 | cut -c1-300; echo "$R" | grep -q "^$2 bien" || { echo "NO SE PUBLICA: $2"; exit 1; }
cd webrepo; git add $2.html img/vinetas laboratorios.html; git commit -q -m "$3" -m "$F"; for i in 1 2 3 4; do git pull -q --rebase --autostash && git push -q 2>/dev/null && break; sleep $((i*3)); done; git log --oneline -1; git status -sb | head -1
cd ../taller; git push -q origin HEAD:taller || { git fetch -q origin taller; git rebase --autostash FETCH_HEAD | tail -1; git push -q origin HEAD:taller; }; git log --oneline -1; git status -sb | head -1
