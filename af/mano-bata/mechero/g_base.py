# g_base.py : cómo se coge el mechero por su base plateada: el pulgar por delante; el índice y el corazón, por detrás
from coge import *;import sdf,pickle,sys;from ver import *
z=np.load('/home/claude/taller/af/mano-bata/posturas.npz',allow_pickle=True);PO=dict(zip(z['n'],z['x']))
def lado(p): # la pared de la base, algo por fuera (la yema se aplasta contra el reborde)
    r=np.hypot(p[0],p[2]);N=np.array([p[0],0,p[2]])/r;return r-30.8,N
def todo(V):
    d=np.minimum.reduce([sdf.mechero(V),sdf.placa(V),sdf.tubo(V)]);return np.where(V[:,0]>62,np.minimum(d,V[:,1]),d) # a la derecha de la placa, la mesa (con el mechero en ella: y=0)
def malla():
    L=[(*cil(29,29,0,25.4),(.62,.62,.62),0),(*cil(32.6,32.6,24.7,27.3),(.75,.75,.75),0),(*cil(24.4,24.4,26,90),(.7,.85,.9),.35),(*caja([-120,-17,36.8],[65,16.4,123]),(.10,.12,.30),0),(*caja([-120,-17,-83],[65,16.4,-36.8]),(.10,.12,.30),0),(*caja([-120,-18,-83],[65,-1,123]),(.08,.10,.25),0),(*caja([-300,-19,-300],[400,-17,400]),(.38,.52,.66),0)]
    V,T=cil(8,8,0,2.8);L.append((np.stack([V[:,1]+38.4,V[:,0]+37.4,V[:,2]],1),T,(.55,.50,.42),0));return L
def fotos(L,sale,n=3,W=420,H=340):
    I=[]
    for g in L:
        E=Esc(malla()+cuerpos(g))
        for e,a in(([40,260,420],[30,40,0]),([330,120,260],[25,45,0]),([-160,90,-260],[15,40,0])):I.append(E.foto(e,a,26,W,H))
    pega(I,3,sale)
if __name__=='__main__':
    best=[]
    for n in('sue','manA'):
        for e in([.62,.34,.70],[.80,.36,.48],[.45,.34,.82]):
            for f in([-.75,-.6,0],[-.6,-.75,.1],[-.85,-.4,-.1]):
                x0=PO[n].copy();x0[9:13]=(26,-2,26,10);R0,o0,g0=monta(x0,[.1,0,-1],f,[3,23,0])
                g=ajusta([(1,.50,0,lado,dict(p=[4,22.5,31],wp=(.25,.5,.1))),(2,.50,0,lado,dict(p=[2,23,-31],wp=(.2,.5,.1))),(3,.50,0,lado,dict(p=[16,22,-26],wp=(.06,.4,.06),wd=.8,wn=2.))],todo,e,R0,o0,x0,libre=((1,0),(2,0),(3,0)),mu0=(-12,2),it=60)
                best.append((float(g['inf']['cost']),n,e,f,g))
    best.sort(key=lambda q:q[0])
    for b in best[:8]:print(round(b[0],1),b[1],b[2],b[3],b[4]['inf'])
    pickle.dump([b[4] for b in best],open('base.pkl','wb'));fotos([b[4] for b in best[:3]],'/tmp/m/b1.png')
