# la mano que sostiene un tubo (el dinamómetro de 5 N): pulgar por un lado, índice y corazón por el otro; ningún punto de la mano entra en él
from pose3 import *
import sys,time
exec(open('posturas.py').read().split("if __name__")[0].replace('from pose2 import *',''))
IDX2=np.arange(0,len(V0),5)
def tubo(R,L=1.5):
    def d(p,c,e):
        q=p-c;a=q@e;return np.linalg.norm(q-a[:,None]*e,axis=1)-R
    return d
def agarra(R,nat,u0,eE,ax_t={1:0.,2:.09,3:-.10},wn=.45,seeds=2,cf=None,ef=None):
    x0=np.array(nat['th']+nat['ix']+nat['mi'],float);n=len(x0);D=tubo(R);Ee=N(B['lowerarm02.R']['h']-B['wrist.R']['h'])
    def poseT(z):
        P=pose(z)
        for f_,k in((4,'ri'),(5,'li')):
            a=nat[k];P['finger%d-1.R'%f_]=(a[0],a[1],0);P['finger%d-2.R'%f_]=(a[2],0,0);P['finger%d-3.R'%f_]=(a[3],0,0)
        return P
    G=fk(poseT(x0));c0=(yema(G,1)[0]+yema(G,2)[0])/2
    def f(z):
        G=fk(poseT(z[:n]));c=z[n:n+3];ax=N(z[n+3:n+6]);e=0;ps={};ctr=lambda p:c+ax*((p-c)@ax)
        for k in(1,2,3):
            d=D(skinV(G,FV[k]),c,ax);e+=2500*np.sum(np.clip(-d,0,None)**2);p,m,t=yema(G,k);q=p-c;a=q@ax;r=np.linalg.norm(q-a*ax)-R;e+=300*r*r+60*(a-ax_t[k])**2;v=N(ctr(p)-p);e+=(2.4 if k==1 else 1.6)*(1-m@v);ps[k]=v
        S=skinV(G,IDX2);e+=900*np.sum(np.clip(.012-D(S,c,ax),0,None)**2*(WM[IDX2][:,[CH.index('finger%d-3.R'%k) for k in(1,2,3)]].sum(1)<.2))
        for k in(2,3):e+=2.0*(1+ps[1]@ps[k])**2
        e+=40*(np.linalg.norm(z[n+3:n+6])-1)**2+8*(ax@Ee-eE)**2
        if cf is not None:e+=3000*np.sum((c-cf)**2)
        if ef is not None:e+=300*np.sum((z[n+3:n+6]-ef)**2)
        e+=wn*np.sum(((z[:n]-x0)/22)**2)
        lo=np.array([-32,-45,-35,-5,-12, 0,-14,5,0, 0,-10,5,0]);hi=np.array([45,35,40,60,60, 80,12,95,55, 85,10,95,55]);e+=.02*np.sum(np.clip(lo-z[:n],0,None)**2+np.clip(z[:n]-hi,0,None)**2);return e
    best=None
    for s in range(seeds):
        z0=np.r_[x0+np.random.RandomState(s).randn(n)*(0 if s==0 else 5),c0 if cf is None else cf,u0 if ef is None else ef];q=minimize(f,z0,method='L-BFGS-B',options=dict(maxiter=600,maxfun=60000))
        if best is None or q.fun<best.fun:best=q
    return poseT(best.x[:n]),best.x[n:n+3],N(best.x[n+3:n+6]),best
R=float(sys.argv[1]);ET=float(sys.argv[2]);t=time.time();NT2=dict(th=[4,4,10,14,22],ix=[38,-2,48,28],mi=[46,-2,50,28],ri=[52,-2,54,30],li=[56,-6,52,30]);mu=(-10,-8,0)
u0=eje0();Ee=N(B['lowerarm02.R']['h']-B['wrist.R']['h']);t0=np.arccos(ET);w=N(u0-Ee*(u0@Ee));u1=Ee*np.cos(t0)+w*np.sin(t0)
P,c,e,b=agarra(R,NT2,u1,ET);print('cierra',round(b.fun,2),round(time.time()-t));A,ca,ea,ba=agarra(R+.09,NT2,e,ET,cf=c,ef=e,seeds=1);print('abre',round(ba.fun,2),round(time.time()-t))
for nm_,Q,RR in(('ce',P,R),('ab',A,R+.09)):
    G=fk(Q)
    for k in(1,2,3):
        p=yema(G,k)[0];q=p-c;a=q@e;print(nm_,k,'altura mm',round(a*100,1),'radio',round(np.linalg.norm(q-a*e)*100,1))
    S=skinV(G,np.arange(len(V0)));d=tubo(RR)(S,c,e);i=np.argmin(d);print('  lo que más entra',round(d.min()*100,2),'mm a la altura',round(((S[i]-c)@e)*100,1))
G=fk(P);p1=yema(G,1)[0];p2=yema(G,2)[0];W=fk({'wrist.R':mu})['wrist.R'];RW=W[:3,:3];wr=B['wrist.R']['h']
o=dict(c=[round(float(x),5) for x in (ap(W,c)-wr)*.1],u=[round(float(x),4) for x in RW@N(p2-p1)],ce=sal(P,mu),ab=sal(A,mu),e=[round(float(x),4) for x in RW@e])
print('e·antebrazo',round(float((RW@e)@Ee),3),'u·e',round(float((RW@N(p2-p1))@(RW@e)),3));json.dump(o,open(sys.argv[3],'w'));print(json.dumps(o,separators=(',',':')))
