import sys
from PIL import Image
n=int(sys.argv[2]);I=[Image.open(f).convert('RGB') for f in sys.argv[3:]];w,h=I[0].size;W=Image.new('RGB',(w*n,h*((len(I)+n-1)//n)))
for i,a in enumerate(I):W.paste(a,(i%n*w,i//n*h))
W.save(sys.argv[1])
