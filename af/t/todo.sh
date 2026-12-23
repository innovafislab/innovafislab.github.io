#!/bin/bash
# todo.sh app 'js ventana' x z y : construye y pasa todas las pruebas de una app
A=$1;cd /home/claude/w/af/t;python3 ../common/build.py $A /home/claude/w/webrepo/_$A.html | tail -1
bash cola.sh $A "$2" 'document.getElementById("augBtn").click()' $3 $4 $5 >/dev/null 2>&1
F="proxy\|connect_\|llowed\|README\|same thing"
{ echo "== $A"; cat res_$A/beh.txt res_$A/gira.txt; P=_$A.html timeout 300 node det.js 2>&1; T=1 P=_$A.html timeout 300 node det.js 2>&1; cat res_$A/vistas.txt | grep -i "err\|mal"; } | grep -v "$F" | grep -v "^ok" > res_$A/res.txt; cat res_$A/res.txt
