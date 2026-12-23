import sys
from PIL import Image, ImageDraw
import numpy as np
L=sys.argv[1].split(',');K=int(sys.argv[2]) if len(sys.argv)>2 else 5
rows=[]
for a in L:
    A=Image.open(f'/tmp/afi/{a}_vivo.png').convert('RGB');B=Image.open(f'/tmp/afi/{a}_fino.png').convert('RGB');x=np.asarray(A).astype(int);y=np.asarray(B).astype(int)
    d=np.abs(x-y).max(2).astype(float);H,W=d.shape;S=40
    d[:, :190]=0 if a in('vis','ten','den','dar','arq','vac') else d[:, :190]
    q=[(d[i:i+S,j:j+S].mean(),i,j) for i in range(0,H-S,S) for j in range(0,W-S,S)];q.sort(reverse=True);T=[]
    for v,i,j in q:
        if all(abs(i-p)+abs(j-r)>90 for _,p,r in T):T.append((v,i,j))
        if len(T)==K:break
    print(a,'media',d.mean().round(2),[(round(v,1),j,i) for v,i,j in T])
    o=Image.new('RGB',(K*262,2*260+4),'red')
    for k,(v,i,j) in enumerate(T):
        cx=max(43,min(W-43,j+20));cy=max(43,min(H-43,i+20));bx=(cx-43,cy-43,cx+43,cy+43)
        o.paste(A.crop(bx).resize((258,258),0),(k*262,0));o.paste(B.crop(bx).resize((258,258),0),(k*262,262))
    rows.append(o)
W=max(r.width for r in rows);H=sum(r.height+8 for r in rows);O=Image.new('RGB',(W,H),'white');y=0
for r in rows:O.paste(r,(0,y));y+=r.height+8
O.save('/tmp/afi/peor.png')
