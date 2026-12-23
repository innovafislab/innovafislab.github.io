#!/bin/bash
# vistas.sh <app> : las vistas de siempre en todos los tamaños, para mirarlas juntas (z1: ordenador; z2: móviles)
A=$1; J2=${2:-'__app.MED.show()'}; J3=${3:-'document.getElementById("augBtn").click()'}
q(){ grep -v "agent-proxy\|google\|llowed\|README\|same thing\|connect_rej"; }
j(){ python3 -c "import json,sys;print(json.dumps(json.loads(sys.argv[1])))" "$1"; }
L=$(python3 -c "import json,sys;print(json.dumps([['a',''],['g',sys.argv[2],700],['w','__app.setAug(false);'+sys.argv[1],700]]))" "$J2" "$J3")
export P=_$A.html
(timeout 400 node multi.js 1366 700 1 v_D "$L"; timeout 300 node multi.js 1920 950 1 v_X '[["a",""]]'; timeout 300 node multi.js 1366 700 1 v_K "$L" dk) 2>&1 | q
(timeout 400 node multi.js 390 844 2 v_T "$L"; timeout 400 node multi.js 844 390 2 v_L "$L"; timeout 300 node multi.js 360 640 2 v_S '[["a",""]]'; timeout 300 node multi.js 820 1180 1 v_P '[["a",""]]') 2>&1 | q
python3 sheet.py z1.png 2 1960 v_Dg.png v_Dw.png v_Ka.png v_Kw.png
python3 sheet.py z2.png 5 1960 v_Ta.png v_Tg.png v_Tw.png v_Sa.png v_Pa.png
python3 sheet.py z3.png 2 1960 v_La.png v_Lw.png v_Lg.png v_Xa.png
