# g_tor8.py : la tuerca, con los dedos abiertos: la misma mano, y las yemas a 6 mm. Y cuánto se separa la mano de la tabla entre dos posturas guardadas
from g_tor7 import *
def ab(a):
    fi,al,g,d=a;T=TS[fi];pt=PTF(fi)+GMA*al;fa,A=pla(T,pt,al*SY);fb,B=pla(T,pt+180,al*SY)
    q=ajusta([(1,.8,0,fa,dict(d=d,wd=2.,wn=.8)),(2,.86,0,fb,dict(d=d,wd=2.,wn=.8))],T.sdf,E0,g['R'],g['o'],g['x'],libre=(),mu0=(-14,2),wx=.7,wR=60.,wo=.35,it=40,holg=1.2,wsdf=1.6);return fi,al,(q['x']-g['x']),(q['o']-g['o']),q['inf']['pen'],[c[1] for c in q['inf']['c']]
if __name__=='__main__':
    TAB=pickle.load(open('tor7.pkl','rb'))
    with Pool(2) as p:r=p.map(ab,[(fi,al,TAB[i][j],6.) for i,fi in enumerate(FIS) for j,al in enumerate(ALS)],chunksize=1)
    for q in r:print(q[0],q[1],q[2].round().astype(int).tolist(),q[3].round(1).tolist(),q[4],q[5])
    D=np.array([q[2] for q in r]);print('media',D.mean(0).round(1).tolist());pickle.dump(r,open('tor8.pkl','wb'))
    # entre posturas: la distancia de las yemas a la tuerca y lo que se mete el resto
    from scipy.spatial.transform import Slerp
    P=[[(g['x'],*rel(TS[fi],g)) for g in TAB[i]] for i,fi in enumerate(FIS)]
    def en(fi,al):
        i=min(len(FIS)-2,int(np.searchsorted(FIS,fi,side='right')-1));t=(fi-FIS[i])/(FIS[i+1]-FIS[i]);L=[al*(al-1)/2,1-al*al,al*(al+1)/2]
        def fila(i):
            x=sum(l*p[0] for l,p in zip(L,P[i]));o=sum(l*p[2] for l,p in zip(L,P[i]));Q=[RO.from_matrix(p[1]).as_quat() for p in P[i]];Q=[q if q@Q[1]>0 else -q for q in Q];q=sum(l*q for l,q in zip(L,Q));return x,q/np.linalg.norm(q),o
        a,b=fila(i),fila(i+1);qb=b[1] if a[1]@b[1]>0 else -b[1];q=a[1]*(1-t)+qb*t;return a[0]*(1-t)+b[0]*t,RO.from_quat(q).as_matrix(),a[2]*(1-t)+b[2]*t
    w=[]
    for fi in(0,6,13,20,26,33,39,45,52,58,65):
        T=Tor(fi)
        for al in(-1,-.5,0,.5,1):
            x,Rr,oo=en(fi,al);X=X24(x);R=T.R@Rr;o=T.R@oo+T.c;V,M=coloca(X,R,o);d=T.sdf(V);lib=(Wf[:nb,IB['f13']]>.35)|(Wf[:nb,IB['f23']]>.35);pt=PTF(fi)+GMA*al;s=[]
            for f,t,k in((1,.8,0),(2,.86,180)):
                fs,A=pla(T,pt+k,al*SY);p,n=yem(M,f,t);s.append(round(float(fs(R@p+o)[0]),1))
            w.append((fi,al,s,round(float(d[lib].min()),1),round(float(d[~lib].min()),1)))
    for q in w:
        if q[3]<-2 or q[4]<-.2 or max(np.abs(q[2]))>1.2:print('ojo',q)
    print('peor',min(q[3] for q in w),min(q[4] for q in w),max(max(np.abs(q[2])) for q in w))
