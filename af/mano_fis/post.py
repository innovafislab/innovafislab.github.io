# post.py : posturas de la mano nueva sobre una pieza (cilindro, tubo o esfera). Las yemas del pulgar y del índice (y del corazón), enfrentadas, tocan la pieza por su centro y las uñas quedan hacia fuera
import numpy as np,sys,time,json
from scipy.optimize import minimize
from mv import *
M=Mano(corte=.050)
fn=lambda V,F:np.cross(V[F[:,2]]-V[F[:,0]],V[F[:,3]]-V[F[:,1]])
KB={q:i for i,q in enumerate(M.B)}
# un punto de la yema del dedo f: t, a lo largo de la falange de la punta (0, la articulación; 1, la punta); fi, grados alrededor de ella desde el centro de la yema
FT=np.vstack([M.F[:,[0,1,2]],M.F[:,[0,2,3]]])
def rayo(o,d):
    a,b,c=M.V[FT[:,0]],M.V[FT[:,1]],M.V[FT[:,2]];e1,e2=b-a,c-a;p=np.cross(d,e2);det=(e1*p).sum(1);ok=np.abs(det)>1e-14;iv=np.where(ok,1/np.where(ok,det,1),0);t=o-a;u=(t*p).sum(1)*iv;q=np.cross(t,e1);v=(q@d)*iv;s=(e2*q).sum(1)*iv
    k=np.where(ok&(u>=-1e-6)&(v>=-1e-6)&(u+v<=1+1e-6)&(s>1e-5))[0];k=k[np.argmin(s[k])];return FT[k],np.array([1-u[k]-v[k],u[k],v[k]]),s[k]
def yema(f,t,fi=0):
    d,n,a=M.ax[f][2];q=M.H[f];o=q[2]+(q[3]-q[2])*t;r=rot(d,fi)@(-n);i,w,s=rayo(o,r);nr=np.cross(M.V[i[1]]-M.V[i[0]],M.V[i[2]]-M.V[i[0]]);nr=N(nr);nr=nr if nr@r>0 else -nr;return dict(p=(M.V[i]*w[:,None]).sum(0),w=(M.W[i]*w[:,None]).sum(0),n=nr,d=d,f=f)
def piel(G,p,w):
    X=np.einsum('vb,bij->vij',w,G);return np.einsum('vij,vj->vi',X[:,:3,:3],p)+X[:,:3,3]
def ap(G,b,v):return G[KB[b]][:3,:3]@v
LON={f:np.linalg.norm(M.H[f][3]-M.H[f][2])*1000 for f in range(1,6)}
# radios de las falanges (m), para que los dedos no se crucen entre sí
RF={1:(.0125,.0105,.0095),2:(.0095,.0082,.0072),3:(.0095,.0084,.0074),4:(.0090,.0078,.0070),5:(.0080,.0068,.0062)}
def segs(G,f,i):
    A=G[KB[f'f{f}-{i}']];q=M.H[f];b=q[i] if i<3 else q[3]-(q[3]-q[2])*.22;return A[:3,:3]@q[i-1]+A[:3,3],A[:3,:3]@b+A[:3,3]
def dseg(p1,q1,p2,q2):
    d1,d2,r=q1-p1,q2-p2,p1-p2;a,e,f=d1@d1,d2@d2,d2@r;c=d1@r;b=d1@d2;den=a*e-b*b;s=np.clip((b*f-c*e)/den,0,1) if den>1e-14 else 0.;t=(b*s+f)/e
    if t<0:t=0.;s=np.clip(-c/a,0,1)
    elif t>1:t=1.;s=np.clip((b-c)/a,0,1)
    return np.linalg.norm(p1+d1*s-p2-d2*t)
PARES=[(1,3,2,3),(1,3,2,2),(1,2,2,3),(1,2,2,2),(1,3,3,3),(1,3,3,2),(1,2,3,3),(1,2,3,2),(1,3,4,3),(1,3,4,2),(1,2,4,3),(2,3,3,3),(2,2,3,2),(2,3,3,2),(2,2,3,3),(3,3,4,3),(3,2,4,2),(3,2,4,3),(3,3,4,2),(4,3,5,3),(4,2,5,2),(4,2,5,3),(4,3,5,2)]
LIM={'f1-1':((-25,45),(-20,52),(-55,20)),'f1-2':((-5,55),),'f1-3':((-4,65),)}
for f in(2,3,4,5):LIM[f'f{f}-1']=((-15,85),(-14,14));LIM[f'f{f}-2']=((3,105),);LIM[f'f{f}-3']=((-4,65),)
def arma(NM,z):
    p={};
    for (b,i),v in zip(NM,z):p.setdefault(b,[0,0,0])[i]=v
    return p
class Pieza:
    """cilindro de radio R y medio largo h, con el eje e; o esfera si h es None"""
    def __init__(s,R,h=None):s.R,s.h=R,h
    def d(s,x,c,e):
        q=x-c
        if s.h is None:return np.linalg.norm(q,axis=1)-s.R
        a=q@e;r=np.linalg.norm(q-a[:,None]*e,axis=1)-s.R;b=np.abs(a)-s.h;return np.where((r>0)&(b>0),np.hypot(np.maximum(r,0),np.maximum(b,0)),np.maximum(r,b))
def solve(pz,nat,con,opc):
    """nat: {(hueso, eje): (ángulo natural, tolerancia)}; con: {dedo: dict(t, fi, a, w)}: a, la altura a la que toca, a lo largo del eje; opc: lo que se pide de más"""
    NM=[k for k,v in nat.items() if v[1]>0];x0=np.array([nat[k][0] for k in NM],float);sg=np.array([nat[k][1] for k in NM],float);fijo={k:v[0] for k,v in nat.items() if v[1]<=0};n=len(NM)
    lo=np.array([LIM[k[0]][k[1]][0] if k[0]!='w' else -40 for k in NM]);hi=np.array([LIM[k[0]][k[1]][1] if k[0]!='w' else 40 for k in NM])
    Y={f:yema(f,c['t'],c.get('fi',0)) for f,c in con.items()};R=pz.R;eq=opc.get('delta',.0009)
    ix=np.arange(0,len(M.V),opc.get('salto',4));PV,PW=M.V[ix],M.W[ix];tip=M.W[ix][:,[KB[f'f{f}-3'] for f in con]].max(1)>.5
    def pose(z):
        p=arma(NM,z[:n])
        for (b,i),v in fijo.items():p.setdefault(b,[0,0,0])[i]=v
        for a,b in opc.get('ata',{}).items():                     # dedos que siguen a otros
            p.setdefault(a[0],[0,0,0])[a[1]]=b(p)
        return p
    def mide(z):
        p=pose(z);G=M.fk(p);c=z[n:n+3];e=N(z[n+3:n+6]) if pz.h is not None or opc.get('eje') else None;r={}
        for f,y in Y.items():
            x=piel(G,y['p'][None],y['w'][None])[0];m=ap(G,f'f{f}-3',y['n']);d=ap(G,f'f{f}-3',y['d']);q=x-c;a=q@e if pz.h is not None else 0.;v=q-(a*e if pz.h is not None else 0);l=np.linalg.norm(v);r[f]=dict(x=x,m=m,d=d,a=a,l=l,v=v/l)
        return p,G,c,e,r
    Ee=lambda G:G[16][:3,:3]@M.e
    SC=np.r_[np.full(n,10.),np.full(3,.01),np.full(3,.35)]          # para que todas las variables pesen parecido
    def f(u):
        z=u*SC;p,G,c,e,r=mide(z);E=0.
        for k,q in r.items():
            w=con[k].get('w',1.);E+=w*(9e6*(q['l']-(R-eq+con[k].get('mas',0)))**2/9+con[k].get('wn',opc.get('wn',4.))*(1+q['m']@q['v']))
            if pz.h is not None:E+=w*con[k].get('wa',2.5e5)*(q['a']-con[k].get('a',0))**2
            if 'per' in con[k]:E+=con[k]['per']*(q['d']@e)**2
        for a,b,co,w in opc.get('op',[]):E+=w*(r[a]['v']@r[b]['v']-co)**2
        if e is not None:
            E+=30*(np.linalg.norm(z[n+3:n+6])-1)**2
            if 'eE' in opc:E+=opc.get('weE',25)*(e@Ee(G)-opc['eE'])**2
        if 'c' in opc:E+=2e6*np.sum((c-opc['c'])**2)
        if 'e' in opc and e is not None:E+=300*np.sum((e-opc['e'])**2)
        for g in opc.get('mas',[]):E+=g(G,c,e,r,Ee(G))
        S=piel(G,PV,PW);d=pz.d(S,c,e);E+=3e5*np.sum(np.clip(np.where(tip,-.0016,opc.get('hueco',.0015))-d,0,None)**2)
        if 'zona' in opc:E+=opc['zona'](S,c,e)
        for a,i,b,j in PARES:
            g=dseg(*segs(G,a,i),*segs(G,b,j))-RF[a][i-1]-RF[b][j-1]+(.0012 if a>1 else .0005)
            if g<0:E+=4e5*g*g
        E+=np.sum(((z[:n]-x0)/sg)**2)*opc.get('wnat',.5)+.15*np.sum(np.clip(lo-z[:n],0,None)**2+np.clip(z[:n]-hi,0,None)**2);return E
    G=M.fk(pose(x0));P=[piel(G,Y[f_]['p'][None],Y[f_]['w'][None])[0] for f_ in Y];c0=opc.get('c',np.mean([P[0],np.mean(P[1:],axis=0)],axis=0));e0=opc.get('e',opc.get('e0'));
    if e0 is None:e0=N(M.H[5][0]-M.H[2][0])
    best=None
    for s in range(opc.get('semillas',3)):
        rs=np.random.RandomState(s);z0=np.r_[x0+(rs.randn(n)*9 if s else 0),c0,e0+(rs.randn(3)*.25 if s and 'e' not in opc else 0)]
        q=minimize(f,z0/SC,method='L-BFGS-B',options=dict(maxiter=opc.get('it',400),maxfun=200000,eps=opc.get('eps',1e-6),ftol=1e-7));q.x=q.x*SC
        if opc.get('di'):print('   semilla',s,round(q.fun,2),q.nit,q.nfev)
        if best is None or q.fun<best.fun:best=q
    p,G,c,e,r=mide(best.x);return dict(p=p,G=G,c=c,e=e,r=r,E=best.fun,Ee=Ee(G),z=best.x)
def informe(o,pz):
    print('coste %.2f'%o['E'],'eje·antebrazo %.2f'%(o['e']@o['Ee'] if o['e'] is not None else 0))
    for f,q in o['r'].items():
        nu=ap(o['G'],f'f{f}-3',M.unas[f]['n']);print('  dedo',f,'a %.1f mm del eje, altura %.1f; yema·hacia la pieza %.2f; uña·hacia fuera %.2f'%(q['l']*1000,q['a']*1000,-q['m']@q['v'],nu@q['v']))
    v=[q['v'] for q in o['r'].values()];print('  ángulos entre contactos',[round(float(np.degrees(np.arccos(np.clip(v[0]@x,-1,1))))) for x in v[1:]])
    print('  ángulos',{k:[round(float(x)) for x in v] for k,v in o['p'].items()})
    V=M.pon(o['p'],G=o['G']);d=pz.d(V,o['c'],o['e']);print('  lo que más entra %.2f mm'%(d.min()*1000),'puntos dentro',(d<0).sum());return V
