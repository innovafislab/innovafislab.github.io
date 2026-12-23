#!/bin/bash
# pant.sh <app> [js] : la página entera, como la ve el alumno: portátil (p1 1440×860, p2 1280×720) y móvil (m1 430×860, m2 393×714, h1 860×400) → scr/pp_<app>.jpg, pm_ y ph_. V="m1 h1": solo esas. AF=1: afinada. NB=1: sin montar
A=$1; J=${2:-}; cd /home/claude/w/af/t; F="proxy\|ERR_FAILED\|accounts.google\|If a host\|Allowed domains\|Use the Read\|ReadPixels\|afina"
[ -z "$NB" ] && python3 ../common/emo_build.py $A /home/claude/w/webrepo/_$A.html | tail -1; export P=_$A.html
L=$(python3 -c "import json,sys;print(json.dumps([['',sys.argv[1],600]]))" "$J"); S=/home/claude/w/scr; rm -f pn_*.png
declare -A D=([p1]="1440 860 1" [p2]="1280 720 1" [m1]="430 860 2" [m2]="393 714 2" [h1]="860 400 2" [g1]="1920 950 1")
for n in ${V:-p1 p2 m1 m2 h1}; do timeout 300 node ../emo-banco/multi.js ${D[$n]} pn_${n}_ "$L" 2>&1 | grep -v "$F"; done
[ -f pn_p1_.png ] || [ -f pn_p2_.png ] && convert $(ls pn_p?_.png) -append -quality 86 $S/pp_$A.jpg
[ -f pn_m1_.png ] || [ -f pn_m2_.png ] && convert $(ls pn_m?_.png) -background white -gravity north +append -resize x1500 -quality 86 $S/pm_$A.jpg
[ -f pn_h1_.png ] && convert pn_h1_.png -quality 86 $S/ph_$A.jpg; [ -f pn_g1_.png ] && convert pn_g1_.png -quality 86 $S/pg_$A.jpg; rm -f pn_*.png; true
