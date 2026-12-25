# mv.py : la mano nueva. Malla, pesos, articulaciones, textura y relieve de Vitruvian (Sean Buckley y Olaf Delgado-Friedrichs, CC0). Aquí: el esqueleto con sus ejes, doblar la mano por ángulos y alisar la piel en los pliegues
import numpy as np
from scipy import sparse
D='/home/claude/w/mano/vit/'
N=lambda v:np.asarray(v,float)/np.linalg.norm(v)
def rot(u,t):
    u=N(u);t=np.radians(t);c,s=np.cos(t),np.sin(t);K=np.array([[0,-u[2],u[1]],[u[2],0,-u[0]],[-u[1],u[0],0]]);return np.eye(3)+s*K+(1-c)*K@K
def T(R,o):
    M=np.eye(4);M[:3,:3]=R;M[:3,3]=np.asarray(o)-R@np.asarray(o);return M          # giro R alrededor del punto o
class Mano:
    def __init__(s,corte=.050,hueso=True,una=0.):
        d=np.load(D+'mano_R.npz');V,F,UV,W,n=d['v'],d['f'],d['uv'],d['w'],[str(x) for x in d['n']];u=d['u']
        b=np.load(D+'base.npz');VB=b['v'].copy()
        for k,x in dict(Gender_Male=.55,Hands_Girth=.25).items():m=np.load(D+'m_%s.npz'%k);VB[m['idx']]+=x*m['delta']
        assert np.abs(VB[u]-V).max()<1e-9
        j=np.load(D+'joints_rigify.npz');JN=[q.decode() for q in bytes(j['names'].item()).split(b'\0')];c=np.concatenate([[0],np.cumsum(j['cnt'].astype(int))]).astype(int)
        def J(k):i=JN.index('joint_'+k);a,b_=c[i],c[i+1];w=j['weights'][a:b_];return (VB[j['idx'][a:b_].astype(int)]*w[:,None]).sum(0)/w.sum()
        # articulaciones: muñeca y, de cada dedo, las tres y la punta
        Q={'w':J('forearm.R_tail')};
        for f,k in((1,'thumb'),(2,'f_index'),(3,'f_middle'),(4,'f_ring'),(5,'f_pinky')):Q[f]=[J(k+'.01.R_head'),J(k+'.01.R_tail'),J(k+'.02.R_tail'),J(k+'.03.R_tail')]
        s.elbow=V[V[:,2]>V[:,2].max()-.03].mean(0)
        s.H=Q;s.V,s.F,s.UV=V.copy(),F,UV;s.ori=np.arange(len(V))
        # pesos: 0, la mano entera; 1..15, falanges (dedo a dedo); 16, el antebrazo
        s.B=['h']+[f'f{f}-{i}' for f in range(1,6) for i in(1,2,3)]+['fa'];K={q:i for i,q in enumerate(s.B)};w=np.zeros((len(V),17));nm={1:'thumb',2:'f_index',3:'f_middle',4:'f_ring',5:'f_pinky'}
        for f in range(1,6):
            for i in(1,2,3):w[:,K[f'f{f}-{i}']]+=W[:,n.index(f'DEF-{nm[f]}.0{i}.R')]
        for q in('DEF-hand.R','DEF-palm.01.R','DEF-palm.02.R','DEF-palm.03.R','DEF-palm.04.R'):w[:,0]+=W[:,n.index(q)]
        for q in('DEF-forearm.R','DEF-forearm.R.001'):w[:,16]+=W[:,n.index(q)]
        s.W=w/w.sum(1,keepdims=True)
        s.ejes();s.recorta(.09)
        if hueso:
            q=np.load('/home/claude/w/mano/nueva/hueso.npz');s.W=q['W'].copy();s.H={'w':q['w'],**{f:[x for x in q[f'f{f}']] for f in range(1,6)}};s.ejes()
        if corte<.09:s.recorta(corte)
        if una:                                                     # las uñas, más cortas (negativo) o más largas
            mo=np.load(D+'m_Hands_FingernailLength.npz');ix={int(k):i for i,k in enumerate(u)};sd={ix[int(i)]:x for i,x in zip(mo['idx'],mo['delta']) if int(i) in ix}
            for i,k in enumerate(s.ori):
                if k in sd:s.V[i]+=una*sd[k]
        e=len(s.V);E=np.unique(np.sort(np.vstack([s.F[:,[0,1]],s.F[:,[1,2]],s.F[:,[2,3]],s.F[:,[3,0]]]),axis=1),axis=0);s.E=E
        A=sparse.coo_matrix((np.ones(2*len(E)),(np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]])),(e,e)).tocsr();s.L=sparse.diags(1/np.asarray(A.sum(1)).ravel())@A
        bo=np.zeros(e,bool);cu={};
        for q in np.sort(np.vstack([s.F[:,[0,1]],s.F[:,[1,2]],s.F[:,[2,3]],s.F[:,[3,0]]]),axis=1):cu[tuple(q)]=cu.get(tuple(q),0)+1
        for (a,b_),k in cu.items():
            if k==1:bo[a]=bo[b_]=True
        s.bo=bo;s.ms=np.where(bo,0,s.mezcla())[:,None]
        s.dt=s.V-s.alisa(s.V)
    def ejes(s):
        # ejes de cada dedo: d, hacia la punta; n, hacia el dorso (la perpendicular de la uña); a, el de doblar (positivo, hacia la palma)
        V,F,Q=s.V,s.F,s.H;fn=np.cross(V[F[:,2]]-V[F[:,0]],V[F[:,3]]-V[F[:,1]]);ar=np.linalg.norm(fn,axis=1)/2;s.fc=V[F].mean(1);s.ax={}
        if not hasattr(s,'isl'):s.isl=islas(F,s.UV)                       # trozos de la textura: la mano y las cinco uñas
        s.unas={}
        for k in range(1,s.isl.max()+1):
            m=s.isl==k;c_=(s.fc[m]*ar[m,None]).sum(0)/ar[m].sum();f=min(range(1,6),key=lambda f:np.linalg.norm(c_-Q[f][3]));s.unas[f]=dict(k=k,c=c_,m=m)
        for f in range(1,6):
            q=Q[f];d3=N(q[3]-q[2]);cs=s.unas[f]['c'];o=cs-(q[2]+d3*np.dot(cs-q[2],d3));nn=N(o-d3*np.dot(o,d3));s.unas[f]['n']=nn;ax=[]        # del hueso a la uña
            for i in range(3):
                d_=N(q[i+1]-q[i]);n_=N(nn-d_*np.dot(nn,d_));ax.append((d_,n_,N(np.cross(n_,d_))))
            s.ax[f]=ax
        s.pal=N(np.cross(Q[5][0]-Q['w'],Q[2][0]-Q['w']))
        if np.dot(s.pal,s.unas[3]['n'])>0:s.pal=-s.pal                                          # hacia dónde mira la palma
    def recorta(s,corte):
        # solo hasta un poco más allá de la muñeca: lo demás queda dentro de la manga
        e=N(s.elbow-s.H['w']);s.e=e;t=(s.V-s.H['w'])@e;f=(t[s.F]<corte).all(1);u=np.unique(s.F[f]);r=-np.ones(len(s.V),int);r[u]=np.arange(len(u));s.V=s.V[u];s.ori=s.ori[u];s.W=s.W[u];s.F=r[s.F[f]];s.UV=s.UV[f];s.isl=s.isl[f];s.fc=s.fc[f]
        for f_ in s.unas:s.unas[f_]['m']=s.isl==s.unas[f_]['k']
    def mezcla(s):
        # cuánto se alisa cada punto al doblar: donde se juntan dos huesos; nada en las yemas ni en las uñas
        m=np.sort(s.W,axis=1);x=np.clip((1-m[:,-1])*2.2,0,1)
        k=s.L@x if hasattr(s,'L') else x
        for _ in range(3):k=np.maximum(k*.96,s.L@k)
        t=s.W[:,[3,6,9,12,15]].max(1);return .55*np.clip(k,0,1)*(1-np.clip((t-.75)/.2,0,1))
    def alisa(s,V,n=8):
        for _ in range(n):V=V+s.ms*((s.L@V)-V)
        return V
    # p: 'f2-1': [doblar, separar, girar] en grados; 'w': [doblar la muñeca hacia la palma, inclinarla hacia el pulgar, girar]
    def fk(s,p):
        G=[None]*17;G[0]=np.eye(4)
        for f in range(1,6):
            P=np.eye(4)
            for i in(1,2,3):
                q=p.get(f'f{f}-{i}',(0,0,0));d,n,a=s.ax[f][i-1];R=rot(a,q[0])@rot(n,q[1])@rot(d,q[2]);P=P@T(R,s.H[f][i-1]);G[3*(f-1)+i]=P
        w=p.get('w',(0,0,0));R=rot(s.wa,-w[0])@rot(s.wn,-w[1])@rot(s.e,-w[2]);G[16]=T(R,s.H['w']);return np.array(G)
    @property
    def wn(s):return -N(s.pal-s.e*np.dot(s.pal,s.e))            # el dorso de la muñeca
    @property
    def wa(s):return N(np.cross(s.e,s.wn))
    def pon(s,p,al=True,G=None):
        G=s.fk(p) if G is None else G;M=np.einsum('vb,bij->vij',s.W,G);V=np.einsum('vij,vj->vi',M[:,:3,:3],s.V)+M[:,:3,3]
        if al:V=s.alisa(V)+np.einsum('vij,vj->vi',M[:,:3,:3],s.dt)
        return V
def islas(F,UV):
    # caras que comparten arista en la textura
    q=np.round(UV*65536).astype(np.int64);k=q[...,0]*(1<<20)+q[...,1];_,i=np.unique(k,return_inverse=True);i=i.reshape(k.shape);n=i.max()+1
    r=np.repeat(np.arange(len(F)),4);A=sparse.coo_matrix((np.ones(len(r)),(r,i.ravel())),(len(F),n)).tocsr();_,l=sparse.csgraph.connected_components(A@A.T,directed=False);c=np.bincount(l);o=np.argsort(-c);m=np.empty(len(c),int);m[o]=np.arange(len(c));return m[l]
if __name__=='__main__':
    m=Mano();print('puntos',len(m.V),'caras',len(m.F),'trozos',np.bincount(m.isl))
    for f in range(1,6):print(f,[np.round(np.linalg.norm(m.H[f][i+1]-m.H[f][i])*1000,1) for i in range(3)],'uña n',m.unas[f]['n'].round(2),'eje',m.ax[f][0][2].round(2))
    print('palma',m.pal.round(2),'codo',m.e.round(2),'muñeca',m.H['w'].round(3),'ancho',np.round(np.linalg.norm(m.H[2][0]-m.H[5][0])*1000,1))
