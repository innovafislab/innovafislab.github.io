from pose3 import *
import time
exec(open('posturas.py').read().split("if __name__")[0].replace('from pose2 import *',''))
R=.1225;NT2=dict(th=[4,4,10,14,22],ix=[40,-2,44,24],mi=[58,-2,56,30],ri=[62,-2,62,34],li=[64,-6,62,34])
mu=(-14,-10,0);t=time.time();u0=eje0()
import sys
ET=float(sys.argv[1]);ME=float(sys.argv[2]);
Ee=N(B['lowerarm02.R']['h']-B['wrist.R']['h']);t0=np.arccos(ET);w=N(u0-Ee*(u0@Ee));u1=Ee*np.cos(t0)+w*np.sin(t0)
P,c,e,b=pinza3(pila(R,.045,.62),NT2,u1,R,eE=ET,mesa=ME)
print('cierra',b.fun,round(time.time()-t));A,ca,ea,ba=pinza3(pila(R+.085,.045,.62),NT2,e,R+.085,cf=c,ef=e,mesa=ME)
print('abre',ba.fun,round(time.time()-t))
for nm_,Q,RR in(('ce',P,R),('ab',A,R+.085)):
    G=fk(Q);ax=e
    for k in(1,2,3):
        p=yema(G,k)[0];q=p-c;a=q@ax;print(nm_,k,'altura mm',round(a*100,1),'radio',round(np.linalg.norm(q-a*ax)*100,1))
    # lo que más se mete en la pila cada dedo, y la distancia menor de todos al eje por encima del borde de abajo
    M=np.stack([G[bb] for bb in CH]);idx=np.arange(len(V0));S=skinV(G,idx);D=pila(RR,.045,.62)(S,c,ax);i=np.argmin(D);print('  más bajo',round(((S-c)@ax).min()*100,1),'mm');print('  mínimo',round(D.min()*100,2),'mm en',S[i].round(2));a=(S-c)@ax;r=np.linalg.norm(S-c-a[:,None]*ax,axis=1);
    for lo,hi in((-1.,-.3),(-.3,-.045),(-.045,.1),(.1,.3),(.3,.62)):
        m=(a>lo)&(a<hi);print('  entre',lo*100,hi*100,'mm: radio mínimo',round(r[m].min()*100,1) if m.any() else None)
G=fk(P);p1=yema(G,1)[0];p2=yema(G,2)[0];W=fk({'wrist.R':mu})['wrist.R'];RW=W[:3,:3];wr=B['wrist.R']['h'];Ee=N(B['lowerarm02.R']['h']-wr)
o=dict(c=[round(float(x),5) for x in (ap(W,c)-wr)*.1],u=[round(float(x),4) for x in RW@N(p2-p1)],ce=sal(P,mu),ab=sal(A,mu),e=[round(float(x),4) for x in RW@e])
print('e·antebrazo',round(float((RW@e)@Ee),3),'u·e',round(float((RW@N(p2-p1))@(RW@e)),3));json.dump(o,open('pesas4.json','w'));print(json.dumps(o,separators=(',',':')))
