# escena.py: el montaje de Stefan-Boltzmann (sacado de la página con exp.js) como nubes de puntos en mm, con su clase (1: aparatos; 0: cables y clavijas), y los marcos de lo que se coge
import json,base64,numpy as np
G_='/tmp/geo/'
def lee(f):
    d=json.loads(open(G_+'ste_%s.json'%f).read().strip().split('\nCONS')[0]);L=[]
    for o in d['O']:
        P=np.frombuffer(base64.b64decode(o['P']),np.float32).reshape(-1,3).astype(float)*1000;I=np.frombuffer(base64.b64decode(o['I']),np.uint32).reshape(-1,3).astype(int)
        if len(I)==0:continue
        L.append((o['n'],o['id'],P,I))
    return {k:np.array(v).reshape(4,4).T for k,v in d['F'].items()},L,d['A']
def muestra(L,h=3.,seed=1):
    rg=np.random.default_rng(seed);A=[];C=[];M=[]
    for n,et,P,I in L:
        if n=='otro' or et.startswith('rt'):continue # la mesa y las letras
        a,b,c=P[I[:,0]],P[I[:,1]],P[I[:,2]];s=np.linalg.norm(np.cross(b-a,c-a),axis=1);k=s>1e-9;a,b,c,s=a[k],b[k],c[k],s[k];m=np.floor(s/2/h**2+rg.random(len(s))).astype(int);i=np.repeat(np.arange(len(s)),m);u=rg.random((len(i),2));f=u.sum(1)>1;u[f]=1-u[f];A.append(a[i]+(b-a)[i]*u[:,:1]+(c-a)[i]*u[:,1:]);C.append(np.full(len(i),0 if n=='cab' or n.startswith('cla_') else 1));M.append(np.full(len(i),n,dtype='U8'))
    A,C,M=map(np.concatenate,(A,C,M));k=np.round(A/3.5).astype(int);_,ix=np.unique(np.c_[k,C],axis=0,return_index=True);return A[ix],C[ix],M[ix]
if __name__=='__main__':
    for K in 'ST':
        o={}
        for p in '01':
            F,L,an=lee(K+p);A,C,M=muestra(L);o['P'+p]=A.astype(np.float32);o['C'+p]=C.astype(np.int8);o['M'+p]=M;print(K+p,len(A),A.min(0).round(),A.max(0).round(),int((C==0).sum()))
        for k,v in F.items():o['F_'+k]=v
        o['an']=np.array(an['an']);np.savez('/home/claude/w/hand/ste/nube_%s.npz'%K,**o)
