# cuerpo.py datos.json: ¿puede una persona hacer esto? Mano izquierda: pronación (0, pulgar arriba; 90, palma hacia abajo), muñeca, codo, y lo deprisa que gira; y qué atraviesa a qué
import json,base64,sys,numpy as np
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
from scipy.spatial.transform import Rotation as Ro
R=json.load(open(sys.argv[1]));f=lambda s:np.frombuffer(base64.b64decode(s),np.float32);n_=lambda v:v/np.linalg.norm(v)
def mn(a,b):
    a=n_(a);b=n_(b);c=np.cross(a,b);s=np.linalg.norm(c);return Ro.identity() if s<1e-9 else Ro.from_rotvec(c/s*np.arctan2(s,a@b))
print('tiempos',{k:round(v,2) for k,v in R['T'].items()});P=None;sp=0;dt=R['L'][1]['t'];o=[]
for r in R['L']:
    M=np.array(r['M']).reshape(4,4).T[:3,:3];e=np.array(r['ez']);mu=np.array(r['mu']);J=np.array(r['j'])@M.T+np.array(r['M'])[12:15];izq=np.linalg.det(M)<0
    ra=J[4]-J[16];u=np.array([0,1,0])-e*e[1];pu=ra-e*(e@ra);a=np.degrees(np.arctan2(np.cross(u,pu)@e,n_(u)@n_(pu)*np.linalg.norm(u)*np.linalg.norm(pu)));a=-a if izq else a
    de=J[8]-mu;palma=np.cross(ra,de)*(1 if izq else -1);flex=np.degrees(np.arccos(np.clip(n_(de)@-e,-1,1)));codo=mu+.26*e
    d=0 if P is None else np.linalg.norm(mu-P[0])/dt;g=0 if P is None else (a-P[1])/dt
    o.append((r['t'],a,np.degrees(r['be'][3]),flex,d,g));P=(mu,a)
    if len(sys.argv)>2 and abs(r['t']/float(sys.argv[2])-round(r['t']/float(sys.argv[2])))<1e-6:print('%.2f pronación %4.0f° | muñeca: %2.0f° respecto a la postura, %2.0f° en total | antebrazo %s | muñeca en %s codo en %s | %.2f m/s, %4.0f°/s'%(r['t'],a,np.degrees(r['be'][3]),flex,e.round(2),mu.round(2),codo.round(2),d,g))
o=np.array(o);print('EN TOTAL: pronación de %.0f a %.0f | muñeca hasta %.0f° | lo más deprisa %.2f m/s, %.0f°/s'%(o[:,1].min(),o[:,1].max(),o[:,3].max(),o[:,4].max(),np.abs(o[:,5]).max()))
idx=f(R['idx']).astype(int).reshape(-1,3);ids=f(R['ids']).astype(int).reshape(-1,3)
def esc(T):s=rs.EmbreeScene();TriangleMesh(s,np.ascontiguousarray(T.reshape(-1,3,3).astype(np.float32)));return s
def noms(r):
    n=np.empty(len(f(r[0]))//9,object)
    for a,k,nm in r[1]:n[int(a):int(a+k)]=nm
    return n
SE=esc(f(R['est'][0]));NE=noms(R['est']);pol=f(R['pol'][0]).reshape(-1,3);NP=noms(R['pol'])
ar=lambda i:np.unique(np.sort(np.r_[i[:,[0,1]],i[:,[1,2]],i[:,[2,0]]],1),axis=0);em,es=ar(idx),ar(ids)
def corta(s,V,e,no):
    a=V[e[:,0]];d=V[e[:,1]]-a;l=np.linalg.norm(d,axis=1);k=l>1e-7;a,d,l=a[k],d[k]/l[k][:,None],l[k];r=s.run(a.astype(np.float32),d.astype(np.float32),output=1);h=(r['primID']>=0)&(r['tfar']<l);p=a[h]+d[h]*r['tfar'][h][:,None];return p,no[r['primID'][h]]
n=len(pol);ep=np.r_[np.stack([np.arange(0,n,3),np.arange(1,n,3)],1),np.stack([np.arange(1,n,3),np.arange(2,n,3)],1)];D={}
for r in R['L']:
    Mp=np.array(r['pol']).reshape(4,4).T;pw=pol@Mp[:3,:3].T+Mp[:3,3];sp_=esc(pw);H=f(r['mano']).reshape(-1,3);S=f(r['manga']).reshape(-1,3)
    for nm,V,e in(('mano',H,em),('manga',S,es),('polarizador',pw,ep)):
        for s,no,q in((SE,NE,''),)+(((sp_,NP,'polarizador '),) if nm!='polarizador' else ()):
            p,k=corta(s,V,e,no)
            for z in set(k):x=k==z;D.setdefault(nm+' × '+q+z,[]).append((r['t'],int(x.sum()),p[x].mean(0).round(3).tolist()))
for k,v in D.items():mx=max(v,key=lambda q:q[1]);print('  %-40s %3d veces, de %.2f a %.2f; lo más, %d en %s a los %.2f'%(k,len(v),v[0][0],v[-1][0],mx[1],mx[2],mx[0]))
