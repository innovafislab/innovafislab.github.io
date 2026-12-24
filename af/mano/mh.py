# mano derecha de la malla base de MakeHuman (CC0): vértices, cuadriláteros, huesos y pesos
import json,numpy as np
j=json.load(open('/tmp/mhp/d/package/public/data/models/human_full_size.json'))
V=np.array(j['vertices']).reshape(-1,3);SI=np.array(j['skinIndices']).reshape(-1,4);SW=np.array(j['skinWeights']).reshape(-1,4)
B=j['bones'];n=len(B);G=np.zeros((n,3))
for i,b in enumerate(B): G[i]=np.array(b['pos'])+(G[b['parent']] if b['parent']>=0 else 0)
nom=[b['name'] for b in B];par=[b['parent'] for b in B];w=nom.index('wrist.R')
def des(i):
    while i>=0:
        if i==w: return True
        i=par[i]
    return False
H=[i for i in range(n) if des(i)]
F=j['faces'];k=0;Q=[];nu=len(j['uvs']);M=[];UV=[]
while k<len(F):
    t=F[k];k+=1;q=t&1;m=4 if q else 3;v=F[k:k+m];k+=m;mt=None;uv=None
    if t&2: mt=F[k];k+=1
    if t&4: k+=nu
    if t&8:
        for _ in range(nu): uv=F[k:k+m];k+=m
    if t&16: k+=1
    if t&32: k+=m
    if t&64: k+=1
    if t&128: k+=m
    Q.append(v);M.append(mt);UV.append(uv)
hs=set(H)|{par[w],par[par[w]]};
wh=np.array([sum(SW[i][a] for a in range(4) if SI[i][a] in hs) for i in range(len(V))])
mats=[x.get('DbgName') or x.get('name') for x in j['materials']]
ok=[i for i,q in enumerate(Q) if all(wh[v]>.02 for v in q)]
import collections
print('caras',len(Q),'mano',len(ok),collections.Counter(mats[M[i]] if M[i] is not None else None for i in ok).most_common(8),'tamaños',collections.Counter(len(Q[i]) for i in ok))
json.dump({'V':V.tolist(),'Q':[Q[i] for i in ok],'M':[mats[M[i]] for i in ok],'SI':SI.tolist(),'SW':SW.tolist(),'nom':nom,'par':par,'G':G.tolist(),'H':H},open('mh.json','w'))
use=sorted({v for i in ok for v in Q[i]});P=V[use];print(len(use),P.min(0),P.max(0));
for i in H: 
    if '____' not in nom[i]: print(nom[i],np.round(G[i],3))
