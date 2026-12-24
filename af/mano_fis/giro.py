# las dos manos que enrollan la rueda de Maxwell: pulgar, índice y corazón sobre el tope (un disco de radio R y semialtura H), que giran con él. e: el eje del tope, hacia fuera de la rueda
from pose2 import *
import sys,time
exec(open('posturas.py').read().split("if __name__")[0].replace('from pose2 import *',''))
R,H=.096,.059;Ee=N(B['lowerarm02.R']['h']-B['wrist.R']['h'])
IDX=np.arange(0,len(V0),5)
def tope(p,c,e,R=R,H=H):
    """distancia al tope y, hacia la rueda, a su eje (radio .025)"""
    q=p-c;a=q@e;r=np.linalg.norm(q-a[:,None]*e,axis=1);x=r-R;b=np.abs(a)-H;d1=np.where((x>0)&(b>0),np.hypot(np.maximum(x,0),np.maximum(b,0)),np.maximum(x,b));d2=np.where(a<0,r-.027,9.);return np.minimum(d1,d2)
def resto(P,nat):
    for f_,k in((4,'ri'),(5,'li')):
        a=nat[k];P['finger%d-1.R'%f_]=(a[0],a[1],0);P['finger%d-2.R'%f_]=(a[2],0,0);P['finger%d-3.R'%f_]=(a[3],0,0)
    return P
def ang(p,c,e,b1,b2):q=p-c;return np.degrees(np.arctan2(q@b2,q@b1))
def resuelve(nat,x0=None,c=None,e=None,e0=None,an=None,abre=0.,eE=.70,wn=.5,seeds=2,ax=(0.,0.,-.005),juntos=.165,pri=None,tres=True,weE=14,dirs=()):
    """an: ángulos a los que tienen que tocar los tres dedos (con b1, b2: los ejes desde los que se miden); si no se dan, enfrentados"""
    n=13;nt=np.array(nat['th']+nat['ix']+nat['mi'],float);x0=nt if x0 is None else x0;fijo=c is not None
    if not fijo:G=fk(resto(pose(x0),nat));c0=(yema(G,1)[0]+yema(G,2)[0])/2
    def f(z):
        G=fk(resto(pose(z[:n]),nat));C=c if fijo else z[n:n+3];E=e if fijo else N(z[n+3:n+6]);s=0;ps={}
        for k in(1,2,3):
            d=tope(skinV(G,FV[k]),C,E,R+abre);s+=2500*np.sum(np.clip(-d,0,None)**2);p,m,t=yema(G,k);q=p-C;a=q@E;r=np.linalg.norm(q-a*E)-R-abre
            if k==3 and not tres:ps[k]=(p,m);continue
            s+=(1500 if k<3 else 700)*r*r+(420 if k==1 else 260)*(a-ax[k-1])**2;v=N(C+a*E-p);s+=(2.4 if k<3 else 1.4)*(1-m@v);ps[k]=(p,-v)
        S=skinV(G,IDX);d=tope(S,C,E,R+abre);s+=600*np.sum(np.clip(.012-d,0,None)**2)
        if an is None:
            s+=2.2*(1+ps[1][1]@ps[2][1])**2+(150*(np.linalg.norm(ps[2][0]-ps[3][0])-juntos)**2 if tres else 0)
        else:
            b1,b2,A=an
            for k in((1,2,3) if tres else (1,2)):
                t=ang(ps[k][0],C,E,b1,b2)-A[k-1];t=(t+180)%360-180;s+=(1. if k<3 else .5)*(t/6)**2
        if not fijo:s+=40*(np.linalg.norm(z[n+3:n+6])-1)**2+weE*(E@Ee-eE)**2+sum(w_*(E@v_-t_)**2 for v_,t_,w_ in dirs)
        b=nt if pri is None else pri
        s+=wn*np.sum(((z[:n]-b)/22)**2)
        lo=np.array([-34,-45,-40,-5,-14, 0,-16,5,0, 0,-12,5,0]);hi=np.array([48,38,45,62,62, 82,14,98,58, 88,12,98,58]);s+=.02*np.sum(np.clip(lo-z[:n],0,None)**2+np.clip(z[:n]-hi,0,None)**2);return s
    best=None
    for q in range(seeds):
        z0=x0+np.random.RandomState(q).randn(n)*(0 if q==0 else 6)
        if not fijo:z0=np.r_[z0,c0,e0]
        o=minimize(f,z0,method='L-BFGS-B',options=dict(maxiter=500,maxfun=60000))
        if best is None or o.fun<best.fun:best=o
    z=best.x;return z[:n],(c if fijo else z[n:n+3]),(e if fijo else N(z[n+3:n+6])),best.fun
def informe(nm_,x,nat,C,E):
    G=fk(resto(pose(x),nat));S=skinV(G,np.arange(len(V0)));d=tope(S,C,E);i=np.argmin(d)
    print(nm_,'dentro %.2f mm'%(d.min()*100),'yemas:',[(round((np.linalg.norm((yema(G,k)[0]-C)-((yema(G,k)[0]-C)@E)*E)-R)*100,1),round(((yema(G,k)[0]-C)@E)*100,1)) for k in(1,2,3)],'hacia la rueda: %.0f mm'%(-((S-C)@E).min()*100))
