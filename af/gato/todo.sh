#!/bin/bash
# todo.sh : los cinco retratos, de peinado a de punta (sal/F0.png a F4.png), a 780 × 1140
cd /home/claude/w/gato; V=/home/claude/w/far/ven/bin/python; T=(0 .34 .54 .77 1); U=(.36 .43 .50 .56 .62)
for k in ${1:-0 4 2 1 3}; do python3 py/pelo.py pf$k.npz ${T[$k]} 1.6 | tail -1; nice -n 5 $V py/escena.py sal/F$k.png ${3:-780} ${4:-1140} ${2:-96} todo pf$k.npz ${U[$k]} 2>&1 | grep -i "error\|Saved"; done; echo FIN
