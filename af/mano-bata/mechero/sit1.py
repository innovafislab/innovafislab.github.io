from sitios import *
import itertools
DB=[]
def busca(esc,q,Ls,Hs,psis=(-80.,-68.)):
    R,G=carga(esc);LS=['otro','motor','medidor','oscil','balanza','crono'];lej=lambda p:(p[:,1]>1.0)&(p[:,1]<330)&(p[:,0]>-330)&(p[:,0]<560)&(p[:,2]>-190)&(p[:,2]<520);est=Cosa(np.concatenate([malla(G[k]) for k in LS if k in G]),2.2,lej);out=[]
    a=np.radians(-30);W2,d=Wluz(a,1.5);W2=W2@Ry(np.radians(-75));p2=np.array([q[0],57.2,q[1]])+d*5.5-W2@ENB;V,M,mu=pose(A['lig']['c'],W2,p2,ELZ);ZP=np.concatenate([V,M])
    ch=[pose(A['chi'][n],np.eye(3),np.zeros(3),EC)[:2] for n in 'ca'];ch=np.concatenate([np.concatenate(c) for c in ch]);ch[:,1]+=-25.8;ch=ch[::2]
    t=np.linspace(0,2*np.pi,48);cy0=np.concatenate([np.stack([24.8*np.cos(t),np.full(48,y),24.8*np.sin(t)],1) for y in(.8,20,40,60,78)])
    HH=[]
    for H in Hs:
        h=np.array([H[0],0,H[1]]);r=dict(mont=est.K.query(cy0+h)[0].min(),pren=cilv(ZP,H,24.8,0,78),mech=np.hypot(H[0]-q[0],H[1]-q[1])-24.8-32.6)
        if min(r.values())<3:continue
        r['mano']=est.K.query(ch[::3]+h)[0].min();r['manomec']=mech(ch+h,q);HH.append((H,r))
    for L in Ls:
        for psi in psis:
            W=Ry(np.radians(psi))@Rx(np.pi/2);p=np.array([L[0],6.0,L[1]]);le=mallaE_(W,p);V1=[np.concatenate(pose(A['lig'][n],W,p,ELM)[:2])[::2] for n in 'ca'];m1=min(mech(z,q) for z in V1);e1=min(est.K.query(z[::2])[0].min() for z in V1);ml=min(np.hypot(le[:,0]-q[0],le[:,2]-q[1]).min()-32.6,est.K.query(le)[0].min())
            DB.append((round(m1,1),round(float(e1),1),round(float(ml),1),L,psi))
            if m1<3 or e1<2 or ml<3:continue
            Kl=cKDTree(le)
            for H,r in HH:
                c=min(cilv(z,H,24.8,0,78) for z in V1);k=Kl.query(ch+[H[0],0,H[1]])[0].min();f=Kl.query(cy0+[H[0],0,H[1]])[0].min();s=dict(lig_mech=m1,lig_mont=e1,lig_chi=c,chi_lig=k,chi_mont=r['mano'],chi_mech=r['manomec'],pren_chi=r['pren'],juntos=f);out.append((min(m1,8)+min(e1,8)+min(c,10)+min(k,8)+min(r['mano'],8)+min(r['pren'],8)+min(f,8)-.02*abs(L[0]-300)-.01*abs(H[0]-300)-.03*max(0,H[0]-350),L,psi,H,{k_:round(float(v),1) for k_,v in s.items()}))
    out.sort(key=lambda z:-z[0])
    print(esc,'prender: mano al mechero',round(mech(ZP,q),1),'al montaje',round(est.K.query(ZP)[0].min(),1),'muñeca',mu)
    if not out:DB.sort(key=lambda z:-min(z[:3]));print(len(HH),DB[:8])
    for o in out[:14]:print(round(o[0],1),*o[1:])
    return out
if __name__=='__main__':
    if 'S' in sys.argv[1]:busca('S1.json',(216,147),[(x,z) for x in range(330,392,12) for z in range(75,131,11)],[(x,z) for x in range(190,401,15) for z in range(0,81,12)])
    if 'T' in sys.argv[1]:busca('T1.json',(201,242),[(x,z) for x in range(230,290,12) for z in range(30,160,14)],[(x,z) for x in range(140,261,15) for z in range(-40,190,14)])
