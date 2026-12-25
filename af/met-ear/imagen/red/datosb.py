# más puntos para la red del mundo: fuera del disco, con el mapa que se hizo con la térmica y VIIRS; pesan menos, porque ahí las nubes bajas no están justo en su sitio
from rasgos import *
W=WEB;LB=mips(rd(W+'suelo.webp'));R=np.random.default_rng(11)
for d in DIAS:
    B=[]
    for h in range(0,25,3):
        k=f'{h:02d}';S=sol(d,h);T1,T2=prepB(cv2.imread(TR+f'{d}/irm-{k}.png',0),rd(TR+f'{d}/nat-{k}.jpg'));M=np.load(TR+f'{d}/M/m{k}.npy').astype(np.float32)
        for hay,m in((1,60000),(0,24000)):
            j=R.integers(120,1320,m);i=R.integers(0,2880,m);lo=(-180+(i+.5)/8).astype(np.float32);la=(90-(j+.5)/8).astype(np.float32);c=np.cos(la*G)*np.cos(lo*G);q=(c<.42)&(R.random(m)<np.maximum(np.cos(la*G),.35));j,i,lo,la=[x[q] for x in(j,i,lo,la)];X=rasB(T1,T2,LB,(lo+180)/360,(75-la)/150,lo,la,S,(lo+180)/360,(90-la)/180,12,hay);B.append(np.c_[X,M[j,i],.30+.5*ss(np.abs(la),45,60)])
    B=np.concatenate(B).astype(np.float32);np.save(HO+f'B_{d}.npy',np.concatenate([np.load(HO+f'B_{d}.npy'),B]));print(d,len(B),flush=True)
