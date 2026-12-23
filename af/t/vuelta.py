import sys
from PIL import Image
for a in sys.argv[1:]:
    for k,G in enumerate(((0,1,2,3),(4,5,6,7),(8,9))):
        I=[Image.open(f'/tmp/gir/{a}_{i}.png').convert('RGB') for i in G];w,h=I[0].size;o=Image.new('RGB',(2*(w+6),(len(I)+1)//2*(h+6)),'red')
        for i,m in enumerate(I):o.paste(m,((i%2)*(w+6),(i//2)*(h+6)))
        o.save(f'/tmp/gir/H{a}_{k}.png')
