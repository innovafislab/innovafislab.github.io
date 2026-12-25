# afina.py: segunda vuelta, desde la mejor: los dedos no se meten en el disco más que lo que se aplasta una yema
import agarre as ag
from agarre import *
KP=[1.]
PRI[('f1-3',0)]=8;SIG[('f1-3',0)]=4.;PRI[('f1-2',0)]=-10;SIG[('f1-2',0)]=8.
def res2(x):
    p=ang(x[6:]);V=coloca(x);N=normales(V,F);r=[]
    for f in(1,2,3,4):
        c=V[PAD[f]].mean(0);m=meta(f);sg=1 if f>1 else -1
        r+=[(c[0]-m[0]+sg*.0008)/.0004,(c[1]-m[1])/.003,(c[2]-m[2])/.0035]
        n=N[PAD[f]].mean(0);n/=np.linalg.norm(n);r+=list((n-np.array([-sg,0,0]))/(.15 if f>1 else .34))
    I=np.concatenate([FIN[f] for f in range(1,6)]);d=sdfm(V[I]);r+=list(np.minimum(d+.0010,0)/.00045*KP[0])
    c=V[PAD[5]].mean(0);r+=[(c[0]-.0085)/.004,(c[1]+.038)/.008,(np.hypot(c[1],c[2])-.066)/.008]
    for (n,v) in zip(JN,x[6:]):r.append((v-PRI[n])/SIG[n])
    O=puntos(p)
    for a,b in((2,3),(3,4),(4,5)):
        for i in range(3):
            for j in range(3):g=(dseg(O[a][i],O[a][i+1],O[b][j],O[b][j+1])-(RAD[a][i]+RAD[b][j])*.98);r.append(min(g,0)/.0006)
    r+=[(x[6+JN.index((f'f{f}-3',0))]-.40*x[6+JN.index((f'f{f}-2',0))])/4 for f in(2,3,4,5)]
    A=Ro.from_rotvec(x[:3]).as_matrix();e=A@EJ;r+=list((e-EO)/.12);return np.array(r)
if __name__=='__main__':
    x0=np.load('agarre2.npy');best=None
    for s in range(10):
        rg=np.random.default_rng(100+s);x=x0.copy()
        if s:x[6:]+=rg.normal(0,5,len(JN));x[:3]+=rg.normal(0,.05,3);x[3:6]+=rg.normal(0,.3,3)
        for k in(.3,1.,2.):KP[0]=k;o=least_squares(res2,x,method='trf',max_nfev=50,x_scale=np.r_[[.2]*3,[1]*3,[10]*len(JN)]);x=o.x
        d=sdfm(coloca(x)).min()*1000;print(s,round(o.cost,1),'metido %.2f'%d,flush=True)
        if best is None or o.cost<best.cost:best=o
    x=best.x;np.save('agarre2.npy',x);p=ang(x[6:]);print({k:np.round(v,1).tolist() for k,v in p.items()});V=coloca(x);N=normales(V,F)
    for f in(1,2,3,4,5):c=V[PAD[f]].mean(0)*1000;n=N[PAD[f]].mean(0);print('yema',f,np.round(c,1),'radio %.1f'%np.hypot(c[1],c[2]),'normal',np.round(n/np.linalg.norm(n),2))
    A=Ro.from_rotvec(x[:3]).as_matrix();print('antebrazo',np.round(A@EJ,2),'muñeca',np.round(x[3:6]*10,1))
