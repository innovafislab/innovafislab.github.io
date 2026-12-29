# g_vol.py : cómo se da el impulso al volante: la punta del índice, en la cara del disco, cerca del borde. Ejes: el centro del volante, con z hacia nosotros; el disco va de z=−2,5 a 2,5
from coge import *;from ver import *;from nube import *;import pickle,sdf
RV=70.5
def disco(P):
    q=P.copy();return sdf.cil(q[:,[0,2,1]],RV,-2.5,2.5)
def cara(p):return p[2]-2.5,np.array([0,0,1.])
R_,G_=carga('S2.json');CV=np.array([-46,110,181.5])
AR,PR=arbol(G_,('motor','freno'),2.6);PR=PR-CV;k=~((np.abs(PR[:,2])<3.2)&(np.hypot(PR[:,0],PR[:,1])<RV+1));PR=PR[k&(PR[:,2]>-60)];AR=cKDTree(PR)
def todo5(V):
    d,_=AR.query(V,distance_upper_bound=5.);d=np.minimum(d,5.)-.8;return np.minimum.reduce([d,disco(V),V[:,1]+76.5])
def mallaV(parte=2):
    L=[]
    for n,c in(('motor',(.55,.57,.62)),('freno',(.8,.8,.82))):
        if n=='freno' and parte==1:continue
        V,T=une(G_[n]);V=V-CV;m=V[T].mean(1);k=(np.abs(m[:,0])<130)&~((np.abs(m[:,2])<3.2)&(np.hypot(m[:,0],m[:,1])<RV+1));L.append((V,T[k],c,0))
    V,T=cil(RV,RV,-2.5,2.5,96);L.append((V[:,[0,2,1]],T,(.8,.9,.95),.25));return L
def fotosV(L,sale,W=420,H=340):
    I=[];M=mallaV()
    for g in L:
        E=Esc(M+cuerpos(g))
        for e,a in(([10,190,560],[-10,10,20]),([-260,90,330],[-20,20,0]),([-60,330,190],[-20,20,10])):I.append(E.foto(e,a,24,W,H))
    pega(I,3,sale)
if __name__=='__main__':
    best=[]
    for th in(62,):
        c=np.array([-62*np.sin(np.radians(th)),62*np.cos(np.radians(th)),2.5])
        for e in([.50,.12,.86],[.62,.22,.75]):
            for di in([-.05,.50,-.87],[-.25,.50,-.83],[-.15,.70,-.70]):
                x0=np.array([22.,0,22,10, 14,6,-8,12,14, 58,-2,74,38]);R0=base([di[0],di[1]-.35,di[2]],[.1,.9,.2]);M=huesos(X24(x0));p,_=yem(M,2,.86);o0=c-R0@p
                g=ajusta([(2,.86,0,cara,dict(p=c,wp=(.6,.6,0),wn=2.,dir=di,wdir=3.))],todo5,e,R0,o0,x0,libre=((2,0),),mu0=(-12,2),it=30)
                best.append((float(g['inf']['cost']),e,di,g))
    best.sort(key=lambda q:q[0])
    for b in best[:8]:print(round(b[0],1),*b[1:3],b[3]['inf'])
    pickle.dump([b[3] for b in best],open('vol.pkl','wb'));fotosV([b[3] for b in best[:3]],'/tmp/m/v1.png')
