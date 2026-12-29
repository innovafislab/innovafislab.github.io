# vis_tor.py : cuánto se ve la tuerca (de 0 a 1), con la mano cogiéndola, desde la cámara de partida: apaisado y móvil
from g_tor import *
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
def vis(g,fi=0):
    T=Tor(fi);sc=rs.EmbreeScene();ts=np.concatenate([V[t] for V,t,_,_ in cuerpos(g)]);TriangleMesh(sc,ts.astype(np.float32))
    a,x=np.meshgrid(np.radians(np.arange(0,360,8)),np.linspace(-2,2,4));n=np.stack([0*a,np.cos(a),np.sin(a)],-1).reshape(-1,3);p=np.stack([XT+x,YT+RT*np.cos(a),RT*np.sin(a)],-1).reshape(-1,3)
    # y la cara de la izquierda
    r,b=np.meshgrid(np.linspace(2,5.6,4),np.radians(np.arange(0,360,15)));p2=np.stack([0*r+XT-2.05,YT+r*np.cos(b),r*np.sin(b)],-1).reshape(-1,3);n2=np.tile([-1.,0,0],(len(p2),1));p=np.concatenate([p,p2])@T.R.T;n=np.concatenate([n,n2])@T.R.T;out=[]
    for k in 'ST':
        c=CAMS[k][0];d=c-p;l=np.linalg.norm(d,axis=1);d/=l[:,None];w=(d*n).sum(1);m=w>.05;q=np.asarray(sc.run((p[m]+n[m]*.1).astype(np.float32),d[m].astype(np.float32),output=1)['primID']);out.append(float((w[m]*((q<0)|(q>=len(ts)))).sum()/w[m].sum()))
    return [round(v,2) for v in out]
if __name__=='__main__':
    for f in sys.argv[1:]:
        r=pickle.load(open(f,'rb'))
        for i,b in enumerate(r[:16]):print(f,i,round(b[0],1),b[1:-1],b[-1]['inf']['mu'],vis(b[-1]))
