# donde.py mov.json esc.json t : en ese instante, por dónde se cruzan la mano o la manga con cada cosa, y qué parte de la mano es
import sys
from choque import *
from coge import W,BO,IB,nb,P as P0,coloca
def ve(mov,esc,t,que=('motor',)):
    F=json.load(open(mov));R,G=carga(esc);x,qo=F[int(t*60)][:2];X=np.zeros(24);X[:23]=x;q=RO.from_quat(qo[:4]).as_matrix();o=np.array(qo[4:])*1000;V=piel(X)@q.T+o;A=aris(TQ);NB={v:k for k,v in IB.items()}
    for k in que:
        for V_,T_,i,tr in G[k]:
            t_=V_[T_]
            C=Cosa(t_,1.2);
            if len(C.p)<1:continue
            a,b=V[A[:,0]],V[A[:,1]];l=np.linalg.norm(b-a,axis=1);qq=C.sc.run(a.astype(np.float32),((b-a)/np.maximum(l,1e-6)[:,None]).astype(np.float32),output=1);c=(np.asarray(qq['primID'])>=0)&(np.asarray(qq['primID'])<C.nt)&(np.asarray(qq['tfar'])<l)
            if c.any():
                x_=a[c]+(b[c]-a[c])*(np.asarray(qq['tfar'])[c]/l[c])[:,None];ia=A[c][:,0];ia=ia[ia<nb]
                from collections import Counter
                print(k,i,'tri',len(T_),'caja',V_[np.unique(T_)].min(0).round(),V_[np.unique(T_)].max(0).round(),'| cruces',int(c.sum()),x_.min(0).round(1),x_.max(0).round(1),Counter(NB[int(BO[j][W[j].argmax()])] for j in ia).most_common(4))
if __name__=='__main__':ve(sys.argv[1],sys.argv[2],float(sys.argv[3]),sys.argv[4].split(',') if len(sys.argv)>4 else ('motor',))
