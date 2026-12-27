# escena.py: el montaje de la práctica (exportado de la página con /tmp/exp.js) en milímetros, como nube de puntos con su normal: 'fijo' (motor, placa, mechero, aparatos), 'GSO' (la escala), 'GFR' (el freno), T0 y T1 (los tornillos)
import json,base64,numpy as np
from scipy.spatial import cKDTree
def lee(f='/tmp/geo/esc.json'):
    O=json.loads(open(f).read().strip().split('\nCONS')[0]);R={}
    for o in O:
        if not o['vis']:continue
        P=np.frombuffer(base64.b64decode(o['P']),np.float32).reshape(-1,3).astype(float)*1000;I=np.frombuffer(base64.b64decode(o['I']),np.uint32).reshape(-1,3).astype(int)
        if len(I)==0 or o['id'].startswith('rt'):continue
        n='fijo' if o['n'] in('fijo','humedo','GV') else 'GFR' if o['n'] in('GFR','GMG','GTU') else o['n']
        if o['id'] in('canto','mueble'):continue
        R.setdefault(n,[]).append((P,I,o['id']))
    return R
def muestra(L,h=1.6,seed=1):
    # puntos repartidos por las caras, uno cada h mm más o menos, con su normal
    rg=np.random.default_rng(seed);A=[];N=[];Q=[]
    for P,I,et in L:
        a,b,c=P[I[:,0]],P[I[:,1]],P[I[:,2]];n=np.cross(b-a,c-a);s=np.linalg.norm(n,axis=1);k=s>1e-9;a,b,c,n,s=a[k],b[k],c[k],n[k],s[k];n=n/s[:,None];m=np.floor(s/2/h**2+rg.random(len(s))).astype(int);i=np.repeat(np.arange(len(s)),m);u=rg.random((len(i),2));f=u.sum(1)>1;u[f]=1-u[f];A.append(a[i]+(b-a)[i]*u[:,:1]+(c-a)[i]*u[:,1:]);N.append(n[i]);Q.append(np.full(len(i),et or '-',dtype='U12'))
    return np.concatenate(A),np.concatenate(N),np.concatenate(Q)
if __name__=='__main__':
    R=lee();o={}
    for k,L in R.items():
        p,n,q=muestra(L,1.6 if k=='fijo' else 1.);o[k+'_q']=q;print(k,len(p),p.min(0).round(1),p.max(0).round(1));o[k+'_p']=p.astype(np.float32);o[k+'_n']=n.astype(np.float32)
    np.savez('/home/claude/w/hand/sti/nube.npz',**o)
