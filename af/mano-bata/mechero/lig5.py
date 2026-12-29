# lig5.py : con qué agarre, de los de lig.pkl, y en qué postura se prende la mecha viéndose la llama: el encendedor llega por detrás y por la derecha; y cómo se coge de la mesa sin pasar por encima de la balanza
from lig2 import *
import itertools
G=pickle.load(open('lig.pkl','rb'));T=[]
def mun(Rs,e):
    # vectorizado: R (n,3,3), e (3) -> doblar y ladear
    v=np.einsum('nji,j->ni',Rs,u(e));r=np.hypot(e0[1],e0[2]);ph=np.degrees(np.arctan2(e0[2],e0[1]));d0=np.degrees(np.arcsin(np.clip(v[:,2]/r,-1,1)));B=None
    for d in(d0-ph,180-d0-ph):
        d=(d+180)%360-180;y=r*np.cos(np.radians(ph+d));l=np.degrees(np.arctan2(v[:,1],v[:,0])-np.arctan2(y,e0[0]));l=(l+180)%360-180
        if B is None:B=np.stack([d,l],1)
        else:
            c=np.stack([d,l],1);k=np.abs(c).sum(1)<np.abs(B).sum(1);B[k]=c[k]
    return B
E_=[(th,el,(np.cos(np.radians(th))*np.cos(np.radians(el)),np.sin(np.radians(el)),np.sin(np.radians(th))*np.cos(np.radians(el)))) for th in(5,15,25,35,45,55,65,75) for el in(18,24,30,36,42)]
co=lambda m:((m[:,0]+14)/16)**2+((m[:,1]-2)/9)**2+(np.maximum(0,np.abs(m[:,0]+5)-45)/5)**2+(np.maximum(0,np.abs(m[:,1])-20)/4)**2
if __name__=='__main__':
    A=[np.radians(x) for x in range(-90,-9,10)];TT=(1.2,1.3,1.4,1.5,1.57,1.65,1.75);RO_=range(-180,180,15);P_=list(itertools.product(A,TT,RO_));W=np.array([Wluz(a,t)[0]@Ry(np.radians(r)) for a,t,r in P_]);D=np.array([Wluz(a,t)[1] for a,t,r in P_])
    YA=np.radians(np.arange(-180,180,10));WM=np.array([Ry(y)@Rx(np.pi/2) for y in YA]);seen=[]
    for gi,g in enumerate(G):
        k=tuple(np.round(g['x']/5))
        if k in seen or g['inf']['cost']>40:continue
        seen.append(k);R=np.einsum('nij,jk->nik',W,g['R']);RM=np.einsum('nij,jk->nik',WM,g['R'])
        # la mesa
        bm=[]
        for th,el,e in E_:
            if th<20 or el<24:continue
            m=mun(RM,e);c=co(m)+((el-30)/12)**2+((th-55)/25)**2;i=c.argmin();bm.append((c[i],round(np.degrees(YA[i])),th,el,m[i].round().tolist()))
        bm.sort(key=lambda q:q[0]);V0=piel(g['X'])@g['R'].T+g['o'];bl=[]
        C=[]
        for th,el,e in E_:
            m=mun(R,e);c=co(m)+((el-24)/14)**2+(max(0,30-th)/20)**2
            for i in c.argsort()[:12]:C.append((c[i],i,th,el,m[i].round().tolist()))
        C.sort(key=lambda q:q[0])
        for c,i,th,el,m in C[:150]:
            pos=np.array([0,57.2,0])+D[i]*5.5-W[i]@ENB;V=V0@W[i].T+pos;q=min(sdf.base(V).min(),sdf.rueda(V).min(),V[:,1].min());z=np.stack([V[:,0],V[:,1]-54.6,V[:,2]],1);r=np.hypot(z[:,0],z[:,2]);w=np.where((r<14)&(V[:,1]<60)&(V[:,1]>27),r-14,9).min()
            # se ve la llama: nada de la mano entre ella y la cámara
            oc=0
            for F_ in([0,60,0],[0,68,0]):
                for cam in((0,.39,.92),(0,.53,.85)):
                    s=(V-F_)@np.array(cam);p=(V-F_)-s[:,None]*np.array(cam);oc+=((s>2)&((p**2).sum(1)<5**2)).any()
            bl.append((c+max(0,1.5-min(q,w))**2*.5+oc*3,round(float(c),1),[round(np.degrees(P_[i][0])),P_[i][1],P_[i][2]],th,el,m,round(float(min(q,w)),1),oc))
        bl.sort(key=lambda q:q[0]);print(gi,'coste',round(float(g['inf']['cost']),1),'mesa',[round(float(bm[0][0]),1)]+list(bm[0][1:]),'luz',[list(b[1:]) for b in bl[:3]])
        T.append((bm[0][0]+bl[0][0]+float(g['inf']['cost'])*.12,gi,bm[0],bl[0]))
    T.sort(key=lambda q:q[0])
    for t in T[:8]:print(round(float(t[0]),1),t[1],t[2],t[3])
    pickle.dump(T,open('lig5.pkl','wb'))
