import pickle,numpy as np,sys
import stirling as s
from post2 import M
O=pickle.load(open('posturas.pkl','rb'));mm=1e-3
P={'pinza':s.prisma(s.PIN,-5,5),'varilla':s.tubo_((0,-40,0),(0,-31,0),3.1),'pesa':s.discoy(0,0,14.7,-55.2,-39.5),'pie':s.discoy(0,0,5.1,-56.35,-55),'buje':s.discoz(0,0,6.95,-40,8.7),'volante':s.discoz(0,0,70.5,-23,-17.5),'placa':s.caja(-100,200,-140,-76.5,-120,75)}
for a in('ce','ab'):
    o=O['st_pesa'][a];V=M.pon(o['p']);W=(V-o['c'])@o['R']
    for k,d in P.items():
        q=d(W);j=np.argsort(q)[:1000];n=(q<0).sum();print(a,k,'min %.2f'%(q.min()*1000),'dentro',n,[(np.round(W[i]*1000,1).tolist(),round(float(q[i]*1000),1),M.B[int(M.W[i].argmax())]) for i in j[:3]] if n else '')
