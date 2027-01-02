#!/bin/bash
# ensayo.sh nombre página… : sube las páginas de prueba (_p_app-….html, las de pon.py … prueba) a la rama ensayo-nombre, para medirlas en el navegador sin publicar nada. Dice el commit, que es lo que se le da a PAR.va
cd /home/claude/w/webrepo || exit 1; N=$1; shift; export GIT_INDEX_FILE=/tmp/ensayo_$N.idx; rm -f $GIT_INDEX_FILE
git fetch -q origin main; P=$(git ls-remote origin refs/heads/ensayo-$N | cut -f1); [ -n "$P" ] && git fetch -q origin refs/heads/ensayo-$N; B=${P:-$(git rev-parse origin/main)}; git read-tree $B
for p in "$@"; do [ -f _p_$p ] || { echo "falta _p_$p"; exit 1; }; git update-index --add --cacheinfo 100644,$(git hash-object -w _p_$p),$p; done
C=$(git commit-tree $(git write-tree) -p $B -m "ensayo: $*"); git push -q origin $C:refs/heads/ensayo-$N && echo $C
