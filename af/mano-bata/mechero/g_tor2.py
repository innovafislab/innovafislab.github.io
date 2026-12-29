# g_tor2.py : la tuerca del freno, paso intermedio: prueba muchos agarres y se queda con los mejores
import pickle;from g_tor import *
from multiprocessing import Pool
best=pickle.load(open('tor0.pkl','rb'));T=Tor(0)
def f(a):
    i,e,pt,tt,we=a;b=best[i][5];A,B=T.pt(pt),T.pt(pt+180)
    g=ajusta([(1,tt,0,T.bor,dict(p=A,wp=(.5,.5,.5))),(2,tt,0,T.bor,dict(p=B,wp=(.5,.5,.5)))],T.sdf,e,b['R'],b['o'],b['x'],libre=((1,0),(2,0)),mu0=(-14,2),it=40,we=we);g['fi']=0;return float(g['inf']['cost']),i,e,pt,tt,we,g
if __name__=='__main__':
    L=[(i,e,pt,tt,we) for i in(0,1,4) for e in([-.72,.42,.55],[-.80,.40,.45],[-.62,.45,.64],[-.86,.32,.40]) for pt in(-15,10) for tt in(.62,.78) for we in(2.,)]
    with Pool(2) as p:r=p.map(f,L,chunksize=1)
    r.sort(key=lambda q:q[0])
    for b in r[:14]:print(round(b[0],1),*b[1:6],b[6]['inf'])
    pickle.dump(r,open('tor0b.pkl','wb'));fotosT([b[6] for b in r[:5]],'/tmp/m/t2.png')
