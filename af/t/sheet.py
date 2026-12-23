import sys
from PIL import Image
o=sys.argv[1];n=int(sys.argv[2]);L=[Image.open(p).convert('RGB') for p in sys.argv[4:]];mw=int(sys.argv[3])
w=max(i.width for i in L);h=max(i.height for i in L);r=(len(L)+n-1)//n
W=Image.new('RGB',((w+8)*n,(h+8)*r),(200,40,40))
for k,i in enumerate(L):W.paste(i,((k%n)*(w+8),(k//n)*(h+8)))
s=min(1,mw/W.width);W.resize((int(W.width*s),int(W.height*s)),Image.LANCZOS).save(o)
