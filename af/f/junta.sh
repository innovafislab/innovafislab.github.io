#!/bin/bash
# junta.sh <app> nombre... : junta t/ce_<app>_<nombre>.png en t/cej.png (dos columnas)
cd /home/claude/w/af/t; A=$1; shift; python3 - $A "$@" <<'P'
import sys
from PIL import Image
a=sys.argv[1];I=[Image.open(f'ce_{a}_{n}.png').convert('RGB') for n in sys.argv[2:]];I=[i.crop((14,66,i.width-14,i.height-12)) for i in I];w,h=I[0].size;n=len(I)
S=Image.new('RGB',(2*w+4,((n+1)//2)*(h+4)));[S.paste(i,((k%2)*(w+4),(k//2)*(h+4))) for k,i in enumerate(I)];S.save('cej.png')
P
