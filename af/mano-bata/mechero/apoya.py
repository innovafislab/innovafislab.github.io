# apoya.py : la tabla de la tuerca, con el pulgar apoyado de verdad (la piel que se dibuja aprieta 0,8 mm): se acerca el pulgar entero desde su base (ángulo 5). De tor7.pkl a tor9.pkl
from denso import *
import pulgar
from pulgar import P,TAB
from scipy.optimize import brentq
np.set_printoptions(precision=1,suppress=True,linewidth=170)
G=np.zeros((6,3));E=np.zeros(21);E[5]=-1
for i,fi in enumerate(FIS):
    for j in range(3):
        x,R,o=P[i][j];a=brentq(lambda a:ddd(TS[fi],x+a*E,R,o)+.8,-1,5,xtol=.01);G[i,j]=a;P[i][j][0]=x+a*E
print('grados',G)
M=np.array([[ddd(Tor(fi),*pulgar.en(fi,al)) for al in np.linspace(-1,1,9)] for fi in np.linspace(0,65,14)]);print('pulgar, entre posturas');print(M)
def cosas(T,x,Rr,oo,k):
    X=np.zeros(24);X[:21]=x[:21];V=nube_(piel(X)@(T.R@Rr).T+T.R@oo+T.c,k);L=V@T.R;c=L-[XT,YT,0];di=V-[0,0,-20];return [float(v.min()) for v in(sdf.cilx(c,4.2,3.4,28,(0,0)),sdf.cilx(c,1.5,-7.3,-2,(0,0)),sdf.cil(di[:,[0,2,1]],70.5,-2.5,2.5),MOTN.d(V),FRN.d(L,8.))]
C=np.array([cosas(Tor(fi),*pulgar.en(fi,al),'f1') for fi in np.linspace(0,65,12) for al in np.linspace(-1,1,5)]);print('pulgar: goma, tornillo, disco, motor, freno',C.min(0))
for i in range(6):
    for j in range(3):TAB[i][j]['X']=np.concatenate([P[i][j][0],np.array(TAB[i][j]['X'])[21:]])
pickle.dump(TAB,open('tor9.pkl','wb'))
