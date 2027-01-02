# cruz_h.py datos.json: qué atraviesan las manos, las mangas, la funda y los tubos durante el cambio (todo contra lo que está quieto, y entre sí)
import json,base64,sys,numpy as np
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
from scipy.spatial.transform import Rotation as Ro
R=json.load(open(sys.argv[1]));f=lambda s:np.frombuffer(base64.b64decode(s),np.float32)
idx=f(R['idx']).astype(int).reshape(-1,3);ids=f(R['ids']).astype(int).reshape(-1,3)
def esc(T):s=rs.EmbreeScene();TriangleMesh(s,np.ascontiguousarray(T.reshape(-1,3,3).astype(np.float32)));return s
def noms(r):
    n=np.empty(len(f(r[0]))//9,object)
    for a,k,nm in r[1]:n[int(a):int(a+k)]=nm
    return n
est=f(R['est'][0]);SE=esc(est);NE=noms(R['est']);fun=f(R['fun'][0]).reshape(-1,3);NF=noms(R['fun']) if R['fun'] else None;tub=f(R['tubo'][0]).reshape(-1,3);NT=noms(R['tubo'])
ar=lambda i:np.unique(np.sort(np.r_[i[:,[0,1]],i[:,[1,2]],i[:,[2,0]]],1),axis=0)
em,es=ar(idx),ar(ids)
def corta(s,V,e,no):
    a=V[e[:,0]];d=V[e[:,1]]-a;l=np.linalg.norm(d,axis=1);k=l>1e-7;a,d,l=a[k],d[k]/l[k][:,None],l[k];r=s.run(a.astype(np.float32),d.astype(np.float32),output=1);h=(r['primID']>=0)&(r['tfar']<l);p=a[h]+d[h]*r['tfar'][h][:,None];return p,no[r['primID'][h]]
def ed(n):return np.r_[np.stack([np.arange(0,n,3),np.arange(1,n,3)],1),np.stack([np.arange(1,n,3),np.arange(2,n,3)],1)]
ef,et=ed(len(fun)),ed(len(tub));ult={}
for r in R['L']:
    o=[];pz={}
    def mete(nm,V,e,s,no,pref=''):
        p,q=corta(s,V,e,no)
        for k in sorted(set(q)):x=q==k;o.append(f"{nm}×{pref}{k} {x.sum()} en {np.round(p[x].mean(0),3).tolist()}")
    (pL,qL),(pA,qA),(pB,qB)=r['L'];Fw=Ro.from_quat(qL).apply(fun)+pL;A=Ro.from_quat(qA).apply(tub)+pA;B=Ro.from_quat(qB).apply(tub)+pB
    mete('funda',Fw,ef,SE,NE);mete('tuboA',A,et,SE,NE);mete('tuboB',B,et,SE,NE)
    sF,sA,sB=esc(Fw),esc(A),esc(B);sA_={}
    mete('tuboA',A,et,sB,NT,'tuboB ')
    M=[]
    for h,n in((0,'der'),(1,'izq')):
        if not r['pi'][h]:M.append(None);continue
        Vm,Vs=f(r['pi'][h][0]).reshape(-1,3),f(r['pi'][h][1]).reshape(-1,3);M.append((Vm,Vs))
        for nm,V,e in(('mano '+n,Vm,em),('manga '+n,Vs,es)):
            mete(nm,V,e,SE,NE);mete(nm,V,e,sF,NF,'funda ');mete(nm,V,e,sA,NT,'tuboA ');mete(nm,V,e,sB,NT,'tuboB ')
    if M[0] and M[1]:
        I=np.concatenate([M[1][0][idx].reshape(-1,3),M[1][1][ids].reshape(-1,3)]);nn=np.array(['mano izq']*len(idx)+['manga izq']*len(ids),object);sI=esc(I);mete('mano der',M[0][0],em,sI,nn);mete('manga der',M[0][1],es,sI,nn)
    print('%.2f'%r['t'],' | '.join(o) if o else 'limpio',flush=True)
