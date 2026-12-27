# posa.py: las posturas definitivas (→ posas.pkl). pie: el poste; torD y torI: los tornillos (a la derecha y a la izquierda), con los dedos rodados −1, 0 y 1; pes: la pesa. Con «A» al final, los dedos abiertos, con la mano en el mismo sitio
from agarra import *
import pickle,time
from pie import PX,ZF,ZB,C as CPIE,fr,at,caja
from tor import G as GTOR
from pes_d import G4,CP
def un(L):P=np.concatenate([a for a,_ in L]);N=np.concatenate([b for _,b in L]);return P,N,cKDTree(P)
O={}
def di(n,g,q,ks=None,d=None):print(n,informe(g,q));print('    ',choques(q,ks,d=d)[:6] if ks else '',flush=True)
t=time.time()
# --- el poste: la mano también tiene que caber 10,5 mm más atrás (antes de meter la base por debajo de los tornillos) y al bajar
P0,N0,_=zona(['fijo','T0','T1'],CPIE,330);g=nube['GSO'][0];k=~((np.abs(g[:,0]-PX)<14.5)&(g[:,1]>37)&(g[:,1]<98));L=[(P0,N0),(g[k],nube['GSO'][1][k])]
for dd in((0,0,10.5),(0,-6,10.7),(0,-13,9.8)):L.append((P0+np.array(dd),N0))
Ep=un(L);zn=lambda p:(np.abs(p[:,0]-PX)<16)&(p[:,1]>38)&(p[:,1]<98)&(p[:,2]<194)
def GP(az=30,ext=-25):return dict(c=CPIE,esc=Ep,pz=caja,az=az,el=(5,22),con=[(1,.58,0.,fr,(PX+4,72,0),(.45,1.8))],toca=[(2,at,zn,1.8),(3,at,zn,1.6)],un=[(1,3.)],mar=3.,ext=ext,wx=.5)
b=pickle.load(open(S_+'pie2.pkl','rb'));R=[]
for i in(0,1,2):
    for az in(28,36):q=b[i][3];r=resuelve(GP(az),q['x'],q['R'],q['o'],mu0=q['mu'],it=150);R.append(r);print(i,az,round(r['coste'],1),informe(GP(az),r)[:200],flush=True)
R.sort(key=lambda r:r['coste']);O['pie']=R[0];di('pie',GP(),R[0],('fijo','GSO','T0','T1'));print('t %.0f'%(time.time()-t))
# --- los tornillos
def mejor(f,g,n=3):
    b=pickle.load(open(S_+f+'.pkl','rb'));R=[resuelve(g,q[3]['x'],q[3]['R'],q[3]['o'],mu0=q[3]['mu'],it=150) for q in b[:n]];R.sort(key=lambda r:r['coste']);return R[0]
GD=GTOR(74.3,36,(6,30),-8,tres=False);O['torD']=mejor('tor1',GD);di('torD',GD,O['torD'],('fijo','GSO','T0'))
GI=GTOR(12.1,28,(6,30),12,tres=False);O['torI']=mejor('tor0',GI);di('torI',GI,O['torI'],('fijo','GSO','T1'))
print('t %.0f'%(time.time()-t))
q=pickle.load(open(S_+'pes8.pkl','rb'))[0][3];O['pes']=q
pickle.dump(O,open(S_+'posas.pkl','wb'))
