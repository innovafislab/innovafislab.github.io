import numpy as np,json,sys
from scipy.optimize import minimize
from pathlib import Path
H=str(Path(__file__).resolve().parent)+'/' # aquí al lado, los archivos CC0 de MakeHuman: base.obj, default.mhskel, default_weights.mhw y el .target
exec(open(H+'obj.py').read().replace("open('base.obj')","open(H+'base.obj')"))
def target(f,w=1.):
    for l in open(H+f):
        p=l.split()
        if len(p)==4 and not l.startswith('#'):V[int(p[0])]+=w*np.array([float(x) for x in p[1:]])
target('caucasian-male-young.target')
sk=json.load(open(H+'default.mhskel'));W=json.load(open(H+'default_weights.mhw'))['weights']
J={k:V[v].mean(0) for k,v in sk['joints'].items()}
N=lambda v:v/np.linalg.norm(v)
CH=['wrist.R']+['metacarpal%d.R'%i for i in range(1,5)]+['finger%d-%d.R'%(i,j) for i in range(1,6) for j in(1,2,3)]
B={}
for b in CH+['lowerarm02.R','lowerarm01.R']:
    q=sk['bones'][b];B[b]=dict(h=J[q['head']],t=J[q['tail']],p=q['parent'] if q['parent'] in CH else None)
w=B['wrist.R']['h'];f2,f5=B['finger2-1.R']['h'],B['finger5-1.R']['h']
nP=N(np.cross(f2-w,f5-w)) # normal de la palma: el signo se corrige con el pulgar
th=B['finger1-3.R']['t']-(f2+f5)/2
if th@nP<0:nP=-nP
for b in CH:
    d=N(B[b]['t']-B[b]['h']);B[b]['d']=d
    if b.startswith('finger1'):
        pl=sk['planes'][sk['bones'][b]['rotation_plane']];a=J[pl[0]],J[pl[1]],J[pl[2]];B[b]['ax']=N(np.cross(a[1]-a[0],a[2]-a[1]))
    else:B[b]['ax']=N(np.cross(d,nP))
    B[b]['pal']=N(np.cross(B[b]['ax'],d))
def rot(ax,a):
    x,y,z=ax;c,s=np.cos(a),np.sin(a);C=1-c;return np.array([[c+x*x*C,x*y*C-z*s,x*z*C+y*s],[y*x*C+z*s,c+y*y*C,y*z*C-x*s],[z*x*C-y*s,z*y*C+x*s,c+z*z*C]])
def fk(P):
    """P: ángulos en grados por hueso: (flexión, separación, giro)"""
    G={}
    for b in CH:
        q=B[b];f,a,g=P.get(b,(0,0,0));R=np.eye(3)
        if f or a or g:R=rot(nP if not b.startswith('finger1') else q['pal'],np.radians(a))@rot(q['ax'],np.radians(f))@rot(q['d'],np.radians(g))
        T=np.eye(4);T[:3,:3]=R;T[:3,3]=q['h']-R@q['h'];G[b]=(G[q['p']]@T) if q['p'] else T
    return G
ap=lambda G,p:G[:3,:3]@p+G[:3,3]
# mano y antebrazo: caras del cuerpo cuyos puntos llevan peso de la mano o del antebrazo
wt={}
for b in CH+['lowerarm02.R','lowerarm01.R']:
    for i,x in W.get(b,[]):wt.setdefault(i,{})[b]=x
keep=[k for k,g in enumerate(G) if g=='body' and all(i in wt for i in F[k])]
ids=sorted({i for k in keep for i in F[k]});ix={i:n for n,i in enumerate(ids)}
V0=V[ids];WM=np.zeros((len(ids),len(CH)));REST=np.zeros(len(ids))
for n,i in enumerate(ids):
    s=sum(wt[i].values())
    for b,x in wt[i].items():
        if b in CH:WM[n,CH.index(b)]=x/s
        else:REST[n]+=x/s
def skin(P):
    G=fk(P);M=np.stack([G[b] for b in CH]);h=np.c_[V0,np.ones(len(V0))];A=np.einsum('nb,bij->nij',WM,M)+REST[:,None,None]*np.eye(4);return np.einsum('nij,nj->ni',A,h)[:,:3]
# yema de cada dedo: el punto de la última falange que más sale hacia la palma
YE={}
for f in range(1,6):
    b='finger%d-3.R'%f;q=B[b];L=np.linalg.norm(q['t']-q['h']);c=[n for n in range(len(ids)) if WM[n,CH.index(b)]>.6 and .30<(V0[n]-q['h'])@q['d']/L<.80]
    c=sorted(c,key=lambda n:-(V0[n]-q['h'])@q['pal'])[:3];YE[f]=c
if __name__=='__main__':
    print(len(ids),len(keep),'palma',nP)
    for f in range(1,6):print(f,[ids[n] for n in YE[f]],[round(float(np.linalg.norm(B['finger%d-%d.R'%(f,j)]['t']-B['finger%d-%d.R'%(f,j)]['h'])),3) for j in(1,2,3)])
    print('muñeca',w,'codo',B['lowerarm01.R']['h'])
