#!/usr/bin/env python3
# sobresale.py <app>… : piezas pequeñas y finas (marcas de los mandos, rayas, plaquitas) que se salen de la pieza en la que van y se quedan en el aire. Usa la geometría que saca corre.sh
import numpy as np,json,sys,os
D='/home/claude/w/af/f/out'
def dist(P,T): # distancia de cada punto a la malla T (n,3,3)
    T=T[np.linalg.norm(np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]),axis=1)>1e-11];a,b,c=T[:,0],T[:,1],T[:,2];ab=b-a;ac=c-a;n=np.cross(ab,ac);nn=(n*n).sum(1);o=[]
    for p in P:
        ap=p-a;t=(ap*n).sum(1)/nn;q=ap-t[:,None]*n
        d00=(ab*ab).sum(1);d01=(ab*ac).sum(1);d11=(ac*ac).sum(1);d20=(q*ab).sum(1);d21=(q*ac).sum(1);de=np.maximum(d00*d11-d01*d01,1e-26);v=(d11*d20-d01*d21)/de;w=(d00*d21-d01*d20)/de
        ok=(v>=0)&(w>=0)&(v+w<=1);m=np.where(ok,np.abs(t)*np.sqrt(nn),1e9)
        for s,e in((a,ab),(b,c-b),(c,a-c)):
            k=np.clip(((p-s)*e).sum(1)/np.maximum((e*e).sum(1),1e-30),0,1);m=np.minimum(m,np.linalg.norm(p-s-k[:,None]*e,axis=1))
        o.append(m.min())
    return np.array(o)
for app in sys.argv[1:]:
    J=json.load(open(f'{D}/{app}/inicial.json'));F=np.fromfile(f'{D}/{app}/inicial.bin',np.float32) if os.path.exists(f'{D}/{app}/inicial.bin') else None
    L=[];o=0
    o=1 # el número de piezas, y cuatro números delante de cada una
    for p in J:L.append(F[o+4:o+4+p['n']*9].reshape(-1,3,3).astype(float));o+=4+p['n']*9
    A=np.array([p['a'] for p in J]);Z=np.array([p['z'] for p in J]);R=[]
    for i,p in enumerate(J):
        if p['k']==2 or p['h']=='TABLERO':continue
        V=L[i].reshape(-1,3);c=V.mean(0);U,S,W=np.linalg.svd(V-c,full_matrices=False);q=(V-c)@W.T;e=np.ptp(q,0)
        if p['k']==1 or e[0]>.040 or e[0]<.0012 or e[2]>.0011:continue
        near=[j for j in range(len(J)) if j!=i and J[j]['k']==0 and (A[j]<Z[i]+.003).all() and (Z[j]>A[i]-.003).all()]
        if not near:continue
        T=np.concatenate([L[j] for j in near]);lo=V.min(0)-.004;hi=V.max(0)+.004;T=T[(T.max(1)>lo).all(1)&(T.min(1)<hi).all(1)]
        if not len(T):R.append((9,i,c,e));continue
        m=q.min(0);x=np.linspace(m[0],m[0]+e[0],9);P=c+np.outer(x,W[0])+W[1]*(m[1]+e[1]/2)+W[2]*(m[2]+e[2]/2);d=dist(P,T)
        # por dentro de la pieza no sobresale: solo cuenta lo que queda fuera. Aquí basta con lo lejos que está de toda superficie, menos su medio grueso
        g=d.max()-e[2]
        if g>.0004:R.append((g,i,c,e))
    print(f'== {app}: {len(R)}');seen={}
    for g,i,c,e in sorted(R,key=lambda t:-t[0]):
        p=J[i];k=(p.get('h'),p.get('l'),p['mt']);seen[k]=seen.get(k,0)+1
        if seen[k]<=2:print(f"  {g*1000:5.1f} mm  {p.get('h')} {p.get('loc','')} {p['mt']}  tamaño {e[0]*1000:.1f}×{e[1]*1000:.1f}×{e[2]*1000:.2f}  en ({c[0]:.3f},{c[1]:.3f},{c[2]:.3f})")
