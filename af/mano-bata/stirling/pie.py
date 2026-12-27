# el poste de la escala: el pulgar en la cara de delante; el índice y el corazón, detrás
from agarra import *
import sys,time
PX,Y0,Y1,ZF,ZB=43.2,35.3,100.3,197.4,186.5;C=np.array([PX,76.,(ZF+ZB)/2]);caja=lambda V:dcaja(V,np.array([PX-13.8,Y0,ZB]),np.array([PX+13.8,Y1,ZF]))
E1=zona(['fijo'],C,360);Ej=zona(['fijo','GSO'],C,360)
# la nube de la escala, sin el poste (que va aparte)
g=nube['GSO'][0];k=~((np.abs(g[:,0]-PX)<14.5)&(g[:,1]>37)&(g[:,1]<98));Pn=np.r_[E1[0],g[k]];Nn=np.r_[E1[1],nube['GSO'][1][k]];Ej=(Pn,Nn,cKDTree(Pn))
fr=Plano([PX,0,ZF],[0,0,1]);at=Plano([PX,0,ZB],[0,0,-1])
def G(az,el,yp=74.):return dict(c=C,esc=Ej,pz=caja,az=az,el=el,con=[(1,.58,0.,fr,(PX+1,yp,0),.45),(2,.50,0.,at,(PX+2,yp+7,0),.40),(3,.50,0.,at,(PX+2,yp-11,0),.36)],un=[(1,2.)],mar=4.)
def corre(noms,azs,tls,yps,it=(40,70),sal='pie',**kw):
    best=[]
    for n in noms:
        P=PS[n]
        for az in azs:
            for tl in tls:
                for yp in yps:
                    f=(-np.cos(np.radians(tl)),-np.sin(np.radians(tl)),0);R0=marco((0,0,-1),f,P['p'],P['f']);c=np.array([PX+4,yp,(ZF+ZB)/2]);o0=c-R0@P['c'];g_=G(az,(3,24),yp);g_.update(kw);t=time.time()
                    # primero, solo el agarre; después, con todo lo demás
                    g0=dict(g_);lj=np.array([[0,-9000.,0]]);g0.update(esc=(lj,np.array([[0,1.,0]]),cKDTree(lj)),pz=None,wx=.30);q0=resuelve(g0,x21(P['x']),R0,o0,it=it[0]);q=resuelve(g_,q0['x'],q0['R'],q0['o'],mu0=q0['mu'],it=it[1]);print(n,'az',az,'tl',tl,'yp',yp,'%.0fs'%(time.time()-t),'(solo agarre %.1f)'%q0['coste'],informe(g_,q),flush=True);best.append((q['coste'],az,tl,q))
    best.sort(key=lambda b:b[0]);import pickle;pickle.dump(best,open(S_+sal+'.pkl','wb'));return best
if __name__=='__main__':corre(('cla','clb','res'),(45,),(5,25,45),(72,),wa=9.)
