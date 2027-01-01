# verv.py: la postura V en la mesa y en el banco, vista desde donde mira la cámara de la práctica y de lado
import sys,io,contextlib
with contextlib.redirect_stdout(io.StringIO()):
    from coge_v import *
    from mira3 import *
    from atlas import M1,M2,F2
x=np.load('coge_V.npy');V=M2@(M1@coloca(x,True))
def caps(a,b,r,n=28):
    a=np.array(a,float);b=np.array(b,float);d=b-a;L=np.linalg.norm(d);d/=L;u=np.cross(d,[0,1,0.3]);u/=np.linalg.norm(u);w=np.cross(d,u);t=np.linspace(0,2*np.pi,n,endpoint=False);P=np.concatenate([c+r*(np.cos(t)[:,None]*u+np.sin(t)[:,None]*w) for c in(a,b)]+[a[None],b[None]]);Q=[[i,(i+1)%n,n+(i+1)%n,n+i] for i in range(n)]+[[2*n,(i+1)%n,i,i] for i in range(n)]+[[2*n+1,n+i,n+(i+1)%n,n+(i+1)%n] for i in range(n)];return P,np.array(Q)
def anillo(R0_,R1_,h0,h1,n=90):
    P=[];t=np.linspace(0,2*np.pi,n,endpoint=False)
    for r,h in((R0_,h0),(R1_,h0),(R1_,h1),(R0_,h1)):P+= [[h,r*np.cos(a),r*np.sin(a)] for a in t]
    Q=[[k*n+i,k*n+(i+1)%n,((k+1)%4)*n+(i+1)%n,((k+1)%4)*n+i] for k in range(4) for i in range(n)];return np.array(P),np.array(Q)
mu=x[3:6]*.01;E=Ro.from_rotvec(x[:3]).apply(EJ);piel=(.86,.66,.55);neg=(.20,.21,.23)
DI=[(*anillo(.030,.075,-.0045,.0045),neg),(*anillo(.0348,.0385,-.0120,-.0045),(.30,.31,.33)),(*caps((0,-.0742,0),(0,-.1192,0),.005),(.75,.76,.78))]
ES=np.diag([-1.,1,1]) # del espejo a la escena: una izquierda
def esc(R,t,extra,az,el,c,an):
    T=lambda P:(P@ES)@R.T+t;L=[(T(V),F2[:,::-1],piel)]+[(T(P),Q[:,::-1],k) for P,Q,k in DI];m=T(mu[None])[0];e=R@(ES@E);S,SF=caps(m+e*.055,m+e*.20,.041);L.append((S,SF,(.93,.94,.95)));print('antebrazo en la escena',e.round(2),'muñeca',m.round(3),'codo',(m+.26*e).round(2));return dib(L+extra,az,el,c,an,620,520)
az=np.arctan2(.629,.778);el=.17
# mesa: la escala hacia abajo
th=-.209;R0=np.stack([[0,-1,0],[np.cos(th),0,np.sin(th)],[-np.sin(th),0,np.cos(th)]],1).astype(float)
mesa=(np.array([[-.35,0,-.2],[-.35,0,.35],[.3,0,.35],[.3,0,-.2]],float),np.array([[0,1,2,3]]),(.45,.62,.80))
a=esc(R0,np.array([0,.0124,0]),[mesa],az,.35,(-.07,.04,.03),.42);b=esc(R0,np.array([0,.0124,0]),[mesa],0,1.2,(-.07,.0,.05),.42)
col=(*caps((0,-.12,0),(0,-.0766,0),.012),(.25,.26,.28))
c=esc(np.eye(3),np.array([0,.02,0]),[col],az,.17,(-.05,-.02,.03),.42);d=esc(np.eye(3),np.array([0,.02,0]),[col],0,.1,(-.05,-.02,.03),.42)
o=Image.new('RGB',(1240,1040));o.paste(a,(0,0));o.paste(b,(620,0));o.paste(c,(0,520));o.paste(d,(620,520));o.save('/tmp/zee/verv.png')
