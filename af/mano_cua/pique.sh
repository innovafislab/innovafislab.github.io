#!/bin/bash
# pique.sh salida "tiempos" az el dist x y z [columnas] [dir] : el movimiento desde una cámara puesta a mano
cd /home/claude/w/mano; rm -f /tmp/pi_*.png; i=0; D=${10:-1}
./m.sh ev "camSet();if(MOV)acaba();if(S.pol!==($D>0?0:1))setPol($D>0?0:1,1);az=.68;el=.22;setPol($D>0?1:0);MOV.vel=0;az=$3;el=$4;dist=$5;TG.set($6,$7,$8);camSet();return 1" >/dev/null
for t in $2; do ./m.sh ev "MOV.t=$t;lleva(0);wSync();window.__draw=true;window.__frz=true;for(let k=0;k<2;k++){camSet();CAM.updateMatrixWorld();R3.setClearColor(SC.background,1);drawView(CAM,null);insDraw()}return 1" >/dev/null; ./m.sh foto /tmp/pi_$(printf %02d $i).png 15 68 853 510 >/dev/null; i=$((i+1)); done
python3 - $1 ${9:-3} "$2" <<'P'
import sys,glob
from PIL import Image,ImageDraw
L=[Image.open(f).convert('RGB').crop((0,190,900,765)) for f in sorted(glob.glob('/tmp/pi_*.png'))];n=int(sys.argv[2]);w,h=L[0].size;s=min(1,2500/(w*n));T=sys.argv[3].split();o=Image.new('RGB',(int(w*s)*n,int(h*s)*((len(L)+n-1)//n)))
for i,m in enumerate(L):ImageDraw.Draw(m).text((10,h-20),T[i]+' s',fill=(255,0,0));m=m.resize((int(w*s),int(h*s)),Image.LANCZOS);o.paste(m,((i%n)*m.width,(i//n)*m.height))
o.save(sys.argv[1]);print(o.size)
P
