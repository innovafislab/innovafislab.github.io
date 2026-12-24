# pinza de pulgar e índice sobre el canto de una pila de discos con el eje e: las yemas la tocan a la misma altura; el corazón, recogido por debajo, no entra en ella
from pose2 import *
def pila(R,ab,ar):
    """cilindro de radio R que va de -ab a +ar a lo largo de e, desde la altura a la que tocan las yemas"""
    def d(p,c,e):
        q=p-c;a=q@e;r=np.linalg.norm(q-a[:,None]*e,axis=1)-R;m=(ar-ab)/2;b=np.abs(a-m)-(ar+ab)/2;return np.where((r>0)&(b>0),np.hypot(np.maximum(r,0),np.maximum(b,0)),np.maximum(r,b))
    return d
IDX=np.arange(0,len(V0),7)
def pinza3(dist,nat,u0,R,wn=.5,seeds=3,cf=None,ef=None,eE=None,wm=1.,hueco=.02,mesa=None):
    """eE: coseno que se busca entre el eje de la pila y el antebrazo (de la muñeca al codo); mesa: lo más que puede bajar la mano, desde donde tocan las yemas (dm); si se da, el corazón no tiene que ir por debajo"""
    x0=np.array(nat['th']+nat['ix']+nat['mi'],float);n=len(x0);G=fk(pose(x0));c0=(yema(G,1)[0]+yema(G,2)[0])/2;Ee=N(B['lowerarm02.R']['h']-B['wrist.R']['h'])
    def poseT(z):
        P=pose(z)
        for f_,k in((4,'ri'),(5,'li')):
            a=nat[k];P['finger%d-1.R'%f_]=(a[0],a[1],0);P['finger%d-2.R'%f_]=(a[2],0,0);P['finger%d-3.R'%f_]=(a[3],0,0)
        return P
    def f(z):
        G=fk(poseT(z[:n]));c=z[n:n+3];ax=N(z[n+3:n+6]);e=0;ps={}
        for k in(1,2):
            d=dist(skinV(G,FV[k]),c,ax);e+=2500*np.sum(np.clip(-d,0,None)**2);p,m,t=yema(G,k);q=p-c;a=q@ax;r=np.linalg.norm(q-a*ax)-R;e+=300*r*r+120*a*a;ps[k]=(p,m,t)
        d=dist(skinV(G,FV[3]),c,ax);e+=2500*np.sum(np.clip(hueco-d,0,None)**2)
        ctr=lambda p:c+ax*((p-c)@ax)
        for k in(1,2):
            p,m,t=ps[k];v=N(ctr(p)-p);e+=(2.6 if k==1 else 2.2)*(1-m@v)
        v1=N(ctr(ps[1][0])-ps[1][0]);v2=N(ctr(ps[2][0])-ps[2][0]);e+=2.5*(1+v1@v2)**2
        # el corazón, debajo del índice: su yema, del lado de -e
        p3=yema(G,3)[0]
        if mesa is None:e+=80*np.clip((p3-c)@ax+.10,0,None)**2
        else:
            for f_,k in((4,'ri'),(5,'li')):
                a=nat[k]
            S=skinV(G,IDX);e+=1500*np.sum(np.clip(-mesa-(S-c)@ax,0,None)**2)*50/len(IDX)*10
        e+=40*(np.linalg.norm(z[n+3:n+6])-1)**2
        if eE is not None:e+=(3 if mesa is None else 12)*(ax@Ee-eE)**2
        if cf is not None:e+=3000*np.sum((c-cf)**2)
        if ef is not None:e+=300*np.sum((z[n+3:n+6]-ef)**2)
        e+=wn*np.sum((((z[:n]-x0)/22)**2)*np.r_[np.ones(n-4),np.ones(4)*wm])
        lo=np.array([-32,-45,-35,-5,-12, 0,-14,5,0, 0,-10,5,0]);hi=np.array([45,35,40,60,60, 80,12,95,55, 85,10,95,55]);e+=.02*np.sum(np.clip(lo-z[:n],0,None)**2+np.clip(z[:n]-hi,0,None)**2);return e
    best=None
    for s in range(seeds):
        z0=np.r_[x0+np.random.RandomState(s).randn(n)*(0 if s==0 else 5),c0 if cf is None else cf,u0 if ef is None else ef]
        q=minimize(f,z0,method='L-BFGS-B',options=dict(maxiter=600,maxfun=80000))
        if best is None or q.fun<best.fun:best=q
    P=pose(best.x[:n])
    for f_,k in((4,'ri'),(5,'li')):
        a=nat[k];P['finger%d-1.R'%f_]=(a[0],a[1],0);P['finger%d-2.R'%f_]=(a[2],0,0);P['finger%d-3.R'%f_]=(a[3],0,0)
    return P,best.x[n:n+3],N(best.x[n+3:n+6]),best
