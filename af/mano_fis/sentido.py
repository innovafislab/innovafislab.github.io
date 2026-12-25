import bpy,json,base64,numpy as np
from expo import *
t=open(DEST+'fis_mano2_max.js').read();o=json.loads(t[t.index('{'):t.rindex('}')+1]);b=lambda s,T:np.frombuffer(base64.b64decode(s),T)
ce=b(o['ce'],np.int16).reshape(-1,3)*1e-5;mv=b(o['mv'],np.uint16);P={'ce':ce}
for k in('ab','ga','gb'):P[k]=ce.copy();P[k][mv]=b(o[k],np.int16).reshape(-1,3)*1e-5
d=cilx(.0096,-.0059,.0059);W=C.W
for f in(1,2):
    s=(W[:,3*f]>.7)&(d(P['ce'])<.0012);r=P['ce'][s]*[0,1,1];D=(P['gb']-P['ga'])[s];w=np.cross(r,D)[:,0].mean()/ (np.linalg.norm(r,axis=1)**2).mean();print('dedo',f,'puntos',s.sum(),'giro alrededor de +x de s=-1 a s=1: %.0f grados'%np.degrees(w),'contacto en ángulo',np.degrees(np.arctan2(r[:,2].mean(),r[:,1].mean())).round())
O=pickle.load(open('posturas.pkl','rb'))['maxwell'];B=marcoN(O['ce']['e'],O['ce']['Ee']);c=O['ce']['c']
for k in('ga','ce','gb'):
    q=O[k];Gk=M.fk(q['p'])
    for f,t in((1,.6),(2,.6)):
        y=post.yema(f,t);x=(piel(Gk,y['p'][None],y['w'][None])[0]-c)@B;d=(post.ap(Gk,f'f{f}-3',y['d']))@B;n=(post.ap(Gk,f'f{f}-3',y['n']))@B;print(k,f,'yema (y,z) mm',(x[1:]*1000).round(1),'hacia la punta',d.round(2),'normal',n.round(2))
