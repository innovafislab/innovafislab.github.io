#!/bin/bash
# prepara.sh: deja listo el sitio de trabajo en /home/claude/w (ver LEEME.md). Se puede lanzar otra vez sin problema
set -e; W=/home/claude/w; cd $W
[ -e af ] || ln -s taller/af af; [ -e vin ] || ln -s taller/vin vin
gcc -O3 -march=native -o af/f/fis af/f/fis.c -lm; mkdir -p af/f/out
grep -qxF '_*.html' webrepo/.git/info/exclude 2>/dev/null || echo '_*.html' >> webrepo/.git/info/exclude
curl -s -o /dev/null localhost:8790/ || (cd webrepo && setsid nohup python3 -m http.server 8790 >/dev/null 2>&1 &)
sleep 1; curl -s -o /dev/null -w "servidor local: %{http_code}\n" localhost:8790/laboratorios.html
python3 -c "import numpy,PIL" && ls /opt/npm-tools/node_modules/playwright >/dev/null && which google-chrome && echo listo
