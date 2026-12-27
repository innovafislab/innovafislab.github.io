from pes import *
def az_(a,y=62.):a=np.radians(a);return CP*np.array([1,0,1])+np.array([RP*np.sin(a),y,RP*np.cos(a)])
def G3(az,el,t1,t2,t3,y=(62,63,61),un=((1,1.2),),ext=0,wx=.5,wt=.35):
    cil=Cil(CP,RP);con=[(1,.60,0.,cil,az_(t1,y[0]),(wt,1.2)),(2,.60,0.,cil,az_(t2,y[1]),(wt,.8)),(3,.60,0.,cil,az_(t3,y[2]),(wt,.6))]
    return dict(c=CP,esc=EP,pz=lambda V:dcil(V,CP,RP,54.6,70.4),az=az,el=el,con=con,un=un,mar=2.2,ext=ext,wx=wx,ym=34.)
def corre3(sal,L,noms=('res','clb','sue'),it=(40,60),az=50,el=(0,30),**k):
    best=[]
    for n in noms:
        P=PS[n]
        for (t1,t2,t3,fv) in L:
            g_=G3(az,el,t1,t2,t3,**k);p=u((az_((t2+t3)/2)-az_(t1))*np.array([1,0,1]));f=u(np.array(fv,float));R0=marco(p,f,P['p'],P['f']);o0=CP-R0@P['c'];g0=dict(g_);lj=np.array([[0,-9000.,0]]);g0.update(esc=(lj,np.array([[0,1.,0]]),cKDTree(lj)),pz=None,wx=.35);t0=time.time();q0=resuelve(g0,x21(P['x']),R0,o0,mu0=(0,0,0),it=it[0]);q=resuelve(g_,q0['x'],q0['R'],q0['o'],mu0=q0['mu'],it=it[1]);print(n,(t1,t2,t3,fv),'%.0fs'%(time.time()-t0),'(solo %.1f)'%q0['coste'],informe(g_,q)[:330],flush=True);best.append((q['coste'],(t1,t2,t3),(n,fv,az),q))
    best.sort(key=lambda b:b[0]);pickle.dump(best,open(S_+sal+'.pkl','wb'));return best
if __name__=='__main__':
    b=corre3('pes3',[(85,-110,-60,(0,1,0)),(85,-110,-60,(-.3,.8,-.5)),(60,-120,-75,(0,1,-.2)),(110,-90,-40,(0,1,0)),(60,-95,-50,(-.6,.7,-.3))])
    for i in range(3):print(b[i][:3],choques(b[i][3],('fijo','GSO','T0','T1','GFR'))[:6]);dibuja(b[i][3],CP,'/tmp/res/pz%d.png'%(3+i))
