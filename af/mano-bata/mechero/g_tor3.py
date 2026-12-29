# g_tor3.py : la tuerca del freno, paso intermedio: prueba muchos agarres y se queda con los mejores
import pickle;from vis_tor import *
from multiprocessing import Pool
best=pickle.load(open('tor0b.pkl','rb'));T=Tor(0)
def f(a):
    i,e,pt,tt,ti=a;b=best[i][-1];A,B=T.pt(pt),T.pt(pt+180);R0=RO.from_euler('x',pt-(10 if i==0 else -15),degrees=True).as_matrix();c=T.c
    g=ajusta([(1,tt,0,T.bor,dict(p=A,wp=(.6,.5,.5))),(2,ti,0,T.bor,dict(p=B,wp=(.6,.5,.5)))],T.sdf,e,R0@b['R'],R0@(b['o']-c)+c,b['x'],libre=((1,0),(2,0)),mu0=(-14,2),it=40,we=2.);g['fi']=0;return float(g['inf']['cost']),i,e,pt,tt,ti,g
if __name__=='__main__':
    L=[(i,e,pt,tt,ti) for i in(0,1) for e in([-.80,.40,.45],[-.72,.42,.55]) for pt in(-55,-35,-15) for tt,ti in((.78,.78),(.9,.9))]
    with Pool(2) as p:r=p.map(f,L,chunksize=1)
    r.sort(key=lambda q:q[0])
    for b in r[:16]:print(round(b[0],1),*b[1:6],b[6]['inf']['mu'],b[6]['inf']['x'],b[6]['inf']['pen_libre'],b[6]['inf']['pen'],[(c[0],c[1],c[2]) for c in b[6]['inf']['c']],vis(b[6]))
    pickle.dump(r,open('tor0c.pkl','wb'));q=sorted(r,key=lambda q:q[0]-20*vis(q[6])[0]-14*vis(q[6])[1]);print([(round(b[0],1),b[1:6],vis(b[6])) for b in q[:5]]);fotosT([b[6] for b in q[:4]],'/tmp/m/t3.png')
