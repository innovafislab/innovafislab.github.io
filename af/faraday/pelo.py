# pelo.py: el pelo, mechón a mechón, desde peinado (raya en medio) hasta de punta. Uso: python pelo.py salida.npz t [n]
import numpy as np,sys
from scipy.spatial import cKDTree
sal,t=sys.argv[1],float(sys.argv[2]);NP=int(sys.argv[3]) if len(sys.argv)>3 else 26000
rg=np.random.default_rng(7);D=np.load('/home/claude/w/far/cuerpo.npz');V=D['cv'][:13380];F=D['cf'];FU=D['cfu'];UV=D['cuv']
Z=np.load('/home/claude/w/far/mh/makehuman/data/targets.npz');ore=np.zeros(len(V),bool)
for q in 'lr':ore[Z['targets/ears/%s-ear-scale-incr.index'%q]]=1
u=lambda v:v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9);ss=lambda a,b,x:(lambda s:s*s*(3-2*s))(np.clip((x-a)/(b-a),0,1))
P4=V[F];fn=np.cross(P4[:,2]-P4[:,0],P4[:,3]-P4[:,1]);vn=np.zeros_like(V)
for k in range(4):np.add.at(vn,F[:,k],fn)
vn=u(vn);cab=(V[F][:,:,1].min(1)>1.36)&(np.abs(V[F][:,:,0]).max(1)<.14)
def saca(n,m,sem):
    r=np.random.default_rng(sem);fi=np.where(m)[0];ar=np.linalg.norm(fn[fi],axis=1);f=r.choice(fi,n,p=ar/ar.sum());a,b=r.random((2,n));w=np.stack([(1-a)*(1-b),a*(1-b),a*b,(1-a)*b],1)
    return (V[F[f]]*w[:,:,None]).sum(1),u((vn[F[f]]*w[:,:,None]).sum(1)),(UV[FU[f]]*w[:,:,None]).sum(1)
# la cabeza, sin orejas, para que el pelo no entre en ella
Q,QN,_=saca(400000,cab&~ore[F].any(1),1);KD=cKDTree(Q)
def sobre(p):d,i=KD.query(p,k=3);q=Q[i].mean(1);n=u(QN[i].mean(1));return ((p-q)*n).sum(1),n
MA=np.maximum(np.load('/home/claude/w/far/mas_old.npy'),np.load('/home/claude/w/far/mas_mid.npy'));hh,ww=MA.shape
R,RN,RU=saca(600000,cab&~ore[F].any(1),2);mv=MA[np.clip(((1-RU[:,1])*hh).astype(int),0,hh-1),np.clip((RU[:,0]*ww).astype(int),0,ww-1)]
c=np.array([0,1.605,V[(V[:,1]>1.55)][:,2].mean()]);print('centro',c)
pr=np.clip(mv*1.15-.12,0,1);ok=rg.random(len(R))<pr;I=np.where(ok)[0][:NP] if ok.sum()>NP else np.where(ok)[0];R,RN=R[I],RN[I];n=len(R);print('pelos',n)
U=u(R-c);x,y,z=U.T;S=np.where(R[:,0]>=0,1.,-1.);cx,cy,cz=R.T-c[:,None]
# largo: arriba 11 cm, a los lados 8, en la nuca 4, en las patillas 2
arr=ss(-.15,.55,y);pat=ss(.25,.55,z)*ss(.25,-.10,y);nuc=ss(-.1,-.55,y)*(1-pat)
L=(.075+.040*arr)*(1-.72*pat)*(1-.50*nuc)*(.80+.30*rg.random(n));K=26;ds=L/K
G=rg.choice(n,900,replace=False);KG=cKDTree(np.c_[R[G],S[G]*.05]);gi=KG.query(np.c_[R,S*.05])[1];g=G[gi];m1,m2,m3,m4=rg.random((4,len(G)))[:,gi]
capa=.30*rg.random(n)+.70*m1;f1,f2,f3=rg.random((3,n));f1=.45*f1+.55*m2;L*=(.80+.34*m3)*(.88+.24*rg.random(n));bl=lambda a,b,k:np.sin(R[:,0]*a+R[:,2]*b+k) # ruido suave, igual para pelos vecinos
def peina():
    p=R+RN*.0004;C=[p.copy()];d0=RN*1.
    for k in range(K):
        s=(k+.5)/K;h,nn=sobre(p);q=u(p-c);top=ss(.10,.80,q[:,1]);tras=ss(.05,-.55,q[:,2]);side=np.clip(np.abs(p[:,0])/.075,0,1)
        g=np.stack([S*(1.15*top*(1-.55*tras)+.10),-(.25+1.15*(1-top))-.35*tras,-(.42*(1-tras)*(1-.55*pat)+.10)],1)
        g[:,2]+=pat*.55;g=u(g-(g*nn).sum(1,keepdims=True)*nn);b=np.cross(nn,g)
        fase=2*np.pi*(s*L/.036)+bl(95,60,1.)*2.2+bl(40,-70,2.)*1.6+m4*2.4;am=.50*ss(.12,.5,s)*(1-.6*pat)
        g=u(g+b*(am*np.sin(fase))[:,None]+b*((f1-.5)*.52)[:,None])
        ht=(.0018+.0060*capa+(.0045+.0085*capa)*ss(.05,.45,s)+.0120*side*(1-top)*ss(.2,.6,s)*(1-.5*tras))*(1-.80*pat)*(1-.45*nuc)+.0016*np.sin(fase+1.1)*ss(.2,.5,s)
        w=np.clip((ht-h)/.012,-.9,1.3)[:,None];d=u(g+nn*w);d=u(d0*(.62 if k else .3)+d*(.38 if k else .7));d0=d;p=p+d*ds[:,None];C.append(p.copy())
    return np.array(C)
gm=np.random.default_rng(11);md=gm.normal(0,.12,(len(G),3))[gi]
def punta():
    d=u(RN*.95+U*.45+np.array([0,.30,0])+rg.normal(0,.10,(n,3))+md);cu=rg.normal(0,.045,(n,3))+md*.18;cu[:,1]-=.016*L/.1;D_=[]
    for k in range(K):d=u(d+cu*(k/K));D_.append(d)
    return np.array(D_)
A=peina();DA=u(np.diff(A,axis=0));DB=punta();q=np.clip(.55*(1-capa)+.45*f2,0,1);sg=.65;tau=ss(0,1,np.clip(t*(1+sg)-sg*q,0,1));
if t<=0:P=A
else:
    p=R+RN*.0004;P=[p.copy()];co=np.clip((DA*DB).sum(2),-.999,.999);om=np.arccos(co);so=np.sin(om)
    for k in range(K):
        tk=np.clip(tau*(1.25-.25*k/K),0,1);d=u((np.sin((1-tk)*om[k])/so[k])[:,None]*DA[k]+(np.sin(tk*om[k])/so[k])[:,None]*DB[k]);p=p+d*ds[:,None];h,nn=sobre(p);p=p+nn*np.maximum(.0012-h,0)[:,None];P.append(p.copy())
    P=np.array(P)
# mechones
s=np.linspace(0,1,K+1)[:,None,None];cl=(.78*(.55+.45*f3))[None,:,None]*ss(.06,.55,s)*(1-.72*tau[None,:,None])
rl=(L[g]/L)[None,:,None];P=P*(1-cl)+(P[:,g]+(R-R[g])[None]*(1-.62*s))*cl
print('fuera',P.min((0,1)),P.max((0,1)))
np.savez(sal,p=P.transpose(1,0,2).astype(np.float32),r=(.000062*(.8+.4*rg.random(n))).astype(np.float32),a=np.clip(.62*m3+.38*rg.random(n),0,1).astype(np.float32))
