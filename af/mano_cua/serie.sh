#!/bin/bash
# serie.sh salida "t1 t2 ..." [dir] [x y w h] [ancho de cada foto] [columnas] : el movimiento en esos instantes, sin tocar la cámara
cd /home/claude/w/mano; rm -f /tmp/se_*.png; i=0; D=${3:-1}
./m.sh ev "camSet();if(MOV)acaba();if(S.pol!==($D>0?0:1))setPol($D>0?0:1,1);setPol($D>0?1:0);MOV.vel=0;return [MOV.luz,POL.est.L0,POL.est.L1]"
for t in $2; do ./m.sh ev "MOV.t=$t;MOV.vel=0;lleva(0);wSync();window.__draw=true;window.__frz=true;for(let k=0;k<2;k++){camSet();CAM.updateMatrixWorld();R3.setClearColor(SC.background,1);drawView(CAM,null);insDraw()}return 1" >/dev/null; ./m.sh foto /tmp/se_$(printf %02d $i).png ${4:-15} ${5:-68} ${6:-853} ${7:-510} >/dev/null; i=$((i+1)); done
python3 - $1 ${8:-640} ${9:-4} "$2" <<'P'
import sys,glob
from PIL import Image,ImageDraw
L=[Image.open(f).convert('RGB') for f in sorted(glob.glob('/tmp/se_*.png'))];w=int(sys.argv[2]);h=round(L[0].height*w/L[0].width);n=int(sys.argv[3]);T=sys.argv[4].split();o=Image.new('RGB',(w*n,h*((len(L)+n-1)//n)))
for i,m in enumerate(L):m=m.resize((w,h),Image.LANCZOS);ImageDraw.Draw(m).text((w-60,h-16),T[i]+' s',fill=(255,0,0));o.paste(m,((i%n)*w,(i//n)*h))
o.save(sys.argv[1]);print(o.size)
P
