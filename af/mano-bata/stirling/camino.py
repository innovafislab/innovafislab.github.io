# camino.py: todo el movimiento de «sin carga» a «con carga», fotograma a fotograma (60 por segundo): la mano (x, R, o), hacia dónde sale el antebrazo (e), lo que lleva cogido y lo apretados que están los tornillos. Entre dos paradas, el movimiento de menor tirón (jerk) que pasa por los puntos dados, como se mueve una mano. → camino.pkl
from agarra import *
import pickle
O=pickle.load(open(S_+'posas.pkl','rb'));FPS=60
def edir(q):e=q['R']@RMU(q['mu'])@e0;return e
def dirc(az,el):a,b=np.radians(az),np.radians(el);return np.array([np.sin(a)*np.cos(b),np.sin(b),np.cos(a)*np.cos(b)])
def muneca(R,e,tw=0.):
    # doblar y ladear la muñeca para que el antebrazo salga hacia e
    v=rot(np.array([0,1.,0]),np.radians(tw))@(R.T@e);A=np.hypot(e0[1],e0[2]);f=np.arctan2(e0[2],e0[1]) # z de Rx(m0)e0 = e0y sen m0 + e0z cos m0
    m0=np.arcsin(np.clip(v[2]/A,-1,1));m0=[m0-f,np.pi-m0-f];best=None
    for m in m0:
        m=(m+np.pi)%(2*np.pi)-np.pi;y=e0[1]*np.cos(m)-e0[2]*np.sin(m);m1=np.arctan2(v[1],v[0])-np.arctan2(y,e0[0]);m1=(m1+np.pi)%(2*np.pi)-np.pi
        if best is None or abs(m)+abs(m1)<abs(best[0])+abs(best[1]):best=(m,m1)
    return np.array([np.degrees(best[0]),np.degrees(best[1]),tw])
def quat(R):
    m=R;t=np.trace(m)
    if t>0:s=.5/np.sqrt(t+1);q=np.array([.25/s,(m[2,1]-m[1,2])*s,(m[0,2]-m[2,0])*s,(m[1,0]-m[0,1])*s])
    else:
        i=int(np.argmax(np.diag(m)));j,k=(i+1)%3,(i+2)%3;s=2*np.sqrt(max(1e-12,1+m[i,i]-m[j,j]-m[k,k]));q=np.zeros(4);q[0]=(m[k,j]-m[j,k])/s;q[1+i]=.25*s;q[1+j]=(m[j,i]+m[i,j])/s;q[1+k]=(m[k,i]+m[i,k])/s
    return q/np.linalg.norm(q)
def mat3(q):
    w,x,y,z=q/np.linalg.norm(q);return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def tramo(ts,V,t):
    # quintos a trozos por los puntos V en los instantes ts: velocidad y aceleración nulas en los extremos y todo continuo, hasta la cuarta derivada, en los de en medio
    ts=np.array(ts,float);V=np.array(V,float);n=len(ts)-1;h=np.diff(ts);A=[];B_=[];N=6*n
    def fila(i,s,d):
        r=np.zeros(N)
        for k in range(d,6):c=1.
        r=np.zeros(N)
        for k in range(d,6):
            c=1.
            for m in range(d):c*=k-m
            r[6*i+k]=c*s**(k-d)/h[i]**d
        return r
    def add(r,b):A.append(r);B_.append(b)
    z=np.zeros(V.shape[1]);add(fila(0,0,0),V[0]);add(fila(0,0,1),z);add(fila(0,0,2),z);add(fila(n-1,1,0),V[-1]);add(fila(n-1,1,1),z);add(fila(n-1,1,2),z)
    for i in range(n-1):
        add(fila(i,1,0),V[i+1]);add(fila(i+1,0,0),V[i+1])
        for d in(1,2,3,4):add(fila(i,1,d)-fila(i+1,0,d),z)
    C=np.linalg.solve(np.array(A),np.array(B_));i=np.clip(np.searchsorted(ts,t,side='right')-1,0,n-1);s=(t-ts[i])/h[i];P=np.stack([s**k for k in range(6)],1);return np.einsum('tk,tkc->tc',P,C[np.stack([6*i+k for k in range(6)],1)])
from scipy.interpolate import PchipInterpolator,CubicSpline
def tirón(u):return u*u*u*(10-15*u+6*u*u)
class Camino:
    # K: puntos {'t','x','R','o','e','tw','para'}: para, se detiene ahí. Entre dos paradas, el recorrido es una curva suave por los puntos (sin pasarse de ellos) y se anda con la ley de menor tirón
    def __init__(s,K):s.K=K;s.T=K[-1]['t']
    def muestra(s,fps=FPS):
        t=np.arange(int(round(s.T*fps))+1)/fps;K=s.K;q=[quat(k['R']) for k in K]
        for i in range(1,len(q)):
            if q[i]@q[i-1]<0:q[i]=-q[i]
        V=np.array([np.r_[k['x'],q[i],k['o'],k['e'],k['tw']] for i,k in enumerate(K)]);out=np.zeros((len(t),V.shape[1]));p=[i for i,k in enumerate(K) if k.get('para')]
        for a,b in zip(p[:-1],p[1:]):
            g=(t>=K[a]['t']-1e-9)&(t<=K[b]['t']+1e-9)
            if not g.any():continue
            W=V[a:b+1]
            if np.abs(W-W[0]).max()<1e-9:out[g]=W[0];continue
            d=[np.linalg.norm(W[i+1,25:28]-W[i,25:28])+90*2*np.arccos(min(1,abs(W[i+1,21:25]@W[i,21:25])))+.55*np.abs(W[i+1,:21]-W[i,:21]).max()+K[a+i+1].get('mas',0) for i in range(len(W)-1)];w=np.r_[0,np.cumsum(np.maximum(d,.5))];w/=w[-1];u_=tirón(np.clip((t[g]-K[a]['t'])/(K[b]['t']-K[a]['t']),0,1));out[g]=PchipInterpolator(w,W,axis=0)(u_)
            for i in range(a+1,b):K[i]['t']=K[a]['t']+(K[b]['t']-K[a]['t'])*float(np.interp(w[i-a],tirón(np.linspace(0,1,400)),np.linspace(0,1,400)))
        X=out[:,:21];Q=out[:,21:25];Q/=np.linalg.norm(Q,axis=1,keepdims=True);Oo=out[:,25:28];E_=out[:,28:31];E_/=np.linalg.norm(E_,axis=1,keepdims=True);return t,X,Q,Oo,E_,out[:,31]
def key(t,q,d=(0,0,0),para=False,x=None,R=None,e=None,tw=None,o=None,mu=None):
    if mu is not None:e=(q['R'] if R is None else R)@RMU(mu)@e0;tw=mu[2]
    return dict(t=t,x=(q['x'] if x is None else x),R=(q['R'] if R is None else R),o=(q['o'] if o is None else np.array(o,float))+np.array(d,float),e=edir(q) if e is None else u(np.array(e,float)),tw=q['mu'][2] if tw is None else tw,para=para)
