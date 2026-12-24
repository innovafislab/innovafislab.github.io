# junta las imágenes de azar.js: python3 azar.py salida vac vis …
import sys,glob
from PIL import Image
o,*L=sys.argv[1:];W=640
for a in L:
    F=sorted(glob.glob(f'{o}_{a}_*.png'),key=lambda f:int(f.rsplit('_',1)[1][:-4]));I=[Image.open(f).convert('RGB') for f in F];H=round(I[0].height*W/I[0].width);n=3
    for k in range(0,len(I),9):
        J=I[k:k+9];h=Image.new('RGB',(n*(W+4),-(-len(J)//n)*(H+4)),'red')
        for i,m in enumerate(J):h.paste(m.resize((W,H),Image.LANCZOS),((i%n)*(W+4),(i//n)*(H+4)))
        h.save(f'{o}_hoja_{a}_{k//9}.png');print(f'{o}_hoja_{a}_{k//9}.png',h.size)
