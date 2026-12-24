from giro import *
# rodar el eje entre las yemas del pulgar y del índice, con la mano de frente: el eje, a lo ancho de los dedos
eE=float(sys.argv[1]);RO=float(sys.argv[2]);out=sys.argv[3];sem=int(sys.argv[4]) if len(sys.argv)>4 else 4
f2=B['finger2-1.R']['h'];f5=B['finger5-1.R']['h'];U=N(f5-f2);U=N(U-(U@Ee)*Ee)
nat=dict(th=[-34,-4,22,-4,16],ix=[40,-4,36,16],mi=[60,-1,56,32],ri=[65,-2,62,34],li=[67,-6,60,34]);t=time.time()
eU=float(sys.argv[5]) if len(sys.argv)>5 else .88
G_=fk(resto(pose(np.array(nat['th']+nat['ix']+nat['mi'],float)),nat));u_=N(yema(G_,2)[0]-yema(G_,1)[0]);e0=U*eU+Ee*eE;e0=N(e0-(e0@u_)*u_);print('u',u_.round(2),'u·Ee',round(u_@Ee,2),'u·palma',round(u_@nP,2),'e0·Ee',round(e0@Ee,2),'e0·U',round(e0@U,2))
ax=(-.006,.006,.0);kw=dict(ax=ax,tres=False,dirs=[(U,eU,16)])
x,c,e,f=resuelve(nat,e0=e0,eE=eE,seeds=sem,weE=20,**kw);print('centro',round(f,2),round(time.time()-t));informe('centro',x,nat,c,e)
G=fk(resto(pose(x),nat));p2=yema(G,2)[0]-c;b1=N(p2-(p2@e)*e);b2=np.cross(e,b1);A=[ang(yema(G,k)[0],c,e,b1,b2) for k in(1,2,3)];print('ángulos',np.round(A),'e·Ee',round(e@Ee,2),'e·U',round(e@U,2),'pulgar-índice',N(yema(G,2)[0]-yema(G,1)[0]).round(2),np.round(x))
r={'k0':x}
for s,n in((-1,'a'),(1,'b')):
    y=x
    for q in(.5,1.):y,_,_,f=resuelve(nat,x0=y,c=c,e=e,an=(b1,b2,[a+s*q*RO for a in A]),seeds=1,pri=x,wn=.25,**kw)
    G=fk(resto(pose(y),nat));print(n,round(f,2),np.round([ang(yema(G,k)[0],c,e,b1,b2)-A[k-1] for k in(1,2,3)]),round(time.time()-t));informe(n,y,nat,c,e);r[n]=y
y,_,_,f=resuelve(nat,x0=x,c=c,e=e,an=(b1,b2,A),abre=.085,seeds=1,wn=.25,**kw);print('abre',round(f,2),round(time.time()-t));informe('abre',y,nat,c,e);r['ab']=y
import pickle;pickle.dump(dict(nat=nat,c=c,e=e,r=r,b1=b1,b2=b2,A=A),open(out,'wb'))
