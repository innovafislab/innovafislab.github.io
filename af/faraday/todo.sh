#!/bin/bash
# todo.sh : las cinco imágenes de Faraday, a doble tamaño: entero y peinado; la cabeza, con el pelo cada vez más de punta y más sorprendido
cd /home/claude/w/far
P=ven/bin/python
for k in 0 1 2 3 4; do
 t=$($P -c "print($k/4)"); e=$($P -c "
import json;s=$k/4;s=s*s*(3-2*s);A={'mouth-corner-puller':(.30,.10),'mouth-parling':(0,.35),'eye-left-opened-up':(.55,1.7),'eye-right-opened-up':(.55,1.7),'eyebrows-left-up':(.25,1.4),'eyebrows-right-up':(.25,1.4),'eyebrows-left-inner-up':(0,.6),'eyebrows-right-inner-up':(0,.6)};print(json.dumps({q:a+(b-a)*s for q,(a,b) in A.items()}))")
 $P py/cuerpo.py "$e" cuerpo_f$k.npz >/dev/null; $P py/pelo.py /home/claude/w/far/pf$k.npz $t 30000 | tail -1
 if [ $k = 0 ]; then CUERPO=cuerpo_f0.npz $P py/escena.py /home/claude/w/far/sal/F0.png 1024 1536 ${N:-64} todo pf0.npz 2>&1 | grep -i "error\|saved"
 else CUERPO=cuerpo_f$k.npz TROZO=0.21875,0.78125,0.61458333,0.98958333 $P py/escena.py /home/claude/w/far/sal/F$k.png 1024 1536 ${N:-64} todo pf$k.npz 2>&1 | grep -i "error\|saved"; fi
done
