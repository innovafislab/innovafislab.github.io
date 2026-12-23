#!/bin/bash
# sube las páginas de prueba a mi rama temporal
cd /home/claude/w/pru; for a in "$@"; do cp ../webrepo/_$a.html $a.html; done; git add -A; git commit -q --amend -m "Pruebas de rendimiento (temporal)"; git push -q -f origin HEAD:refs/heads/pruebas-af 2>/dev/null; echo "https://raw.githubusercontent.com/innovafislab/innovafislab.github.io/$(git rev-parse HEAD)/"
