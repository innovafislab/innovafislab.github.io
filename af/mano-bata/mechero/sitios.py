# sitios.py : dónde se dejan el encendedor y la chimenea, para que la mano que coge uno no toque el otro, ni el mechero, ni la balanza
import pickle,sys
from choque import *
from lig5 import Ry,Rx,Wluz,ENB,mun
A=pickle.load(open('agarres.pkl','rb'));u=lambda v:np.asarray(v,float)/np.linalg.norm(v)
def pose(g,W,p,e): # la mano y la manga con la pieza girada W y puesta en p
    R=W@g['R'];o=W@g['o']+p;X=g['X'].copy();X[21:23]=mun(R[None],e)[0];V=piel(X)@R.T+o;_,Rb=brazo(X,R);return V,np.concatenate([S0.reshape(-1,3)@Rb.T+o,C0.reshape(-1,3)@(R@RMU(X[21:24])).T+o]),X[21:23].round(0)
ELM=u((.516,.438,.736));ELZ=u((.766,.407,.498));EC=u((.623,.342,.704))
def cilv(V,c,r,y0,y1):d=np.hypot(V[:,0]-c[0],V[:,2]-c[1])-r;h=np.maximum(y0-V[:,1],V[:,1]-y1);return (np.minimum(np.maximum(d,h),0)+np.hypot(np.maximum(d,0),np.maximum(h,0))).min()
def mech(V,q):
    P=V-[q[0],0,q[1]];return min(sdf.base(P).min(),sdf.rueda(P).min(),sdf.cil(P,11,26,54.6).min())
import sdf
def prueba(esc,q,L,H,psi=-80.,ver=True):
    R,G=carga(esc);LS=['otro','motor','medidor','oscil','balanza','crono'];lej=lambda p:(p[:,1]<330)&(p[:,0]>-330)&(p[:,0]<560)&(p[:,2]>-190)&(p[:,2]<520);est=Cosa(np.concatenate([malla(G[k]) for k in LS if k in G]),1.6,lej)
    W=Ry(np.radians(psi))@Rx(np.pi/2);p=np.array([L[0],6.0,L[1]]);out={}
    for n in('c','a'):
        V,M,mu=pose(A['lig'][n],W,p,ELM);Z=np.concatenate([V,M]);out['coger encendedor '+n]=dict(mu=mu.tolist(),mechero=round(mech(Z,q),1),chimenea=round(cilv(Z,H,24.8,0,78),1),montaje=round(est.d(Z,40).min(),1),mesa=round(Z[:,1].min(),1),izq=round(V[:,0].min()),delante=round(V[:,2].max()))
    # prender
    a=np.radians(-30);W2,d=Wluz(a,1.5);W2=W2@Ry(np.radians(-75));p2=np.array([q[0],57.2,q[1]])+d*5.5-W2@ENB;V,M,mu=pose(A['lig']['c'],W2,p2,ELZ);Z=np.concatenate([V,M]);out['prender']=dict(mu=mu.tolist(),mechero=round(mech(Z,q),1),chimenea=round(cilv(Z,H,24.8,0,78),1),montaje=round(est.d(Z,40).min(),1))
    # la chimenea, en su sitio de la mesa: el agarre está en los ejes del mechero con la base en y=0, y su borde de abajo en 26 (aquí, en la mesa)
    for n in('c','a'):
        g=A['chi'][n];V,M,mu=pose(g,np.eye(3),np.array([H[0],-26.0+.2,H[1]]),EC);Z=np.concatenate([V,M]);le=mallaE_(W,p);out['dejar chimenea '+n]=dict(mu=mu.tolist(),mechero=round(mech(Z,q),1),encendedor=round(cKDTree(le).query(Z)[0].min(),1),montaje=round(est.d(Z,40).min(),1),mesa=round(Z[:,1].min(),1))
    a=np.linspace(0,2*np.pi,60);cy=np.concatenate([np.stack([H[0]+24.8*np.cos(a),np.full(60,y),H[1]+24.8*np.sin(a)],1) for y in(.5,20,40,60,78)]);out['chimenea en la mesa']=round(est.d(cy,40).min(),1),'del encendedor',round(cKDTree(mallaE_(W,p)).query(cy)[0].min(),1)
    if ver:
        print(esc,q,L,H)
        for k,v in out.items():print('  ',k,v)
    return out
def mallaE_(W,p):
    x,y,z=np.meshgrid(np.linspace(-12.2,12.2,9),np.linspace(0,75,26),[-5.7,5.7]);return np.stack([x.ravel(),y.ravel(),z.ravel()],1)@W.T+p
if __name__=='__main__':
    # GEN está en la base del encendedor: L es dónde queda ese extremo; el otro, 75 mm a la izquierda
    pass
