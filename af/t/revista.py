# revista.py <app> salida.png columnas desde hasta : hoja con las vistas de revista.js
import cv2,sys,json,glob,numpy as np
A,o,c,a,b=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
F=sorted(glob.glob(f'rv_{A}_[0-9][0-9].png'))[a:b];T=[]
N={}
for j in glob.glob(f'rv_{A}*.json'):N.update({f:n for f,n in json.load(open(j))})
w=1900//c
for f in F:
    m=cv2.imread(f);m=cv2.resize(m,(w,round(m.shape[0]*w/m.shape[1])),interpolation=cv2.INTER_AREA);cv2.putText(m,N.get(f,''),(8,22),cv2.FONT_HERSHEY_SIMPLEX,.6,(0,0,200),2);T.append(m)
while len(T)%c:T.append(np.full_like(T[0],255))
cv2.imwrite(o,np.vstack([np.hstack(T[i:i+c]) for i in range(0,len(T),c)]))
