# asoma.py datos.json: ¿asoma la piel del antebrazo por la tela de su propia manga?
import json,base64,sys,numpy as np
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
R=json.load(open(sys.argv[1]));f=lambda s:np.frombuffer(base64.b64decode(s),np.float32);ids=f(R['ids']).astype(int).reshape(-1,3);n_=lambda v:v/np.linalg.norm(v)
for h,n in((0,'der'),(1,'izq')):
    o=[]
    for r in R['L']:
        x=r['h'][h]
        if not x or not r.get('pi') or not r['pi'][h]:continue
        V,S=f(r['pi'][h][0]).reshape(-1,3),f(r['pi'][h][1]).reshape(-1,3);e=n_(np.array(x['ez']));mu=np.array(x['mu']);z=(V-mu)@e;k=(z>.046)&(z<.2);V=V[k];z=z[k];A=mu+np.outer(z,e);d=V-A;l=np.linalg.norm(d,axis=1);d/=l[:,None]
        s=rs.EmbreeScene();TriangleMesh(s,np.ascontiguousarray(S[ids].astype(np.float32)));q=s.run(A.astype(np.float32),d.astype(np.float32),output=1);m=(q['primID']>=0)&(q['tfar']<l)
        o.append((r['t'],x['st'],x['f'],int(m.sum()),float(((l-q['tfar'])[m].max() if m.any() else 0)*1000),float(z[m].min() if m.any() else 0),float(z[m].max() if m.any() else 0)))
    b=[q for q in o if q[3]];print(n,'instantes',len(o),'| asoma en',len(b));[print('  %.2f %s f %.2f: %d puntos, hasta %.1f mm, de %.3f a %.3f'%q) for q in b[::max(1,len(b)//12)]]
