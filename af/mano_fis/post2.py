# post2.py : posturas sobre piezas cualesquiera. La pieza se da por la distancia a ella, en su sistema (X, Y, Z); cada yema, por la cara en que se apoya: su normal, a qué altura está y entre qué límites puede tocar
from post import *
def vrot(v):
    a=np.linalg.norm(v)
    if a<1e-9:return np.eye(3)
    return rot(v/a,np.degrees(a))
SEG={(f,i):np.where(M.W[:,KB[f'f{f}-{i}']]>.6)[0] for f in range(1,6) for i in(1,2,3)}
def resuelve(nat,con,sd,R0,opc):
    """nat, como en post.py. con: [dict(f, t, fi, n, s, lim=[(eje, a, b, peso)], w, wn, d=(dirección de la punta, peso))]; roce: [(dedo, falange, distancia, peso, función)], lo más cerca que pasa de la pieza. sd: distancia a la pieza en su sistema. R0: ejes de la pieza vistos desde la mano (columnas)"""
    NM=[k for k,v in nat.items() if v[1]>0];x0=np.array([nat[k][0] for k in NM],float);sg=np.array([nat[k][1] for k in NM],float);fijo={k:v[0] for k,v in nat.items() if v[1]<=0};n=len(NM)
    lo=np.array([LIM[k[0]][k[1]][0] if k[0]!='w' else -45 for k in NM]);hi=np.array([LIM[k[0]][k[1]][1] if k[0]!='w' else 45 for k in NM])
    Y=[yema(c['f'],c['t'],c.get('fi',0)) for c in con];eq=opc.get('delta',.0008);ix=np.arange(0,len(M.V),opc.get('salto',4));PV,PW=M.V[ix],M.W[ix];pun=[KB[f'f{f}-3'] for f in opc.get('blandas',sorted({c['f'] for c in con}))];tip=PW[:,pun].max(1)>.5 if pun else np.zeros(len(PW),bool)
    ro=[(M.V[SEG[f,i]][::2],M.W[SEG[f,i]][::2],d,w,g) for f,i,d,w,g in opc.get('roce',[])]
    def pose(z):
        p=arma(NM,z[:n])
        for (b,i),v in fijo.items():p.setdefault(b,[0,0,0])[i]=v
        return p
    Ee=lambda G:G[16][:3,:3]@M.e
    SC=np.r_[np.full(n,10.),np.full(3,.01),np.full(3,.25)]
    def mide(z):
        p=pose(z);G=M.fk(p);R=R0@vrot(z[n+3:n+6]);c=z[n:n+3];r=[]
        for q,y in zip(con,Y):r.append(dict(f=q['f'],x=(piel(G,y['p'][None],y['w'][None])[0]-c)@R,m=ap(G,f"f{q['f']}-3",y['n'])@R,d=ap(G,f"f{q['f']}-3",y['d'])@R))
        return p,G,R,c,r
    pf=opc.get('hueco',.0013)
    def f(u):
        z=u*SC;p,G,R,c,r=mide(z);E=0.
        for q,o in zip(con,r):
            w=q.get('w',1.);nn=np.asarray(q['n'],float)
            if q.get('s') is not None:E+=w*1e6*(o['x']@nn-q['s']-q.get('mas',0)+eq)**2
            E+=w*q.get('wn',8.)*(1+o['m']@nn)
            for a,x,y,k in q.get('lim',[]):
                v=o['x']@np.asarray(a,float);E+=k*(np.clip(x-v,0,None)**2+np.clip(v-y,0,None)**2)
            if 'd' in q:E+=q['d'][1]*(1-o['d']@N(q['d'][0]))
        for v,w_,d,k,g in ro:q=g((piel(G,v,w_)-c)@R);m=q.min();m=m-.0004*np.log(np.mean(np.exp(-(q-m)/.0004)))*0;E+=k*1e6*(m-d)**2
        S=(piel(G,PV,PW)-c)@R;d=sd(S);E+=opc.get('kp',3e5)*np.sum(np.clip(np.where(tip,-opc.get('cede',.0014),pf)-d,0,None)**2)
        for a,i,b,j in PARES:
            g=dseg(*segs(G,a,i),*segs(G,b,j))-RF[a][i-1]-RF[b][j-1]+(.0012 if a>1 else .0005)
            if g<0:E+=4e5*g*g
        if 'fa' in opc:E+=opc['fa'][1]*(1-Ee(G)@R@N(opc['fa'][0]))
        for g in opc.get('mas',[]):E+=g(G,R,c,r,S)
        E+=np.sum(((z[:n]-x0)/sg)**2)*opc.get('wnat',.3)+.15*np.sum(np.clip(lo-z[:n],0,None)**2+np.clip(z[:n]-hi,0,None)**2);return E
    if 'z0' in opc:Z0=[opc['z0']]
    else:
        G=M.fk(pose(x0));P=np.array([piel(G,y['p'][None],y['w'][None])[0] for y in Y]);T=np.array([np.asarray(q['ini'],float) for q in con]);c0=(P-T@R0.T).mean(0);Z0=[]
        for s in range(opc.get('semillas',3)):rs=np.random.RandomState(s);Z0.append(np.r_[x0+(rs.randn(n)*8 if s else 0),c0,(rs.randn(3)*.2 if s else np.zeros(3))])
    best=None
    for s,z0 in enumerate(Z0):
        q=minimize(f,z0/SC,method='L-BFGS-B',options=dict(maxiter=opc.get('it',500),maxfun=300000,eps=1e-6,ftol=1e-7));q.x=q.x*SC
        if opc.get('di'):print('   semilla',s,round(q.fun,2),q.nit,q.nfev,flush=True)
        if best is None or q.fun<best.fun:best=q
    p,G,R,c,r=mide(best.x);return dict(p=p,c=c,R=R,E=best.fun,z=best.x,Eep=Ee(G)@R,Ee=Ee(G),con=r,NM=NM)
def cuenta(o,sd,con=None):
    print('coste %.2f'%o['E'],'antebrazo',np.round(o['Eep'],2),'giro de la muñeca',[round(float(x)) for x in o['p'].get('w',[0,0,0])])
    for q in o['con']:print('  dedo',q['f'],'toca en',np.round(q['x']*1000,1),'yema',np.round(q['m'],2),'punta',np.round(q['d'],2))
    print('  ángulos',{k:[round(float(x)) for x in v] for k,v in o['p'].items() if k!='w'})
    V=M.pon(o['p']);W=(V-o['c'])@o['R'];d=sd(W);print('  lo que más entra %.2f mm'%(d.min()*1000),'puntos dentro',(d<0).sum());return W
# distancias
def poligono(P):
    P=np.asarray(P,float);A=P;B=np.roll(P,-1,0);E=B-A;L=(E**2).sum(1)
    def d(q):
        t=np.clip(((q[:,None]-A)*E).sum(2)/L,0,1);r=q[:,None]-A-t[...,None]*E;m=np.sqrt((r**2).sum(2)).min(1)
        c=((A[:,1]<=q[:,None,1])!=(B[:,1]<=q[:,None,1]))&(q[:,None,0]<A[:,0]+(q[:,None,1]-A[:,1])*E[:,0]/np.where(E[:,1]==0,1e-12,E[:,1]));return np.where(c.sum(1)%2==1,-m,m)
    return d
def capsula(a,b,R):
    a,b=np.asarray(a,float),np.asarray(b,float);e=b-a;l=e@e
    return lambda q:np.linalg.norm(q-a-np.clip((q-a)@e/l,0,1)[:,None]*e,axis=1)-R
def disco(R,y0,y1):
    # cilindro con el eje Y
    def d(q):
        r=np.hypot(q[:,0],q[:,2])-R;y=np.abs(q[:,1]-(y0+y1)/2)-(y1-y0)/2;return np.where((r>0)&(y>0),np.hypot(np.maximum(r,0),np.maximum(y,0)),np.maximum(r,y))
    return d
une=lambda *D:(lambda q:np.min([d(q) for d in D],axis=0))
