# g_tor.py : cómo se gira la tuerca moleteada del freno: el pulgar arriba y el índice abajo, con la mano a la izquierda, para que se vean la tuerca y el freno.
# Ejes: el del motor, en el plano del freno (mm); x, derecha; y, arriba; z, hacia nosotros. La tuerca está en (−37,2, 16,8, 0), con su eje a lo largo de x; al frenar, todo el freno se inclina fi grados en el sentido de las agujas del reloj
from coge import *;from ver import *;from nube import *;import pickle,sdf,sys
z_=np.load('../posturas.npz',allow_pickle=True);PO=dict(zip(z_['n'],z_['x']))
O=np.array([-46.,110,201.5]);R_,G_=carga('S2.json');XT,YT,RT=-37.2,16.8,6.0
giz=lambda fi:RO.from_euler('z',-fi,degrees=True).as_matrix()
PM,NM=nube(G_,('motor','medidor','crono','otro'),2.2,lambda p:(np.abs(p-O)<[330,190,330]).all(1));PM=PM-O;k=~((np.abs(PM[:,2]+20)<3.4)&(np.hypot(PM[:,0],PM[:,1])<72));MOTN=Nube(PM[k],NM[k])
PF,NF=nube(G_,('freno',),1.0);PF=PF-O;kt=~((PF[:,0]<-9.7)&(np.hypot(PF[:,1]-YT,PF[:,2])<6.8));FRN=Nube(PF[kt],NF[kt])
class Tor:
    def __init__(s,fi):s.fi=fi;s.R=giz(fi);s.c=s.R@np.array([XT,YT,0.])
    # el canto de la tuerca
    def bor(s,p):
        q=s.R.T@p-[XT,YT,0];r=np.hypot(q[1],q[2]);n=np.array([0,q[1],q[2]])/max(r,1e-6);return np.hypot(max(r-RT,0),max(abs(q[0])-1.8,0)) if r>RT else r-RT,s.R@n
    def pt(s,psi,x=0.):a=np.radians(psi);return s.R@np.array([XT+x,YT+RT*np.cos(a),RT*np.sin(a)])
    def sdf(s,V):
        L=(V)@s.R;q=L-[XT,YT,0];tu=np.minimum.reduce([sdf.cilx(q,RT,-2,3.4,(0,0)),sdf.cilx(q,4.2,3.4,28,(0,0)),sdf.cilx(q,1.5,-7.3,-2,(0,0))]);di=V-[0,0,-20];di=sdf.cil(di[:,[0,2,1]],70.5,-2.5,2.5)-1.4 # el disco gira: que quede algo más lejos
        return np.minimum.reduce([tu,di,MOTN.d(V),FRN.d(L,8.)])
def malla(fi=0,gi=0):
    L=[]
    for n,c in(('motor',(.55,.57,.66)),('medidor',(.2,.22,.35)),('crono',(.9,.6,.2)),('otro',(.3,.42,.36))):
        for V,T,i,tr in G_.get(n,[]):
            V=V-O;m=V[T].mean(1);k=(np.abs(m)<[330,190,330]).all(1)&~((np.abs(m[:,2]+20)<3.4)&(np.hypot(m[:,0],m[:,1])<72))
            if k.any():L.append((V,T[k],c,.3 if tr else 0))
    for V,T,i,tr in G_['freno']:L.append(((V-O)@giz(fi).T,T,(.80,.79,.76),0))
    V,T=cil(70.5,70.5,-2.5,2.5,96);L.append((V[:,[0,2,1]]-[0,0,20],T,(.8,.9,.95),.22));V,T=caja((-400,-110.5,-400),(400,-110,400));L.append((V,T,(.38,.52,.66),0));return L
CAMS=dict(S=(np.array([-42,498,1123.])-O,np.array([-42,90,159.])-O),T=(np.array([-4,984,1621.])-[-61,110,296.5],np.array([-4,90,195.])-[-61,110,296.5]))
def fotosT(L,sale,W=470,H=400,fov=9):
    I=[]
    for g in L:
        E=Esc(malla(g.get('fi',0))+cuerpos(g));c=giz(g.get('fi',0))@np.array([XT,YT,0])
        for e,a,f in((CAMS['S'][0],c+[-10,0,0],fov),(CAMS['S'][0],c+[-20,-10,0],26),(CAMS['T'][0],c+[-20,0,0],9),(c+[-260,160,330],c,16)):I.append(E.foto(e,a,f,W,H))
    pega(I,4,sale)
if __name__=='__main__':
    fi=float(sys.argv[1]) if len(sys.argv)>1 else 0;T=Tor(fi);best=[]
    for n in('cla','dic','res','claA','sue'):
        for e in([-.62,.30,.72],[-.35,.35,.87],[-.80,.30,.52]):
            for pt in(-25,-5):
                for f in([.9,-.1,-.4],[.7,-.3,-.65]):
                    x0=PO[n].copy();x0[9:13]=(46,-2,60,28);a,b=T.pt(pt),T.pt(pt+180);R0,o0,g0=monta(x0,b-a,f,T.c)
                    g=ajusta([(1,.62,0,T.bor,dict(p=a,wp=(.5,.5,.5))),(2,.62,0,T.bor,dict(p=b,wp=(.5,.5,.5)))],T.sdf,e,R0,o0,x0,libre=((1,0),(2,0)),mu0=(-14,2),it=30);g['fi']=fi
                    best.append((float(g['inf']['cost']),n,e,pt,f,g))
    best.sort(key=lambda q:q[0])
    for b in best[:14]:print(round(b[0],1),*b[1:5],b[5]['inf'])
    pickle.dump(best,open('tor%d.pkl'%fi,'wb'));fotosT([b[5] for b in best[:4]],'/tmp/m/t1.png')
