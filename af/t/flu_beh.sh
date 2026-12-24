#!/bin/bash
# comportamiento de varias prácticas seguidas, solo lo que falla: bash af/t/flu_beh.sh rot vac …  (sin nombres, las diez de Acústica y Fluidos). Usa las páginas de trabajo, _<práctica>.html
cd /home/claude/w/af/t; [ $# = 0 ] && set -- rot vac vis dar arq ten den mod vib ond
for a in "$@"; do r=$(P=_$a.html timeout 280 node ${a}_beh.js 2>&1 | grep "^MAL\|consola\|EXC"); echo "== $a $r"; done
