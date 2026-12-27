# la pesa, entre el pulgar (encima, en el borde) y el índice y el corazón (debajo)
from pes import *
AR=Plano([0,70.9,0],[0,1,0]);AB=Plano([0,55.0,0],[0,-1,0])
def G4(az,el,th=(-37,70.9,209),i2=(-47,55,197),i3=(-45,55,212),un=((1,2.),),ext=-10,wx=.45,wt=.35,w3=.5):
    con=[(1,.62,0.,AR,th,(wt,1.2)),(2,.55,0.,AB,i2,(wt,.9)),(3,.52,0.,AB,i3,(wt,w3))]
    return dict(c=CP,esc=EP,pz=lambda V:np.minimum(dcil(V,CP,RP,55.6,70.6),99),az=az,el=el,con=con,un=un,mar=2.2,ext=ext,wx=wx,ym=34.)
def corre4(sal,L,noms=('res','clb','sue','cla'),it=(40,60),az=52,el=(0,32),ini=None,wel=1.,**k):
    best=[] if ini is None else ini
    for n in noms:
        P=PS[n]
        for pv,fv in L:
            g_=G4(az,el,**k);g_['wel']=wel;R0=marco(pv,fv,P['p'],P['f']);o0=CP+np.array([4,0,3])-R0@P['c'];g0=dict(g_);lj=np.array([[0,-9000.,0]]);g0.update(esc=(lj,np.array([[0,1.,0]]),cKDTree(lj)),pz=None,wx=.35);t0=time.time();q0=resuelve(g0,x21(P['x']),R0,o0,mu0=(-5,0,0),it=it[0]);q=resuelve(g_,q0['x'],q0['R'],q0['o'],mu0=q0['mu'],it=it[1]);print(n,pv,fv,'%.0fs'%(time.time()-t0),'(solo %.1f)'%q0['coste'],informe(g_,q)[:360],flush=True);best.append((q['coste'],0,(n,pv,fv,az),q))
    best.sort(key=lambda b:b[0]);pickle.dump(best,open(S_+sal+'.pkl','wb'));return best
if __name__=='__main__':
    b=corre4('pes4',[((0,-1,0),(-.75,-.1,-.6)),((.2,-1,0),(-.7,-.4,-.5)),((-.3,-1,-.2),(-.8,0,-.5))])
    for i in range(3):print(b[i][:3],choques(b[i][3],('fijo','GSO','T0','T1','GFR'))[:6]);dibuja(b[i][3],CP,'/tmp/res/pz%d.png'%(3+i))
