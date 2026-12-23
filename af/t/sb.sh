#!/bin/bash
# sb.sh app nombre 'js' : una vista grande ya afinada → sbx_<app>_<nombre>.png
python3 ../common/build.py $1 /home/claude/w/webrepo/_$1.html | tail -1
L=$(python3 -c "import json,sys;print(json.dumps([[sys.argv[1],'document.body.classList.contains(\"noside\")||document.querySelector(\"#gbtn\").click();'+sys.argv[2],900]]))" "$2" "$3")
AF=${AF-1} P=_$1.html timeout 500 node multi.js ${W:-1500} ${H:-900} ${D:-1} sbx_$1_ "$L" 2>&1 | grep -v "proxy\|connect_\|llowed\|README\|same thing"
