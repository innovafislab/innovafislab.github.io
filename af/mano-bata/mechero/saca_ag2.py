# saca_ag2.py : los agarres de calibrar y del freno, para mano.js. pul: en los ejes del pulsador (mm desde el centro de su cara… con z=−2,2 en el panel); can: el canto del volante, en los ejes de su centro, sin girar, según por dónde se coge; tor: la tuerca del freno, en sus ejes, inclinados con el freno, según la inclinación (filas) y por dónde va la pasada (−1, 0, 1)
import pickle,numpy as np
from g_tor7 import FIS,ALS,TS,rel
from g_pul3 import BX,BY
from scipy.spatial.transform import Rotation as RO
n=lambda v,d:(lambda s:s.rstrip('0').rstrip('.') if '.' in s else s)('%.*f'%(d,v)).replace('-0','0') if abs(v)<.5*10**-d else (lambda s:s.rstrip('0').rstrip('.') if '.' in s else s)('%.*f'%(d,v))
def fila(X,R,o,q0=None):
    q=RO.from_matrix(R).as_quat()
    if q0 is not None and q@q0<0:q=-q
    return ','.join([n(v,1) for v in X[:9]]+[n(v,0) for v in X[9:21]]+[n(v,4) for v in q]+[n(v,1) for v in o]),q
G=pickle.load(open('can6.pkl','rb'));L=[]
for k,A in(('g1',G['g1']),('g2',G['g2'])):
    q=None;r=[]
    for g in A:s,q=fila(g['X'],g['R'],g['o'],q);r.append('[%s,%s]'%(n(g['th'],0),s))
    L.append('['+',\n   '.join(r)+']')
print('can:['+',\n  '.join(L)+'],')
D=np.mean([a['X'][:21]-g['X'][:21] for g,a in list(zip(G['g1'],G['a1']))+list(zip(G['g2'],G['a2']))[1:]],0);print('// abrir can',D.round(1).tolist())
T=pickle.load(open('tor9.pkl','rb'));C=[]
for j in range(3):
    q=None;r=[]
    for i,fi in enumerate(FIS):
        g=T[i][j];R_,o=rel(TS[fi],g);s,q=fila(g['X'],R_,o,q);r.append('[%d,%s]'%(fi,s))
    C.append('['+',\n   '.join(r)+']')
print('tor:['+',\n  '.join(C)+'],')
g,a=pickle.load(open('pul3.pkl','rb'));s,q=fila(g['X'],g['R'],g['o']-[BX[0],BY,-2.2]);print('pul',s,'abierta',(a['X'][:21]-g['X'][:21]).round(1).tolist())
