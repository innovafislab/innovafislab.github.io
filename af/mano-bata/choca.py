# choca.py S|T parte: fotograma a fotograma, cuánto se mete la mano (o la manga) en los aparatos (mm)
import sys,json
K,Qp=sys.argv[1],int(sys.argv[2]);sys.argv=['x',K];exec(open('elige2.py').read().split("def busca(")[0])
d=json.load(open('/tmp/res/reg_%s%d.json'%(K,Qp)));p=1-Qp
P_=[];C_=[];NOM=[]
for l in N[p]['L']:
    if l['n']=='otro' or l['id'] in('cbl','cbr'):continue
    q=np.array(l['p']).reshape(-1,3);P_.append(q);C_+= [l['n']]*len(q)
P_=np.concatenate(P_)*1000;C_=np.array(C_);k=np.round(P_/3.).astype(int);_,ix=np.unique(k,axis=0,return_index=True);P_,C_=P_[ix],C_[ix]
JKS={k:marco(k) for k in('dp','dn','a1','a2','mA','10A','MRo','MLb')};cl_=np.zeros(len(P_),bool)
for k,M in JKS.items():q=P_-M[:3,3]*1000;zz=q@M[:3,2];r=np.linalg.norm(np.cross(q,M[:3,2]),axis=1);cl_|=(r<10)&(zz>1.5)&(zz<62)
if p==0:q=P_-(marco('REG')[:3,3]*1000-np.array([7,0,0]));cl_|=(np.abs(q[:,0])<21)&(np.abs(q[:,2])<14)&(q[:,1]>.5)
P_,C_=P_[~cl_],C_[~cl_]
nN=len(j['P']);VR,NR,WR=PA[:nN],NA[:nN],WA[:nN];KM=cKDTree(MS);ult=None
sk=np.arange(nN)[(VR[:,1]>-20)]
for h in d['L']:
    if h['al']<.5:continue
    M=np.array(h['R']+[1]).reshape(4,4).T if len(h['R'])==15 else None;R=M[:3,:3];o=M[:3,3]*1000;T=fk(arma(np.array(h['x'])),h['mu']);V_=piel(T,VR[sk],WR[sk]);Nn=np.einsum('vb,bij,vj->vi',WR[sk],T[:,:3,:3],NR[sk],optimize=True);Nn/=np.linalg.norm(Nn,axis=1,keepdims=True);tr=cKDTree(V_);Rm=RX(-h['mu'][0],h['mu'][1])
    g=np.linalg.norm(P_-o,axis=1)<330;Q,C=P_[g],C_[g];qh=(Q-o)@R;a=dentro(tr,V_,Nn,qh);b=dentro(KM,MS,MN,qh@Rm);y=(V_@R.T+o)[:,1].min();r=[]
    for nm_,e in(('mano',a),('manga',b)):
        for c in np.unique(C):
            m=e[C==c].max(initial=0)
            if m>(2.5 if nm_=='mano' else 4.):i=np.where(C==c)[0][e[C==c].argmax()];r.append('%s-%s %.0f @%s'%(nm_,c,m,Q[i].round().astype(int).tolist()))
    if y<-1.5:r.append('mesa %.0f'%y)
    if r:
        k=(h['n'],tuple(x.split(' ')[0] for x in r))
        if k!=ult:print('t %.2f n %d'%(h['t'],h['n']),' | '.join(r))
        ult=k
    else:ult=None
