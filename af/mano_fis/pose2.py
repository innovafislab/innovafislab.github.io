# pinza sobre una esfera, un cilindro o un disco: los dedos tocan con la yema y ningún punto suyo entra en la pieza
from pose import *
FV={}
for f in range(1,6):
    j=[CH.index('finger%d-%d.R'%(f,k)) for k in(2,3)];FV[f]=[n for n in range(len(V0)) if WM[n,j].sum()>.45]
NBV={}
def skinV(G,idx):
    M=np.stack([G[b] for b in CH]);h=np.c_[V0[idx],np.ones(len(idx))];A=np.einsum('nb,bij->nij',WM[idx],M)+REST[idx][:,None,None]*np.eye(4);return np.einsum('nij,nj->ni',A,h)[:,:3]
def pinza2(dist,nat,wn=.6,dedos=(1,2,3),u0=None,opo=1.,junto=.19,seeds=2,cf=None,ef=None,ejp=60.,axt={1:0.,2:.09,3:-.09}):
    """dist(p,c,e): distancia (dm) de los puntos p a la superficie de la pieza, con centro c y eje e (o None); la solución: ángulos y centro"""
    x0=np.array(nat['th']+nat['ix']+nat['mi'],float);n=len(x0);G=fk(pose(x0));c0=(yema(G,1)[0]+yema(G,2)[0])/2
    def f(z):
        G=fk(pose(z[:n]));c=z[n:n+3];ax=None
        if len(z)>n+3:ax=N(z[n+3:n+6])
        e=0;ps={}
        for k in dedos:
            d=dist(skinV(G,FV[k]),c,ax);e+=2500*np.sum(np.clip(-d,0,None)**2);p,m,t=yema(G,k);dp=dist(p[None],c,ax)[0];e+=300*dp*dp;ps[k]=(p,m,t)
        c1=c if ax is None else None
        p1,m1,_=ps[1];q=np.mean([ps[k][0] for k in dedos if k>1],0);u=N(q-p1)
        ctr=lambda p:(c if ax is None else c+ax*((p-c)@ax))
        for k in dedos:
            p,m,t=ps[k];v=N(ctr(p)-p);e+=(2.2 if k==1 else 1.6)*(1-m@v)
        # enfrentados: el pulgar a un lado; los otros, al otro
        v1=N(ctr(p1)-p1)
        for k in dedos:
            if k>1:v=N(ctr(ps[k][0])-ps[k][0]);e+=opo*(1+v1@v)**2*(2. if k==2 else 1.)
        if 3 in dedos and 2 in dedos:e+=200*(np.linalg.norm(ps[2][0]-ps[3][0])-junto)**2
        if ax is not None:e+=40*(np.linalg.norm(z[n+3:n+6])-1)**2+ejp*sum(((ps[k][0]-c)@ax-axt[k])**2 for k in dedos)
        if cf is not None:e+=3000*np.sum((c-cf)**2)
        if ef is not None:e+=300*np.sum((z[n+3:n+6]-ef)**2)
        e+=wn*np.sum(((z[:n]-x0)/22)**2)
        lo=np.array([-32,-45,-35,-5,-12, 0,-14,5,0, 0,-10,5,0]);hi=np.array([45,35,40,60,60, 80,12,95,55, 85,10,95,55]);e+=.02*np.sum(np.clip(lo-z[:n],0,None)**2+np.clip(z[:n]-hi,0,None)**2);return e
    best=None
    for s in range(seeds):
        z0=np.r_[x0+np.random.RandomState(s).randn(n)*(0 if s==0 else 5),c0 if cf is None else cf]
        if u0 is not None:z0=np.r_[z0,u0]
        q=minimize(f,z0,method='L-BFGS-B',options=dict(maxiter=500,maxfun=60000))
        if best is None or q.fun<best.fun:best=q
    P=pose(best.x[:n])
    for f_,k in((4,'ri'),(5,'li')):
        a=nat[k];P['finger%d-1.R'%f_]=(a[0],a[1],0);P['finger%d-2.R'%f_]=(a[2],0,0);P['finger%d-3.R'%f_]=(a[3],0,0)
    return P,best.x[n:n+3],(N(best.x[n+3:n+6]) if u0 is not None else None),best
esfera=lambda R:(lambda p,c,e:np.linalg.norm(p-c,axis=1)-R)
def cilindro(R,h):
    """de radio R y semialtura h, con el eje e"""
    def d(p,c,e):
        q=p-c;a=q@e;r=np.linalg.norm(q-a[:,None]*e,axis=1)-R;b=np.abs(a)-h;return np.where((r>0)&(b>0),np.hypot(np.maximum(r,0),np.maximum(b,0)),np.maximum(r,b))
    return d
