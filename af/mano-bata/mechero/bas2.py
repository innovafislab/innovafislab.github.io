# bas2.py : la base del mechero, sin que ningún dedo baje de la mesa (o del plato, o del fondo del hueco)
from g_base import *
from coge import ajusta2
def todoB(V):return np.minimum.reduce([sdf.mechero(V),sdf.placa(V),sdf.tubo(V),V[:,1]])
if __name__=='__main__':
    B=pickle.load(open('base.pkl','rb'));A=pickle.load(open('agarres.pkl','rb'))['bas']['c'];best=[]
    ini=[A]+B[:6]
    for k,g in enumerate(ini):
        for e in([.62,.34,.70],[.75,.36,.55],[.55,.42,.72]):
            for rm0 in((0,)*6,(-30,20,0,-35,20,0),(20,-50,0,20,-50,0)):
                q=ajusta2([(1,.50,0,lado,dict(p=[4,22.5,31],wp=(.22,.5,.1))),(2,.50,0,lado,dict(p=[2,23,-31],wp=(.18,.5,.1))),(3,.50,0,lado,dict(p=[17,22,-26],wp=(.05,.35,.05),wd=.8,wn=2.))],todoB,e,g['R'],g['o'],g['x'],libre=((1,0),(2,0),(3,0)),mu0=(-14,2),rm0=rm0,it=50)
                best.append((float(q['inf']['cost']),k,e,rm0,q))
    best.sort(key=lambda q:q[0])
    for b in best[:8]:print(round(b[0],1),*b[1:4],b[4]['inf'])
    pickle.dump([b[4] for b in best],open('bas2.pkl','wb'));fotos([b[4] for b in best[:3]],'/tmp/m/b2.png')
