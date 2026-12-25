# base.py: mano y antebrazo derechos de la malla base de MakeHuman (CC0). Deja base.npz: vértices (mm), caras, pesos, huesos
import json,numpy as np
D='/home/claude/w/hand/mh/makehuman/data/'
V=[];F=[];G=[];g=''
VT=[];FT=[]
for l in open(D+'3dobjs/base.obj'):
    p=l.split()
    if not p:continue
    if p[0]=='v':V.append([float(x) for x in p[1:4]])
    elif p[0]=='vt':VT.append([float(x) for x in p[1:3]])
    elif p[0]=='g':g=p[1]
    elif p[0]=='f':q=[x.split('/') for x in p[1:]];F.append([int(x[0])-1 for x in q]);FT.append([int(x[1])-1 for x in q]);G.append(g)
V=np.array(V)
def target(f,w=1.):
    for l in open(D+'targets/'+f):
        p=l.split()
        if len(p)==4 and not l.startswith('#'):V[int(p[0])]+=w*np.array([float(x) for x in p[1:]])
target('macrodetails/caucasian-male-young.target');target('macrodetails/universal-male-young-averagemuscle-averageweight.target')
sk=json.load(open(D+'rigs/default.mhskel'));W=json.load(open(D+'rigs/default_weights.mhw'))['weights'];J={k:V[v].mean(0) for k,v in sk['joints'].items()}
CH=['wrist.R']+['metacarpal%d.R'%i for i in range(1,5)]+['finger%d-%d.R'%(i,j) for i in range(1,6) for j in(1,2,3)];AR=['lowerarm02.R','lowerarm01.R']
wt={}
for b in CH+AR:
    for i,x in W.get(b,[]):wt.setdefault(i,{})[b]=x
K=[k for k,g in enumerate(G) if g=='body' and all(i in wt for i in F[k])];ids=sorted({i for k in K for i in F[k]});ix={i:n for n,i in enumerate(ids)}
P=V[ids]*100;Q=np.array([[ix[i] for i in F[k]] for k in K]);T=[[VT[t] for t in FT[k]] for k in K]
B=AR[::-1]+CH;WM=np.zeros((len(ids),len(B)))
for n,i in enumerate(ids):
    for b,x in wt[i].items():WM[n,B.index(b)]=x
WM/=WM.sum(1,keepdims=True)
H=np.array([J[sk['bones'][b]['head']] for b in B])*100;E=np.array([J[sk['bones'][b]['tail']] for b in B])*100;par=[B.index(sk['bones'][b]['parent']) if sk['bones'][b]['parent'] in B else -1 for b in B]
np.savez('/home/claude/w/hand/base.npz',P=P,Q=Q,T=np.array(T),W=WM,H=H,E=E,par=np.array(par),B=np.array(B))
print(P.shape,Q.shape,P.min(0),P.max(0));
for b,h,e,p in zip(B,H,E,par):print(b,np.round(h,1),np.round(e,1),round(float(np.linalg.norm(e-h)),1),p)
