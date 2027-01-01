#!/bin/bash
# ver.sh nombre ancho alto muestras vista [pelo] [pupila] : retrata y pone un fondo
cd /home/claude/w/gato; ven=/home/claude/w/far/ven/bin/python; $ven py/escena.py sal/$1.png $2 $3 $4 $5 ${6:--} ${7:-.35} 2>&1 | grep -i "error\|Traceback\|line\|Saved" | grep -v "^Fra" | tail -5
python3 - $1 <<'P'
import sys
from PIL import Image
i=Image.open('/home/claude/w/gato/sal/%s.png'%sys.argv[1]).convert('RGBA');o=Image.new('RGBA',i.size,'#a9a79c');o.alpha_composite(i);o.convert('RGB').save('/tmp/%s.png'%sys.argv[1])
P
