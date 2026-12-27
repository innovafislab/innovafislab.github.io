# el freno, cogido por la pesa: un cilindro de eje vertical de 29 mm
from agarra import *
from pinta3 import dibuja
import sys,time,pickle
CP=np.array([-46.,63.,201.5]);RP=14.7
gp,gn=nube['GFR'];kp=~((np.hypot(gp[:,0]-CP[0],gp[:,2]-CP[2])<16)&(gp[:,1]<71.5));P1,N1,_=zona(['fijo','GSO','T0','T1'],CP,340);Pn=np.r_[P1,gp[kp]];Nn=np.r_[N1,gn[kp]];EP=(Pn,Nn,cKDTree(Pn))
def G(az,el,be,mid=True,un=((1,2.),(2,.6)),ext=-15,wx=.5):
    cil=Cil(CP,RP);b=np.radians(be);p=np.array([np.sin(b),0,-np.cos(b)]);l=np.cross([0,1,0],p);g=np.radians(28)
    con=[(1,.58,0.,cil,CP-RP*p,(.30,1.4)),(2,.55,0.,cil,CP+RP*p+np.array([0,3.,0]),(.25,1.))]+([(3,.55,0.,cil,None,(0,.8))] if mid else [])
    return dict(c=CP,esc=EP,pz=lambda V:dcil(V,CP,RP,54.6,70.4),az=az,el=el,con=con,un=un,mar=2.5,ext=ext,wx=wx,ym=34.)
def corre(sal,noms=('man','res','dia'),bes=(10,40,70),tls=(0,30,60),azs=(28,),el=(3,35),it=(40,60),**k):
    best=[]
    for n in noms:
        P=PS[n]
        for be in bes:
            for tl in tls:
                for az in azs:
                    g_=G(az,el,be,**k);b=np.radians(be);p=np.array([np.sin(b),0,-np.cos(b)]);t=np.radians(tl);l=np.cross([0,1,0],p)
                    if l@np.array([-.6,0,-.8])<0:l=-l
                    f=np.cos(t)*l-np.sin(t)*np.array([0,1.,0]);R0=marco(p,f,P['p'],P['f']);o0=CP-R0@P['c'];g0=dict(g_);lj=np.array([[0,-9000.,0]]);g0.update(esc=(lj,np.array([[0,1.,0]]),cKDTree(lj)),pz=None,wx=.35);t0=time.time();q0=resuelve(g0,x21(P['x']),R0,o0,it=it[0]);q=resuelve(g_,q0['x'],q0['R'],q0['o'],mu0=q0['mu'],it=it[1]);print(n,'be',be,'tl',tl,'az',az,'%.0fs'%(time.time()-t0),'(solo %.1f)'%q0['coste'],informe(g_,q),flush=True);best.append((q['coste'],be,(n,tl,az),q))
    best.sort(key=lambda b:b[0]);pickle.dump(best,open(S_+sal+'.pkl','wb'));return best
if __name__=='__main__':
    b=corre('pes1');print(choques(b[0][3],('fijo','GSO','T0','T1','GFR'))[:8]);dibuja(b[0][3],CP,'/tmp/res/pz3.png');dibuja(b[1][3],CP,'/tmp/res/pz4.png')
