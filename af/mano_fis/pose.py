from mano import *
r=np.radians
def yema(G,f):
    b='finger%d-3.R'%f;g=G[b];p=np.mean([ap(g,V0[n]) for n in YE[f]],0);return p,g[:3,:3]@B[b]['pal'],g[:3,:3]@B[b]['d']
# variables: pulgar (3 de la base, nudillo, falange), índice (nudillo, separación, media, última), corazón (igual); c: centro del objeto; u: eje de los dedos al pulgar
NAT=dict(th=[10,-8,0,18,18],ix=[42,0,42,22],mi=[48,0,46,24],ri=[58,0,52,28],li=[62,0,52,30])
def pose(x):
    P={'finger1-1.R':(x[0],x[1],x[2]),'finger1-2.R':(x[3],0,0),'finger1-3.R':(x[4],0,0)}
    for k,f in enumerate((2,3)):
        a=x[5+4*k:9+4*k];P['finger%d-1.R'%f]=(a[0],a[1],0);P['finger%d-2.R'%f]=(a[2],0,0);P['finger%d-3.R'%f]=(a[3],0,0)
    return P
def pinza(R,ri=None,li=None,mid=True,nat=None,sep=0.,wn=.05):
    """dedos pulgar, índice (y corazón) sobre una esfera de radio R (en unidades de la malla: 0,1 m)"""
    n0=dict(NAT,**(nat or {}));x0=np.array(n0['th']+n0['ix']+n0['mi'],float);n=len(x0)
    G=fk(pose(x0));c0=(yema(G,1)[0]+yema(G,2)[0])/2
    def f(z):
        G=fk(pose(z[:n]));c=z[n:n+3];e=0;p1,m1,d1=yema(G,1);D=c-p1;l=np.linalg.norm(D);e+=400*(l-R)**2;u=D/l;e+=2.2*(1-m1@u)
        for q,g in((2,1.),(3,1. if mid else 0.)):
            if not g:continue
            p,m,d=yema(G,q);E=c-p;L=np.linalg.norm(E);v=E/L;e+=g*(400*(L-R)**2+1.6*(1-m@v));
            e+=g*3.0*(1+u@v)**2 if q==2 else g*1.2*(1+u@v)**2
        if mid:e+=200*(np.linalg.norm(yema(G,2)[0]-yema(G,3)[0])-.19-sep)**2
        e+=wn*np.sum(((z[:n]-x0)/22)**2)
        lo=np.array([-30,-45,-35,-5,-12, 0,-14,5,0, 0,-10,5,0]);hi=np.array([45,35,40,60,60, 80,12,95,55, 85,10,95,55]);e+=.02*np.sum(np.clip(lo-z[:n],0,None)**2+np.clip(z[:n]-hi,0,None)**2);return e
    best=None
    for s in range(3):
        z0=np.r_[x0+np.random.RandomState(s).randn(n)*(0 if s==0 else 6),c0];q=minimize(f,z0,method='L-BFGS-B',options=dict(maxiter=400));q=minimize(f,q.x,method='Powell',options=dict(maxiter=4000,xtol=1e-3,ftol=1e-7)) if s==0 else q
        if best is None or q.fun<best.fun:best=q
    P=pose(best.x[:n]);a,b=n0['ri'],n0['li']
    for f_,a in((4,ri or n0['ri']),(5,li or n0['li'])):P['finger%d-1.R'%f_]=(a[0],a[1],0);P['finger%d-2.R'%f_]=(a[2],0,0);P['finger%d-3.R'%f_]=(a[3],0,0)
    return P,best.x[n:],best
def marco(P,c):
    """ejes de la mano ya puesta: origen, el objeto; x: del pulgar al índice; y: a lo largo de la mano, de la muñeca a los dedos; z: el que falta"""
    G=fk(P);p1=yema(G,1)[0];p2=yema(G,2)[0];return p1,p2
def quads():
    vt=sorted({t for k in keep for t in FT[k]});it={t:n for n,t in enumerate(vt)};return [[ix[i] for i in F[k]] for k in keep],[[it[t] for t in FT[k]] for k in keep],T[vt]
