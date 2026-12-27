# datos.py: de mapas.bin a met_paraguas_d.js: la imagen con las pendientes, la oclusión y el tono, y la malla que sigue los dobleces
import numpy as np,cv2,base64,io,sys,subprocess,json
from PIL import Image
f=open('mapas.bin','rb');MT,MY,AT,AY=np.fromfile(f,'i4',4);g=lambda a,b:np.fromfile(f,'f4',a*b).reshape(b,a)
r=g(MT,MY);to=g(MT,MY);mk=g(MT,MY);ao=g(AT,AY);dy=480/MY
Q=int(sys.argv[1]) if len(sys.argv)>1 else 80
TX,TV=1536,512;YB,XB=330.,.82 # la textura: TX a lo largo (los primeros YB mm, en la fracción XB), TV alrededor
rt=(np.roll(r,-1,1)-np.roll(r,1,1))/(2*2*np.pi/MT)/r;ry=np.gradient(r,axis=0)/dy;rt=np.clip(rt,-3,3);ry=np.clip(ry,-2,2)
ao=cv2.resize(cv2.GaussianBlur(ao,(0,0),.8),(MT,MY),interpolation=cv2.INTER_LINEAR)
# a lo largo, con la escala de la textura; se promedia todo lo que cae en cada punto
giro=-(2.35*((np.arange(MY)+.5)*dy/480)+.16*np.sin((np.arange(MY)+.5)*dy/95))/(2*np.pi) # la hélice, en vueltas: la textura va con los paños, para que sus bordes no la crucen
MG=16;TI=TV-2*MG # cada mapa, con un margen que repite el otro lado
def gira(a):
    o=np.empty_like(a);x=np.arange(MT)
    for j in range(MY):
        q=giro[j]*MT;k=int(np.floor(q));t=q-k;o[j]=np.roll(a[j],-k)*(1-t)+np.roll(a[j],-k-1)*t
    return o
def lleva(a):
    a=gira(a)
    a=cv2.resize(a,(TI,MY),interpolation=cv2.INTER_AREA);n1=int(round(TX*XB));p=lambda y0,y1,n:cv2.resize(a[int(round(y0/dy)):int(round(y1/dy))],(TI,n),interpolation=cv2.INTER_AREA)
    q=np.vstack([p(0,YB,n1),p(YB,480,TX-n1)]).T;return np.vstack([q[-MG:],q,q[:MG]]) # filas: ángulo; columnas: altura
SA,SB=2.2,1.6
co=lambda s,m:np.clip(127.5+127.5*np.sign(s)*np.sqrt(np.abs(s)/m),0,255)
A,B,O,T=map(lleva,(rt,ry,ao,to))
im=np.vstack([co(np.clip(A,-SA,SA),SA),co(np.clip(B,-SB,SB),SB),np.clip(O,0,1)*255,np.clip(96+T*160,0,255)]).round().astype('u1')
b=io.BytesIO();Image.fromarray(im).convert('RGB').save(b,'WEBP',quality=Q,method=6);print('imagen',im.shape,len(b.getvalue())//1024,'KB');open('pg.webp','wb').write(b.getvalue())
# malla: columnas pegadas a cada doblez
ed=np.fromfile('bordes.bin','f8').reshape(8,-1) # posición de cada doblez, en vueltas, ya con el giro; una fila por medio milímetro
ys=np.concatenate([np.arange(0,72,1.7),np.arange(72,86,3.4),np.arange(86,113,1.5),np.arange(113,330,3.7),[330],np.arange(343,480,12.5),[479.8]])
M=11;fr=np.array([0,.035,.085,.17,.28,.40,.52,.64,.76,.88,.975]);nr=len(ys)
TH=np.zeros((nr,8*M+1));RR=np.zeros((nr,8*M+1));rs=cv2.GaussianBlur(r,(0,0),sigmaX=2.2,sigmaY=2.2)
for j,y in enumerate(ys):
    e=[np.interp(y,np.arange(ed.shape[1])*.5,ed[k]) for k in range(8)];e.append(e[0]+1)
    for k in range(8):
        TH[j,k*M:(k+1)*M]=e[k]+.0012+(e[k+1]-e[k]-.0016)*fr
    TH[j,-1]=TH[j,0]+1
    p=(TH[j]%1)*MT-.5;i0=np.floor(p).astype(int);t=p-i0;J=min(MY-1,int(y/dy));RR[j]=rs[J,i0%MT]*(1-t)+rs[J,(i0+1)%MT]*t
t0=TH.min();th=np.round((TH-t0)/(TH.max()-t0)*65535).astype('<u2');rq=np.round((RR-6)/23*255).clip(0,255).astype('u1')
print('malla',nr,8*M+1,nr*(8*M+1),'puntos');dat=th.tobytes()+rq.tobytes()
js='''// Datos de met_paraguas.js, calculados aparte (af/met-idf/paraguas/): la tela de un paraguas cerrado, como lámina delgada enrollada en ocho paños, con la cinta que la sujeta. im: imagen con cuatro mapas, uno debajo de otro (pendiente alrededor, pendiente a lo largo, luz que llega y tono); a lo largo, los primeros %d mm ocupan la fracción %.2f; alrededor va girada con los paños (giro, en met_paraguas.js) y con un margen de 16 puntos de 512. n, m: filas y columnas de la malla; ys: altura de cada fila (mm); t: de dónde a dónde va el ángulo (vueltas); d: ángulos (16 bits) y radios (8 bits, de 6 a 29 mm)
const PGD={yb:%d,xb:%.2f,sa:%.1f,sb:%.1f,n:%d,m:%d,ys:%s,t:[%.6f,%.6f],d:'%s',im:'%s'};
'''%(YB,XB,YB,XB,SA,SB,nr,8*M+1,json.dumps([round(float(v),1) for v in ys]).replace(' ',''),t0,TH.max(),base64.b64encode(dat).decode(),base64.b64encode(b.getvalue()).decode())
open('met_paraguas_d.js','w',encoding='utf8').write(js);print('js',len(js)//1024,'KB')
