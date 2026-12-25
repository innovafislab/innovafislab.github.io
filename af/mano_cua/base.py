# base.py: la mano de MANO_D en Python: huesos, pesos, puesta en postura y subdivisión de Catmull-Clark como matrices dispersas
import json,base64,numpy as np,scipy.sparse as sp
D=json.load(open('/home/claude/w/mano/mano_D.json'))
dec=lambda s,t:np.frombuffer(base64.b64decode(s),t)
P0=dec(D['p'],np.int16).reshape(-1,3)*1e-5
WI=dec(D['wi'],np.uint8).reshape(-1,4).astype(int);WW=dec(D['ww'],np.uint8).reshape(-1,4)/255.
QC=dec(D['q'],np.uint16).reshape(-1,4).astype(int);CV=dec(D['cv'],np.uint16).astype(int)
CU=dec(D['cu'],np.uint16).reshape(-1,2)/65535.;FQ=dec(D['f'],np.int8).reshape(-1,4)/np.array([40,50,40,127.])
BO=D['b'];nB=len(BO);nV=len(P0);EJ=np.array(D['e']);NOM=[b['n'] for b in BO]
F=CV[QC] # caras (vértices)
def rot(u,t):
    t=np.radians(t);c,s=np.cos(t),np.sin(t);C=1-c;x,y,z=u
    return np.array([[c+x*x*C,x*y*C-z*s,x*z*C+y*s],[y*x*C+z*s,c+y*y*C,y*z*C-x*s],[z*x*C-y*s,z*y*C+x*s,c+z*z*C]])
def huesos(p):
    G=[]
    for b in BO:
        w=p.get(b['n']);h=np.array(b['h']);R=np.eye(3)
        if w is not None:R=rot(b['s'],w[1])@rot(b['a'],w[0])@rot(b['d'],w[2])
        t=h-R@h
        if b['p']<0:G.append((R,t))
        else:A,a=G[b['p']];G.append((A@R,A@t+a))
    G.append((np.eye(3),np.zeros(3)));return G
# aristas y vecinos
E={};EF={}
for f,q in enumerate(F):
    for j in range(4):
        a,b=q[j],q[(j+1)%4];k=(min(a,b),max(a,b));E.setdefault(k,len(E));EF.setdefault(k,[]).append(f)
EL=np.array(list(E));ne=np.bincount(EL.ravel(),minlength=nV);bo=np.zeros(nV,bool)
for k,v in EF.items():
    if len(v)==1:bo[list(k)]=True
ADJ=sp.coo_matrix((np.ones(2*len(EL)),(np.r_[EL[:,0],EL[:,1]],np.r_[EL[:,1],EL[:,0]])),(nV,nV)).tocsr()
ms=np.zeros(nV)
for i in range(nV):
    w=0
    for k in range(4):
        n=NOM[WI[i,k]] if WI[i,k]<nB else '';c=0 if n.endswith('-3') else .25 if n.endswith('-2') else .62 if n in('f1-1','m1') else .45;w+=WW[i,k]*c
    ms[i]=0 if bo[i] else w
def alisa(A,n=7):
    A=A.copy()
    for _ in range(n):A+=ms[:,None]*(ADJ@A/ne[:,None]-A)
    return A
WM=np.zeros((nV,nB+1));np.add.at(WM,(np.repeat(np.arange(nV),4),WI.ravel()),WW.ravel());WM/=WM.sum(1)[:,None]
def pon(p,base=None,fino=True):
    B=P0 if base is None else base;G=huesos(p);R=np.array([g[0] for g in G]);t=np.array([g[1] for g in G])
    M=np.einsum('vb,bij->vij',WM,R);T=WM@t;V=np.einsum('vij,vj->vi',M,B)+T
    if not fino:return V
    DT=B-alisa(B);return alisa(V)+np.einsum('vij,vj->vi',M,DT)
# subdivisión: devuelve la matriz que lleva los puntos de la malla a los de la malla fina, las caras nuevas y, por rincón, la de lo que va por rincones (uv)
def cc(F,nv):
    nf=len(F);e={};ef=[];FE=np.zeros((nf,4),int)
    for f,q in enumerate(F):
        for j in range(4):
            a,b=int(q[j]),int(q[(j+1)%4]);k=(a,b) if a<b else (b,a)
            if k not in e:e[k]=len(e);ef.append([])
            i=e[k];ef[i].append(f);FE[f,j]=i
    n_e=len(e);EK=np.array(list(e));r=[];c=[];v=[]
    def ad(i,j,x):r.append(i);c.append(j);v.append(x)
    bor=np.array([len(x)==1 for x in ef]);bv=np.zeros(nv,bool);bv[EK[bor].ravel()]=True
    vf=np.bincount(F.ravel(),minlength=nv);ve=np.bincount(EK.ravel(),minlength=nv)
    for f in range(nf):
        for j in range(4):ad(nv+f,F[f,j],.25)
    for i in range(n_e):
        a,b=EK[i]
        if bor[i]:ad(nv+nf+i,a,.5);ad(nv+nf+i,b,.5)
        else:
            ad(nv+nf+i,a,.25);ad(nv+nf+i,b,.25)
            for f in ef[i]:
                for j in range(4):ad(nv+nf+i,F[f,j],1/16)
    S=[]
    # puntos viejos
    for i in range(nv):
        if not bv[i]:ad(i,i,(vf[i]-3)/vf[i])
        else:ad(i,i,.75)
    for f in range(nf):
        for j in range(4):
            i=F[f,j]
            if not bv[i]:
                n=vf[i]
                for l in range(4):ad(i,F[f,l],.25/(n*n))
    for q in range(n_e):
        a,b=EK[q]
        for i in(a,b):
            if not bv[i]:n=ve[i];ad(i,a,1/(n*n));ad(i,b,1/(n*n))
            elif bor[q]:ad(i,b if i==a else a,.125)
    M=sp.coo_matrix((v,(r,c)),(nv+nf+n_e,nv)).tocsr()
    NF=[]
    for f in range(nf):
        for j in range(4):NF.append([F[f,j],nv+nf+FE[f,j],nv+f,nv+nf+FE[f,(j+3)%4]])
    return M,np.array(NF),EK,FE
def normales(V,F):
    n=np.cross(V[F[:,2]]-V[F[:,0]],V[F[:,3]]-V[F[:,1]]);N=np.zeros_like(V)
    for j in range(4):np.add.at(N,F[:,j],n)
    return N/np.maximum(np.linalg.norm(N,axis=1),1e-15)[:,None]
