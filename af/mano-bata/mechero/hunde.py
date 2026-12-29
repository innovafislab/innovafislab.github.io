# hunde.py mov.json : al calibrar, lo que aprieta cada dedo en el volante, con la piel tal como se dibuja (mm; negativo, aprieta)
import json,sys
from denso import *
F=json.load(open(sys.argv[1]));C=np.array([-46.,110,181.5])
from sdf import cil
for j in range(0,len(F),9):
    x,qo=F[j][:2]
    if x is None:continue
    X=np.zeros(24);X[:23]=x;V=piel(X)@RO.from_quat(qo[:4]).as_matrix().T+np.array(qo[4:])*1000-C;r=[]
    for k in('f1','f2','f3'):Q=nube_(V,k);r.append(round(float(cil(Q[:,[0,2,1]],70.5,-2.5,2.5).min()),1))
    if min(r)<3:print('%.2f'%(j/60),'pulgar %.1f índice %.1f corazón %.1f'%tuple(r))
