#!/bin/bash
# prev.sh <clave de cfg.json>...: vista previa de la viñeta con la página de prueba; deja pv_<app>.png (claro y oscuro)
cd /home/claude/w/vin/emo
for A in "$@"; do python3 - $A <<'P'
import json,sys
p='cfg.json';c=json.load(open(p));c[sys.argv[1]]['file']='_emo-'+sys.argv[1]+'.html';json.dump(c,open(p,'w'),ensure_ascii=False,indent=1)
P
timeout 400 node cap.js $A 2>/dev/null; python3 mk.py ver $A
python3 -c "
from PIL import Image
a=Image.open('pv_lt.png');b=Image.open('pv_dk.png');o=Image.new('RGB',(1930,600),'red');o.paste(a,(0,0));o.paste(b,(970,0));o.save('pv_$A.png')"; done
