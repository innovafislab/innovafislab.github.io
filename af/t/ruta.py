# ruta.py datos.json caso.json [dibujo.png] : lleva cada cable por la mesa, sin meterse en ningún aparato, corto y sin ir encima de otro. caso: {x:[a,b], z:[a,b], orden:[n…], infl:m, via:{n:[[x,z]…]} (por donde tiene que pasar), k:{n:coste de acercarse}, libre:{n:[aparatos que no cuentan]}}
import json,sys,heapq,math
import numpy as np
from scipy.spatial import ConvexHull
from scipy.ndimage import distance_transform_edt as edt
D=json.load(open(sys.argv[1]));C=json.load(open(sys.argv[2]));h=.003;x0,x1=C.get('x',[-.24,.24]);z0,z1=C.get('z',[-.45,.5]);nx,nz=int((x1-x0)/h)+1,int((z1-z0)/h)+1
X,Z=np.meshgrid(x0+h*np.arange(nx),z0+h*np.arange(nz),indexing='ij');inf=C.get('infl',.0055)
def casco(P):P=np.array(P);return P[ConvexHull(P).vertices]
def dentro(Q):
    m=np.ones_like(X,bool);n=len(Q)
    for i in range(n):a,b=Q[i],Q[(i+1)%n];m&=((b[0]-a[0])*(Z-a[1])-(b[1]-a[1])*(X-a[0]))>=0
    return m
HU={k:casco(p) for k,p in D['obs'].items() if len(p)>3};MA={k:dentro(q) for k,q in HU.items()}
for i,q in enumerate(C.get('extra',[])):MA['x%d'%i]=(X>q[0])&(X<q[2])&(Z>q[1])&(Z<q[3])
occ=np.zeros_like(X);RES={}
def cel(p):return (int(round((p[0]-x0)/h)),int(round((p[1]-z0)/h)))
def camino(s,t,co,pro):
    S,T=cel(s),cel(t);S=(min(max(S[0],0),nx-1),min(max(S[1],0),nz-1));T=(min(max(T[0],0),nx-1),min(max(T[1],0),nz-1));g={S:0};pa={};Q=[(0,S)];V=[(1,0),(-1,0),(0,1),(0,-1),(1,1),(1,-1),(-1,1),(-1,-1),(2,1),(2,-1),(-2,1),(-2,-1),(1,2),(1,-2),(-1,2),(-1,-2)];ce=set()
    while Q:
        f,u=heapq.heappop(Q)
        if u in ce:continue
        ce.add(u)
        if u==T:break
        for dx,dz in V:
            v=(u[0]+dx,u[1]+dz)
            if not(0<=v[0]<nx and 0<=v[1]<nz) or v in ce:continue
            if pro[v] and (abs(v[0]-S[0])+abs(v[1]-S[1]))*h>.030 and (abs(v[0]-T[0])+abs(v[1]-T[1]))*h>.030:continue
            l=math.hypot(dx,dz);c=g[u]+l*(.5*co[u]+.5*co[v])*(9 if pro[v] else 1)
            if c<g.get(v,1e18):g[v]=c;pa[v]=u;heapq.heappush(Q,(c+math.hypot(v[0]-T[0],v[1]-T[1]),v))
    if T not in pa and T!=S:return None
    P=[T]
    while P[-1]!=S:P.append(pa[P[-1]])
    return [(x0+a*h,z0+b*h) for a,b in P[::-1]]
def rdp(P,e):
    if len(P)<3:return P
    a,b=np.array(P[0]),np.array(P[-1]);d=b-a;l=np.linalg.norm(d);q=np.array(P);r=np.abs((q[:,0]-a[0])*d[1]-(q[:,1]-a[1])*d[0])/l if l>1e-9 else np.linalg.norm(q-a,axis=1);i=int(r.argmax())
    return rdp(P[:i+1],e)[:-1]+rdp(P[i:],e) if r[i]>e else [P[0],P[-1]]
for n in C['orden']:
    c=D['cab'][n];lib=C.get('libre',{}).get(n,[]);m=np.zeros_like(X,bool)
    for k,q in MA.items():
        if k not in lib:m|=q
    d=edt(~m)*h;pro=d<inf;co=1+C.get('k',{}).get(n,2.2)*np.exp(-np.maximum(d-inf,0)/.007)+occ
    def sal(e):
        q=C.get('sal',{}).get(n,.040);v=np.array([e[3],e[5]]);l=np.linalg.norm(v);return (e[0]+v[0]/max(l,.3)*q,e[2]+v[1]/max(l,.3)*q)
    pts=[sal(c['a'])]+[tuple(p) for p in C.get('via',{}).get(n,[])]+[sal(c['z'])];P=[]
    for a,b in zip(pts,pts[1:]):
        r=camino(a,b,co,pro)
        if r is None:print('SIN CAMINO',n,a,b);r=[a,b]
        P+=r if not P else r[1:]
    s=rdp(P,C.get('eps',.0055));V=[s[0]] # puntos de paso: ni muy juntos ni muy lejos
    for p in s[1:]:
        l=math.dist(p,V[-1])
        if l>.10:
            k=int(l//.08);V+=[(V[-1][0]+(p[0]-V[-1][0])*i/(k+1),V[-1][1]+(p[1]-V[-1][1])*i/(k+1)) for i in range(1,k+1)] if False else []
        if l>.018 or p is s[-1]:V.append(p)
    RES[n]=[[round(a,3),round(b,3)] for a,b in V];e=np.ones_like(X,bool)
    for a,b in P:
        i,j=cel((a,b));e[min(max(i,0),nx-1),min(max(j,0),nz-1)]=0
    dc=edt(e)*h;occ+=C.get('sep',3.0)*np.exp(-(dc/.0055)**2)
print(json.dumps(RES).replace(' ',''))
if len(sys.argv)>3:
    from PIL import Image,ImageDraw
    s=1700;im=Image.new('RGB',(int((x1-x0)*s),int((z1-z0)*s)),'#9ab');d=ImageDraw.Draw(im);f=lambda p:((p[0]-x0)*s,(p[1]-z0)*s)
    for k,q in HU.items():d.polygon([f(p) for p in q],fill='#dde',outline='#334');d.text(f(q.mean(0)),k,fill='#000')
    CO=dict(K='#111',R='#c22',B='#25c',Y='#c90',F='#555',A='#555')
    for n,v in RES.items():
        c=D['cab'][n];L=[(c['a'][0],c['a'][2])]+v+[(c['z'][0],c['z'][2])];d.line([f(p) for p in L],fill=CO.get(n[0],'#808'),width=4);d.text(f(v[len(v)//2]),n,fill='#fff')
    im.save(sys.argv[3])
