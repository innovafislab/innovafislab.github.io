# mano.py : la mano de img/mano/stirling.bin en Python, movida igual que en common/tfe_mano.js (mm)
import gzip,json,numpy as np
B=gzip.open('/home/claude/innovafislab.github.io/img/mano/stirling.bin').read();n=int(np.frombuffer(B,np.uint32,1)[0]);h=json.loads(B[4:4+n]);A={k:np.frombuffer(B,t,c,4+n+o) for k,t,o,c in h['ar']}
nv,nq,nb=h['nv'],h['nq'],h['nb'];P=A['P'].reshape(-1,3).astype(float)/100;Q=A['Q'].reshape(-1,4).astype(int);W=A['W'].reshape(-1,4)/255.;BO=A['B'].reshape(-1,4).astype(int);UV=A['U'].reshape(-1,4,2)/65535.
G=A['G'].reshape(-1,4).astype(int) # la malla de base, de 1689 puntos
HU=h['hu'];H=np.array(h['H'])*1000;AX=np.array(h['ax']);PAR=h['par'];e0=np.array(h['e0']);NB=len(HU)
def suma(a,w,g):
    r=a.astype(float).copy().reshape(-1,w)
    for _ in range(g):r=np.cumsum(r,0)
    return r
S0=suma(A['S'],h['NT']*3,2).reshape(h['NS'],h['NT'],3)/h['sS'] # la manga, en mm, en el marco del brazo
C0=suma(A['C'],h['PT']*3,1).reshape(h['PS'],h['PT'],3)/100 # el puño
nf,nc=h['nf'],h['nc'];F=np.zeros((nf,nc))
for c in range(nc):
    r=A['F'][c*nf:(c+1)*nf].astype(float);v=np.cumsum(r);F[:,c]=np.cumsum(v)*(.02 if c<24 else 1/16000 if c<28 else 2e-2) # el sitio, en mm
cl=lambda v,a,b:min(b,max(a,v))
def gira(a,g):
    t=np.radians(g);c,s=np.cos(t),np.sin(t);C=1-c;x,y,z=a;return np.array([[c+x*x*C,x*y*C-z*s,x*z*C+y*s],[y*x*C+z*s,c+y*y*C,y*z*C-x*s],[z*x*C-y*s,z*y*C+x*s,c+z*z*C]])
def RMU(mu):return gira([0,1,0],-mu[2])@gira([0,0,1],mu[1])@gira([1,0,0],mu[0])
DED={2:0,3:9,4:13,5:17}
def ang(n,X):
    o=[0.,0.,0.]
    if n[0]=='f':
        f,k=int(n[1]),int(n[2])
        if f==1:
            if k==1:o=[X[4],X[5],X[6]]
            else:o[0]=X[5+k]
        else:
            b=DED[f]
            if k==1:o[0]=X[b];o[1]=X[b+1]
            else:o[0]=X[b+k]
    elif n=='m3':o[0]=4*cl(X[13]/60,0,1)
    elif n=='m4':o[0]=9*cl(X[13]/60,0,1)
    return o
# X: 24 ángulos: índice (doblar, separar, 2, 3), pulgar (doblar, separar, girar, 2, 3), corazón, anular y meñique (doblar, separar, 2, 3 cada uno) y muñeca (doblar, ladear, girar)
def huesos(X):
    M=np.zeros((NB,3,4))
    for i,n in enumerate(HU):
        if n=='w':M[i,:,:3]=np.eye(3);continue
        if n=='l':M[i,:,:3]=RMU(X[21:24]);continue
        a=ang(n,X);ax,D,d=AX[i];U=gira(D,a[1])@gira(ax,a[0])@gira(d,a[2]);t=H[i]-U@H[i];p=PAR[i]
        if p>=0 and HU[p] not in('l','w'):M[i,:,:3]=M[p][:,:3]@U;M[i,:,3]=M[p][:,:3]@t+M[p][:,3]
        else:M[i,:,:3]=U;M[i,:,3]=t
    return M
def piel(X,P_=P,W_=W,B_=BO,M=None):
    M=huesos(X) if M is None else M;Z=(W_[:,:,None,None]*M[B_]).sum(1);return np.einsum('nij,nj->ni',Z[:,:,:3],P_)+Z[:,:,3]
def quat(q):
    w,x,y,z=q/np.linalg.norm(q);return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def fot(f):
    r=F[f];return r[:24],quat(r[24:28]),r[28:31]
# el brazo: hacia dónde va, de la muñeca al codo; y el marco de la manga, que cuelga siempre hacia abajo
def brazo(X,R):
    e=R@RMU(X[21:24])@e0;e/=np.linalg.norm(e);y=-e;z=np.array([0,1,0])-e*e[1];z/=np.linalg.norm(z);x=np.cross(y,z);return e,np.stack([x,y,z],1)
def rejilla(ns,nt,s=1,cierra=True):
    L=[]
    for i in range(0,ns-1,s):
        for j in range(0,nt,s):
            e=min(i+s,ns-1);a,b=i*nt+j,i*nt+(j+s)%nt;c,d=e*nt+j,e*nt+(j+s)%nt;L+=[(a,b,c),(b,d,c)]
    return np.array(L)
TQ=np.concatenate([Q[:,[0,1,2]],Q[:,[0,2,3]]])
NT,NS=h['NT'],h['NS'];PT,PS=h['PT'],h['PS'];TS=rejilla(NS,NT);TC=rejilla(PS,PT)
if __name__=='__main__':
    print({k:h[k] for k in ['nv','nq','nb','ng','NT','NS','PT','PS','nf','nc','fps','sS']});print(HU);print('huesos',H.round(1).tolist());print('par',PAR);print({k:h[k] for k in h if k in('I','pie','pes','TD','TI')});print('P',P.min(0),P.max(0));print('manga',S0.min((0,1)),S0.max((0,1)));print('largo dedos')
    for f in(60,150,200,300,430,500):
        X,R,o=fot(f);print(f,X.round(0).astype(int).tolist(),o.round(0))
