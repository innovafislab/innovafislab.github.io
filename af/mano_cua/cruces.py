# cruces.py: durante todo el movimiento, qué piezas atraviesan la mano o la manga (aristas de la malla contra los triángulos de la escena)
import urllib.request,json,base64,sys,numpy as np
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
def ev(c):
    r=urllib.request.urlopen(urllib.request.Request('http://localhost:8791/ev',data=c.encode()),timeout=900).read().decode();return json.loads(r) if r[0] in'[{' else r.strip()
f=lambda s:np.frombuffer(base64.b64decode(s),np.float32)
D=int(sys.argv[1]) if len(sys.argv)>1 else 1
ev(f"if(MOV)acaba();if(S.pol!==({D}>0?0:1))setPol({D}>0?0:1,1);setPol({D}>0?1:0);MOV.vel=0;window.__draw=false;return 1")
E=ev('return __sc.est');P=ev('return __sc.pol');I=ev('return __idx()');idx=f(I[0]).astype(int).reshape(-1,3);ids=f(I[1]).astype(int).reshape(-1,3)
def esc(T):s=rs.EmbreeScene();TriangleMesh(s,T.reshape(-1,3,3).astype(np.float32));return s
est=f(E[0]);SE=esc(est);nom=np.empty(len(est)//9,object)
for a,n,k in E[1]:nom[int(a):int(a+n)]=k
pol=f(P[0]).reshape(-1,3);npo=np.empty(len(pol)//3,object)
for a,n,k in P[1]:npo[int(a):int(a+n)]=k
ar=lambda i:np.unique(np.sort(np.r_[i[:,[0,1]],i[:,[1,2]],i[:,[2,0]]],1),axis=0)
em,es=ar(idx),ar(ids);es=es[np.random.default_rng(0).permutation(len(es))]
def corta(s,V,e,no):
    a=V[e[:,0]];d=V[e[:,1]]-a;l=np.linalg.norm(d,axis=1);k=l>1e-7;a,d,l=a[k],d[k]/l[k][:,None],l[k];r=s.run(a.astype(np.float32),d.astype(np.float32),output=1);h=(r['primID']>=0)&(r['tfar']<l);p=a[h]+d[h]*r['tfar'][h][:,None];return p,no[r['primID'][h]]
T=[float(x) for x in sys.argv[2].split()] if len(sys.argv)>2 else np.arange(.3,4.05,.075)
for t in T:
    m=ev(f'return __man({t})');Vm,Vs=f(m[0]).reshape(-1,3),f(m[1]).reshape(-1,3);M=np.array(m[2]).reshape(4,4).T;pw=pol@M[:3,:3].T+M[:3,3];SP=esc(pw);o=[]
    for n,V,e in(('mano',Vm,em),('manga',Vs,es)):
        for s,no in((SE,nom),(SP,npo)):
            p,q=corta(s,V,e,no)
            for k in set(q):x=q==k;o.append(f"{n}×{k} {x.sum()} en {np.round(p[x].mean(0),3).tolist()}")
    # y el polarizador contra lo demás
    tr=pw.reshape(-1,3,3);e=np.concatenate([tr[:,[0,1]],tr[:,[1,2]]]).reshape(-1,3);p,q=corta(SE,e,np.arange(len(e)).reshape(-1,2),nom)
    for k in set(q):x=q==k;o.append(f"disco×{k} {x.sum()} en {np.round(p[x].mean(0),3).tolist()}")
    print('%.2f'%t,'mano más baja %.1f mm'%(Vm[:,1].min()*1000),'| '+' | '.join(o) if o else 'limpio',flush=True)
