# roza.py mov.json : en el gesto del freno, lo que separa de la tuerca a la piel de verdad de cada dedo (la malla, no el punto de la yema). Negativo: aprieta
import json,sys
from g_tor4 import *
from coge import *
F=json.load(open(sys.argv[1]));NB={v:k for k,v in IB.items()}
fam=lambda j:{1:'pulgar',2:'índice',3:'corazón'}.get(int(j),'otro');nom=lambda i:NB.get(int(BO[i][W[i].argmax()]),'c');DD=np.array([fam(nom(i)[1]) if nom(i)[0]=='f' else 'otro' for i in range(nb)])
R_=[]
for j in range(0,len(F),2):
    x,qo=F[j][:2];fr,u_=F[j][8:10]
    if x is None:continue
    T=Tor(-np.degrees(fr));X=np.zeros(24);X[:23]=x;R=RO.from_quat(qo[:4]).as_matrix();o=np.array(qo[4:])*1000-O;V,M=coloca(X,R,o);L=V@T.R-[XT,YT,0];d=sdf.cilx(L,RT,-2,3.4,(0,0));R_.append((j/60,u_,*[round(float(d[DD==k].min()),1) for k in('pulgar','índice','corazón')]))
for q in R_[::int(sys.argv[2]) if len(sys.argv)>2 else 2]:print('%.2f u %.3f'%q[:2],'pulgar %.1f índice %.1f corazón %.1f'%q[2:])
