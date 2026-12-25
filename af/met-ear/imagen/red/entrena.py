# entrena.py A|B 32 16 pasos [día que se aparta para probar] [archivo.json]: la red, con numpy (Adam, pérdida de Huber y algo de ruido en lo que ve, como el de la compresión de las imágenes)
import sys,numpy as np,json,time
from rasgos import DIAS,HO
K=sys.argv[1];H1,H2=int(sys.argv[2]),int(sys.argv[3]);N=int(sys.argv[4]);fuera=sys.argv[5] if len(sys.argv)>5 else '';out=sys.argv[6] if len(sys.argv)>6 else ''
D=[np.load(f'{HO}{K}_{d}.npy') for d in DIAS if d!=fuera];D=np.concatenate(D);V=np.load(f'{HO}{K}_{fuera or DIAS[-1]}.npy')
nf=D.shape[1]-2;mu=D[:,:nf].mean(0);sd=D[:,:nf].std(0)+1e-3;X=((D[:,:nf]-mu)/sd).astype(np.float32);Yt=D[:,nf];Wt=D[:,nf+1];VX=((V[:,:nf]-mu)/sd).astype(np.float32);VY=V[:,nf]
R=np.random.default_rng(3);RU=(np.array([.008,.010,.010,.010]+[.010]*3+[0]*6+[.006,.022,.006,.022,.006,.008,.008,.006] if K=='B' else [.008]*4+[.008]*3+[0]*7+[.02,.006,.016,.010,.006,.016,.006],np.float32)/sd)[None].astype(np.float32);ini=lambda a,b:(R.standard_normal((a,b))*np.sqrt(2/a)).astype(np.float32);P=[ini(nf,H1),np.zeros(H1,np.float32),ini(H1,H2),np.zeros(H2,np.float32),ini(H2,1)*.3,np.full(1,.3,np.float32)];M=[np.zeros_like(p) for p in P];Q=[np.zeros_like(p) for p in P]
def fw(x):a=x@P[0]+P[1];A=np.maximum(a,.02*a);b=A@P[2]+P[3];Bb=np.maximum(b,.02*b);return a,A,b,Bb,(Bb@P[4]+P[5])[:,0]
pred=lambda x:np.concatenate([fw(x[i:i+200000])[4] for i in range(0,len(x),200000)]).clip(0,1)
def inf(t):
    p=pred(VX);e=p-VY;cl=VY<.01;print(t,'rms',round(float(np.sqrt((e**2).mean())),4),'abs',round(float(abs(e).mean()),4),'despejado: media',round(float(p[cl].mean()),4),'p95',round(float(np.percentile(p[cl],95)),3),'nublado sesgo',round(float(e[VY>.6].mean()),4),flush=True)
BS=8192;t0=time.time();EM=[p.copy() for p in P]
for it in range(1,N+1):
    i=R.integers(0,len(X),BS);x=X[i]+(R.standard_normal((BS,nf),np.float32)*RU);y=Yt[i];w=Wt[i];a,A,b,Bb,o=fw(x);r=o-y;r=np.where((y<=0)&(o<0)|(y>=1)&(o>1),0,r);dl=.05;g=(np.clip(r/dl,-1,1)*w/BS)[:,None].astype(np.float32)
    lr=.004*(.5+.5*np.cos(np.pi*it/N))*min(1,it/300)+2e-5;g4=Bb.T@g;g5=g.sum(0);gb=(g@P[4].T)*np.where(b>0,1,.02).astype(np.float32);g2=A.T@gb;g3=gb.sum(0);ga=(gb@P[2].T)*np.where(a>0,1,.02).astype(np.float32);g0=x.T@ga;g1=ga.sum(0)
    for k,gr in enumerate((g0,g1,g2,g3,g4,g5)):
        M[k]=.9*M[k]+.1*gr;Q[k]=.999*Q[k]+.001*gr*gr;P[k]-=lr*(M[k]/(1-.9**it))/(np.sqrt(Q[k]/(1-.999**it))+1e-8)
    if it%(N//5)==0:inf(f'{it} {time.time()-t0:.0f}s')
if out:
    W0=P[0]/sd[:,None];b0=P[1]-(mu/sd)@P[0];json.dump({'n':[nf,H1,H2],'W':[W0.tolist(),P[2].tolist(),P[4].tolist()],'b':[b0.tolist(),P[3].tolist(),P[5].tolist()]},open(out,'w'));print('guardada',out)
