import sys,glob
from PIL import Image
pre,cols,W=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);F=sorted(glob.glob(pre+'_*.png'),key=lambda f:int(f.rsplit('_',1)[1][:-4]));I=[Image.open(f).convert('RGB') for f in F];I=[i.resize((W,round(i.height*W/i.width)),1) for i in I];h=I[0].height
o=Image.new('RGB',(cols*(W+4),((len(I)+cols-1)//cols)*(h+4)),'red')
for k,i in enumerate(I):o.paste(i,((k%cols)*(W+4),(k//cols)*(h+4)))
o.save(pre+'.png');print(o.size)
