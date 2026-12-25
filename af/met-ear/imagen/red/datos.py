# Los puntos de los que aprenden las dos redes, dentro del disco de Meteosat: lo que ve la red y la opacidad que se sacó allí con calma
from rasgos import *
W=WEB;LL=mips(cv2.imread(W+'luces.webp',cv2.IMREAD_COLOR)[:,:,:1]);LB={k:mips(rd(W+f)) for k,f in(('w','suelo.webp'),('e','suelo-e.webp'),('s','suelo-s.webp'))};print({k:v[0].shape for k,v in LB.items()},LL[0].shape)
R=np.random.default_rng(7)
def toma(L,z,ppg,k,im,T,d,h,n,w=None):   # n puntos al azar de una imagen
    H,Wd=T.shape;j=R.integers(0,H,n);i=R.integers(0,Wd,n);lo=(z[0]+(i+.5)/Wd*(z[1]-z[0])).astype(np.float32);la=(z[3]-(j+.5)/H*(z[3]-z[2])).astype(np.float32);u=((i+.5)/Wd).astype(np.float32);v=((j+.5)/H).astype(np.float32);return i,j,lo,la,u,v
A=[];B=[]
for d in DIAS:
    F=np.load(HO+f'F_{d}.npz');E=np.load(TR+f'{d}/M/eu.npz');P=np.load(TR+f'{d}/M/es.npz')
    for h in range(0,25,3):
        if d=='20260812' and 15<h<21:continue
        S=sol(d,h);k=f'{h:02d}';fa=d=='20260812' and h==9
        def otro(L,z,ppg,sl,f,T,n):
            i,j,lo,la,u,v=toma(None,z,ppg,sl,None,T,d,h,n);c=np.cos(la*G)*np.cos(lo*G);q=c>.30;i,j,lo,la,u,v=[x[q] for x in(i,j,lo,la,u,v)]
            if sl=='w':ub,vb,pp=(lo+180)/360,(90-la)/180,LB['w'][0].shape[1]/360
            else:ub,vb,pp=u,v,ppg
            X=rasA(L,LB[sl],LL,u,v,lo,la,S,ppg,ub,vb,pp);y=T[j,i].astype(np.float32)/255;e=np.degrees(np.arcsin(X[:,8]));cl=np.where((e>-9)&(e<11),2.2,1.)*(.4+.6*np.clip((c[q]-.30)/.25,0,1));A.append(np.c_[X,y,cl])
        if not fa:
            otro(prepA(rd(TR+f'{d}/disco-{k}.png')),(-76,76,-62,62),8,'w','disco',F[k],70000);otro(prepA(rd(TR+f'{d}/eum-{k}.png')),(-30,30,28,62),24,'e','eum',E[k],36000)
        g=cv2.imread(TR+f'{d}/irm-{k}.png',0);n=rd(TR+f'{d}/nat-{k}.jpg');T1,T2=prepB(g,n)
        for hay,m in((1,70000),(0,26000)):
            T=F[k];i,j,lo,la,u,v=toma(None,(-76,76,-62,62),8,'w',None,T,d,h,m);c=np.cos(la*G)*np.cos(lo*G);q=c>.42;i,j,lo,la=[x[q] for x in(i,j,lo,la)];X=rasB(T1,T2,LB['w'],(lo+180)/360,(75-la)/150,lo,la,S,(lo+180)/360,(90-la)/180,LB['w'][0].shape[1]/360,hay);y=T[j,i].astype(np.float32)/255;B.append(np.c_[X,y,np.ones(len(y))])
    for h in range(0,24):
        if d=='20260812' and (15<h<21 or h in(8,9,10)) or d=='20251028' and h==16:continue
        k=f'{h:02d}';S=sol(d,h);L=prepA(rd(TR+f'{d}/esp-{k}.png'));T=P[k];z=(-14,9,32,47);i,j,lo,la,u,v=toma(None,z,64,'s',None,T,d,h,14000);X=rasA(L,LB['s'],LL,u,v,lo,la,S,64,u,v,64);y=T[j,i].astype(np.float32)/255;e=np.degrees(np.arcsin(X[:,8]));A.append(np.c_[X,y,np.where((e>-9)&(e<11),2.2,1.)])
    print(d,sum(len(x) for x in A),sum(len(x) for x in B),flush=True);np.save(HO+f'A_{d}.npy',np.concatenate(A).astype(np.float32));np.save(HO+f'B_{d}.npy',np.concatenate(B).astype(np.float32));A=[];B=[]
