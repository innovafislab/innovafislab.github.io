import numpy as np,sys
from ver import *
NA=int(sys.argv[2]) if len(sys.argv)>2 else 112;NL=NA*2;x=np.fromfile(sys.argv[1] if len(sys.argv)>1 else '/tmp/manga.bin',np.float32).reshape(NL,NA,3).astype(float)
V=x.reshape(-1,3);Q=[]
for j in range(NL-1):
    for i in range(NA):k=(i+1)%NA;Q.append([j*NA+i,j*NA+k,(j+1)*NA+k,(j+1)*NA+i])
Q=np.array(Q)
# z hacia el codo → a la derecha
R=np.array([[0,0,1.],[0,1,0],[-1,0,0]]);W=V@R.T;ce=np.array([.30,-.01,0]);I=hoja([(W,Q,(.70,.71,.72))],[(0,.1),(.5,.2),(-.9,.25)],ce,.62,640,440);J=hoja([(W,Q,(.70,.71,.72))],[(0,.1),(.5,.2),(-.9,.25)],np.array([.10,-.01,0]),.20,640,440);o=Image.new('RGB',(I.width,880));o.paste(I,(0,0));o.paste(J,(0,440));o.save('/tmp/mg.png')
