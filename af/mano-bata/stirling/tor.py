# los tornillos negros: pulgar, índice y corazón alrededor del pomo, desde arriba. rod: cuánto han rodado los dedos con él (grados)
from agarra import *
import sys,time,pickle
YB=36.2 # la base de la escala, ya puesta
def G(xs,az,el,be,rod=0.,tres=True,ks=('fijo','GSO','T0','T1'),c_=None):
    c=np.array([xs,41.6,222.7]);cil=Cil(c,5.4);b=np.radians(be+rod);p=np.array([np.sin(b),0,-np.cos(b)]) # p: del pulgar al índice
    P,N,_=zona(ks,c,340);d=np.hypot(P[:,0]-c[0],P[:,2]-c[2]);k=~((d<8)&(P[:,1]>36.4));P,N=P[k],N[k]
    pz=lambda V:dcil(V,c,5.4,36,44.3)
    g=np.radians(24)
    q1=c-5.4*p;q2=c+5.4*(np.cos(g)*p+np.sin(g)*np.cross([0,1,0],p)*(-1));q3=c+5.4*(np.cos(g)*p-np.sin(g)*np.cross([0,1,0],p)*(-1))
    if not tres:q2=c+5.4*p
    con=[(1,.70,0.,cil,q1,(.45,1.2)),(2,.70,0.,cil,q2,(.45,1.))]+([(3,.72,0.,cil,q3,(.35,.7))] if tres else [])
    return dict(c=c,esc=(P,N,cKDTree(P)),pz=pz,az=az,el=el,con=con,un=[(1,2.),(2,1.)],mar=2.,ext=-12,wx=.5,ym=34.)
def corre(xs,sal,noms=('cla','clb','dia','dic'),bes=(-20,15,50),tls=(55,75),azs=(35,),el=(8,40),it=(40,60),tres=True):
    best=[]
    for n in noms:
        P=PS[n]
        for be in bes:
            for tl in tls:
                for az in azs:
                    g_=G(xs,az,el,be,tres=tres);b=np.radians(be);p=np.array([np.sin(b),0,-np.cos(b)]);t=np.radians(tl);l=np.cross([0,1,0],p) # l: horizontal, a un lado de la pinza
                    if l[0]>0:l=-l
                    f=np.cos(t)*l-np.sin(t)*np.array([0,1.,0]);R0=marco(p,f,P['p'],P['f']);o0=g_['c']-R0@P['c'];g0=dict(g_);lj=np.array([[0,-9000.,0]]);g0.update(esc=(lj,np.array([[0,1.,0]]),cKDTree(lj)),pz=None,wx=.35);t0=time.time();q0=resuelve(g0,x21(P['x']),R0,o0,it=it[0]);q=resuelve(g_,q0['x'],q0['R'],q0['o'],mu0=q0['mu'],it=it[1]);print(n,'be',be,'tl',tl,'az',az,'%.0fs'%(time.time()-t0),'(solo %.1f)'%q0['coste'],informe(g_,q),flush=True);best.append((q['coste'],be,(n,tl,az),q))
    best.sort(key=lambda b:b[0]);pickle.dump(best,open(S_+sal+'.pkl','wb'));return best
if __name__=='__main__':
    b=corre(74.3,'tor1');print(choques(b[0][3],('fijo','GSO','T0'))[:8])
