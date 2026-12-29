# hoja.py base n salida.jpg escala : pega en una hoja las fotos de acc.js, n por fila
import sys,glob
from PIL import Image,ImageDraw
b,n,sal=sys.argv[1],int(sys.argv[2]),sys.argv[3];k=float(sys.argv[4]) if len(sys.argv)>4 else 1;F=sorted(glob.glob(b+'[0-9][0-9].png'));I=[Image.open(f).convert('RGB') for f in F]
if k!=1:I=[i.resize((round(i.width*k),round(i.height*k)),Image.LANCZOS) for i in I]
w,h=I[0].size;m=-(-len(I)//n);S=Image.new('RGB',(n*(w+6),m*(h+6)),'white')
for j,i in enumerate(I):S.paste(i,((j%n)*(w+6),(j//n)*(h+6)));ImageDraw.Draw(S).text(((j%n)*(w+6)+6,(j//n)*(h+6)+4),str(j),fill=(255,0,0))
S.save(sal,quality=90);print(S.size)
