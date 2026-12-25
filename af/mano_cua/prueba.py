import sys,time
from pre import *
from atlas import *
from agarre import ang,Ro
from mira import disco
x=np.load('agarre2.npy');A=Ro.from_rotvec(x[:3]).as_matrix();p=ang(x[6:]);V=(M2@(M1@pon(p)))*ESC@A.T+x[3:6]*.01
def der(phi):
    a=np.radians(phi);return np.array([[1,0,0],[0,np.cos(a),np.sin(a)],[0,-np.sin(a),np.cos(a)]])@np.diag([-1.,-1,1])
R=der(68);fin=np.array([-.2,.2234,0]);Vw=V@R.T+fin;Nw=normales(Vw,F2)
DP,DQ=disco();DP=DP*np.array([-1,1,1])+fin;DQ=DQ[:,::-1]
def escena():
    E=Esc();E.mano(Vw,F2,Nw,UV2);E.pieza(DP,DQ,(.018,.019,.022),.46)
    a=np.array([-.7,-.03,-.6]);b=np.array([.88,0,.225]);q=np.array([[(a if i&1 else b)[0],(a if i&2 else b)[1],(a if i&4 else b)[2]] for i in range(8)]);E.pieza(q,np.array([[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]]),(.565,.423,.25),.5);return E.fin()
if __name__=='__main__':
    E=escena();g=fin+R@np.array([0,0,.09]);t=time.time()
    vs=[(.68,.22,g+np.array([.02,.015,0]),.20),(1.0,.42,g+np.array([.02,.01,0]),.20),(-1.0,.35,g+np.array([.0,.0,0]),.20)]
    I=[mira(E,a,e,c,w,640,560) for a,e,c,w in vs];cv2.imwrite('/tmp/pre.png',np.concatenate(I,1)[...,::-1]);print(time.time()-t)
