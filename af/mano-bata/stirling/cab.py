# el freno, cogido por la cabeza moleteada del tornillo de la derecha: un disco de 12 mm con el eje en x
from agarra import *
from pinta3 import dibuja
import sys,time,pickle
CC=np.array([-14.5,126.8,201.5]);RC=6.0
class CilX:
    def __call__(s,p):d=(p-CC)*np.array([0,1.,1.]);l=np.linalg.norm(d)+1e-9;return l-RC,d/l
CX=CilX()
gp,gn=nube['GFR'];kp=~((np.hypot(gp[:,1]-CC[1],gp[:,2]-CC[2])<7.)&(gp[:,0]>-17));P1,N1,_=zona(['fijo','GSO','T0','T1'],CC,340);Pn=np.r_[P1,gp[kp]];Nn=np.r_[N1,gn[kp]];EC_=(Pn,Nn,cKDTree(Pn))
def dpz(V):
    d=np.hypot(V[:,1]-CC[1],V[:,2]-CC[2])-RC;e=np.abs(V[:,0]+13.8)-1.6;return np.hypot(np.maximum(d,0),np.maximum(e,0))+np.minimum(np.maximum(d,e),0)
def G(az,el,psi,un=((1,1.5),(2,.8)),ext=-5,wx=.5,wt=.35,wel=2.,saz=14.,tt=.60,ti=.62):
    a=np.radians(psi);p=np.array([0,np.cos(a),-np.sin(a)]);con=[(1,tt,0.,CX,CC-RC*p,(wt,1.2)),(2,ti,0.,CX,CC+RC*p,(wt,1.))]
    return dict(c=CC,esc=EC_,pz=dpz,az=az,el=el,con=con,un=un,mar=2.,ext=ext,wx=wx,ym=20.,wel=wel,saz=saz)
def corre(sal,noms=('cla','dic','clb'),psis=(0,25,50),fvs=((-.75,-.1,-.65),(-.75,.25,-.6),(-.9,0,-.3)),it=(40,60),az=52,el=(-4,14),ini=None,**k):
    best=[] if ini is None else ini
    for n in noms:
        P=PS[n]
        for psi in psis:
            for fv in fvs:
                g_=G(az,el,psi,**k);a=np.radians(psi);p=np.array([0,np.cos(a),-np.sin(a)]);R0=marco(p,fv,P['p'],P['f']);o0=CC-R0@P['c'];g0=dict(g_);lj=np.array([[0,-9000.,0]]);g0.update(esc=(lj,np.array([[0,1.,0]]),cKDTree(lj)),pz=None,wx=.35);t0=time.time();q0=resuelve(g0,x21(P['x']),R0,o0,mu0=(-5,0,0),it=it[0]);q=resuelve(g_,q0['x'],q0['R'],q0['o'],mu0=q0['mu'],it=it[1]);print(n,psi,fv,'%.0fs'%(time.time()-t0),'(solo %.1f)'%q0['coste'],informe(g_,q)[:330],flush=True);best.append((q['coste'],0,(n,psi,fv,az),q))
    best.sort(key=lambda b:b[0]);pickle.dump(best,open(S_+sal+'.pkl','wb'));return best
if __name__=='__main__':
    b=corre('pes7')
    for i in range(2):print(b[i][:3],choques(b[i][3],('fijo','GSO','T0','T1','GFR'))[:6]);dibuja(b[i][3],CC,'/tmp/res/pz%d.png'%(3+i))
