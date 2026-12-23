#!/bin/bash
# par.sh <app> nombre:vista… : la misma vista con la página publicada (a) y con la de trabajo (b); mide la diferencia
cd /home/claude/w/af; A=$1; shift
F=$(python3 -c "import json;print(json.load(open('$A/app.json'))['file'])")
cp ../webrepo/$F ../webrepo/_$A.html; NB=1 python3 f/cerca.py $A "$@" >/dev/null; for v in "$@"; do n=${v%%:*}; mv t/ce_${A}_$n.png t/pa_${A}_$n.png; done
python3 f/cerca.py $A "$@" | tail -3
for v in "$@"; do n=${v%%:*}; python3 -I - t/pa_${A}_$n.png t/ce_${A}_$n.png <<'P'
import sys,cv2,numpy as np
a,b=[cv2.imread(x) for x in sys.argv[1:3]];d=cv2.absdiff(a,b).max(2);print(sys.argv[2],'media',round(float(d.mean()),2),'p99',np.percentile(d,99),'>12:',round(float((d>12).mean()*100),2),'%')
cv2.imwrite(sys.argv[2].replace('ce_','pd_'),np.hstack([a,b]))
P
done
