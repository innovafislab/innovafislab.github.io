import glob,sys
from PIL import Image
K=int(sys.argv[1]) if len(sys.argv)>1 else 2
rows=[];L=sys.argv[2].split(',') if len(sys.argv)>2 else 'vac vis dar arq ten den mod vib ond'.split()
for a in L:
    F=sorted(glob.glob(f'/tmp/afi/rec_{a}_*.png'));I=[Image.open(f).convert('RGB') for f in F]
    if not I:continue
    I=[i.resize((i.width*K,i.height*K),0) for i in I];o=Image.new('RGB',(sum(i.width+8 for i in I),max(i.height for i in I)),'red');x=0
    for i in I:o.paste(i,(x,0));x+=i.width+8
    rows.append(o)
W=max(r.width for r in rows);H=sum(r.height+8 for r in rows);O=Image.new('RGB',(W,H),'white');y=0
for r in rows:O.paste(r,(0,y));y+=r.height+8
O.save('/tmp/afi/rec.png');print(O.size)
