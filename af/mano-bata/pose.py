# pose.py: el esqueleto de la mano: posturas por ángulos de cada articulación, y las que hacen falta para coger cosas. Ángulos en grados, sobre la postura de reposo de la malla
import numpy as np
from scipy.optimize import least_squares
H_='/home/claude/w/hand/';j=np.load(H_+'jaula.npz');B=list(j['B']);H,E,PAR,DOR=j['H'],j['E'],j['par'],j['DOR'];u=lambda v:v/np.linalg.norm(v)
# ejes: para cada hueso, su dirección d, el eje de doblar (hacia la palma), el de separar y el de girar
def rot(a,t):
    x,y,z=a;c,s=np.cos(t),np.sin(t);C=1-c;return np.array([[c+x*x*C,x*y*C-z*s,x*z*C+y*s],[y*x*C+z*s,c+y*y*C,y*z*C-x*s],[z*x*C-y*s,z*y*C+x*s,c+z*z*C]])
AX={}
for i,b in enumerate(B):
    d=u(E[i]-H[i])
    if b.startswith('finger'):
        f=int(b[6]);k=int(b[8]);D=DOR[f-1]
        if f==1 and k==1:D=u(.55*DOR[0]+.45*np.array([0,0,1.])+.30*np.array([-1.,0,0]))
        D=u(D-(D@d)*d);AX[i]=(np.cross(D,d),D,d)
    else:D=np.array([0,0,1.]);D=u(D-(D@d)*d);AX[i]=(np.cross(D,d),D,d) # doblar: d va hacia -D
nm=lambda f,k:B.index('finger%d-%d.R'%(f,k));IM={f:B.index('metacarpal%d.R'%(f-1)) for f in range(2,6)};IW=B.index('wrist.R');IA=B.index('lowerarm02.R');IA1=B.index('lowerarm01.R')
def fk(A,mu=(0,0,0)):
    # A: {hueso: (doblar, separar, girar)}; mu: la muñeca (doblar hacia la palma, hacia el pulgar, girar). La mano no se mueve: se mueve el antebrazo
    T=[None]*len(B);O=lambda:np.eye(4)
    def loc(i,a):
        ax,D,d=AX[i];R=rot(d,np.radians(a[2]))
        R=rot(D,np.radians(a[1]))@rot(ax,np.radians(a[0]))@R;M=np.eye(4);M[:3,:3]=R;M[:3,3]=H[i]-R@H[i];return M
    T[IW]=O();m=np.radians(mu);R=rot(np.array([0,1.,0]),-m[2])@rot(np.array([0,0,1.]),m[1])@rot(np.array([1.,0,0]),m[0]);M=np.eye(4);M[:3,:3]=R;T[IA]=M;T[IA1]=M
    for i,b in enumerate(B):
        if i in(IW,IA,IA1):continue
        p=PAR[i];T[i]=T[p if p>=0 and p not in(IA,IA1) else IW]@loc(i,A.get(i,(0,0,0)))
    return np.array(T)
def piel(T,P,W):return np.einsum('vb,bij,vj->vi',W,T[:,:3,:3],P,optimize=True)+W@T[:,:3,3]
ap=lambda M,p:M[:3,:3]@p+M[:3,3]
# yemas: el punto de la cara de la palma de la última falange, a t (0..1) de su largo, y hacia dónde mira
z=np.load(H_+'alta.npz');PA,NA,WA=z['P'].astype(float),z['N'].astype(float),z['W'].astype(float)
def yema(f,t=.52,a=0.):
    i=nm(f,3);d=u(E[i]-H[i]);L=np.linalg.norm(E[i]-H[i]);D=DOR[f-1];D=u(D-(D@d)*d);S=np.cross(d,D);n=-(np.cos(a)*D+np.sin(a)*S);c=H[i]+t*L*d;g=WA[:,i]>.55;q=PA[g]-c;s=q@d;l=q@np.cross(d,n);h=q@n;k=(np.abs(s)<2.2)&(np.abs(l)<2.2)&(h>0);return c+n*h[k].max(),n
YE={f:yema(f) for f in range(1,6)}
if __name__=='__main__':
    for i,b in enumerate(B):print(b,'doblar',np.round(AX[i][0],2),'dorso',np.round(AX[i][1],2),'eje',np.round(AX[i][2],2))
    for f in YE:print(f,np.round(YE[f][0],1),np.round(YE[f][1],2))
