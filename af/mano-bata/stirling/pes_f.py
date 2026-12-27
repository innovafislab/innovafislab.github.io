# la pesa como un cilindro de cantos redondeados: cada yema puede tocar la cara, el canto o el lado
from pes import *
YC,HC,RO=62.8,7.9,4.5
class Red:
    def __call__(s,p):
        d=(p-CP)*np.array([1,0,1.]);l=np.linalg.norm(d)+1e-9;e=d/l;y=p[1]-YC;a=l-(RP-RO);b=abs(y)-(HC-RO);n=np.array([max(a,0),max(b,0)]);m=np.linalg.norm(n)
        if m<1e-9:
            if a>b:return a-RO,e
            return b-RO,np.array([0,np.sign(y),0.])
        return m-RO,(n[0]*e+n[1]*np.array([0,np.sign(y),0.]))/m
RD=Red()
def pun(az,ang):
    # punto de la superficie en el acimut az (0: hacia nosotros; 90: derecha), con la normal inclinada ang grados (90: arriba; -90: abajo)
    a,g=np.radians(az),np.radians(ang);e=np.array([np.sin(a),0,np.cos(a)]);r=RP-RO if abs(ang)<89 else 7.;y=np.sign(ang)*(HC-RO) if ang else 0;n=np.cos(g)*e+np.sin(g)*np.array([0,1.,0]);return CP*np.array([1,0,1])+e*r+np.array([0,YC+y,0])+RO*n
def dpz(V):
    d=np.hypot(V[:,0]-CP[0],V[:,2]-CP[2]);a=d-(RP-RO);b=np.abs(V[:,1]-YC)-(HC-RO);return np.hypot(np.maximum(a,0),np.maximum(b,0))+np.minimum(np.maximum(a,b),0)-RO
def G5(az,el,t1,t2,t3,un=((1,1.5),),ext=-10,wx=.45,wt=.30,w3=.6,wel=2.,saz=14.):
    con=[(1,.62,0.,RD,pun(*t1),(wt,1.1)),(2,.56,0.,RD,pun(*t2),(wt,.8)),(3,.54,0.,RD,pun(*t3),(wt*.8,w3))]
    return dict(c=CP,esc=EP,pz=dpz,az=az,el=el,con=con,un=un,mar=2.2,ext=ext,wx=wx,ym=34.,wel=wel,saz=saz)
def corre5(sal,L,noms=('res','clb','sue'),it=(40,60),az=52,el=(2,14),ini=None,**k):
    best=[] if ini is None else ini
    for n in noms:
        P=PS[n]
        for t1,t2,t3,fv in L:
            g_=G5(az,el,t1,t2,t3,**k);p=u((pun(*t2)+pun(*t3))/2-pun(*t1));R0=marco(p,fv,P['p'],P['f']);o0=(pun(*t1)+(pun(*t2)+pun(*t3))/2)/2-R0@P['c'];g0=dict(g_);lj=np.array([[0,-9000.,0]]);g0.update(esc=(lj,np.array([[0,1.,0]]),cKDTree(lj)),pz=None,wx=.35);t0=time.time();q0=resuelve(g0,x21(P['x']),R0,o0,mu0=(-5,0,0),it=it[0]);q=resuelve(g_,q0['x'],q0['R'],q0['o'],mu0=q0['mu'],it=it[1]);print(n,t1,t2,t3,fv,'%.0fs'%(time.time()-t0),'(solo %.1f)'%q0['coste'],informe(g_,q)[:300],flush=True);best.append((q['coste'],0,(n,t1,t2,t3,fv,az),q))
    best.sort(key=lambda b:b[0]);pickle.dump(best,open(S_+sal+'.pkl','wb'));return best
if __name__=='__main__':
    b=corre5('pes6',[((70,45),(-110,-45),(-65,-45),(-.4,.3,-.8)),((90,60),(-120,-60),(-60,-60),(-.6,.1,-.7)),((60,30),(-120,-30),(-75,-30),(-.2,.6,-.7)),((100,30),(-100,-45),(-45,-45),(-.2,.5,-.8))])
    for i in range(2):print(b[i][:3],choques(b[i][3],('fijo','GSO','T0','T1','GFR'))[:6]);dibuja(b[i][3],CP,'/tmp/res/pz%d.png'%(3+i))
