# coge.py : cómo coge la mano algo. La postura y el sitio salen de un ajuste: las yemas, donde deben tocar y mirando hacia lo que cogen; el resto de la mano, fuera de todo (distancias con signo), y la muñeca, cómoda para un brazo que llega de donde se diga
from mano import *
from scipy.optimize import least_squares
from scipy.spatial.transform import Rotation as RO
u=lambda v:np.asarray(v,float)/np.linalg.norm(v)
IB={n:i for i,n in enumerate(HU)}
# punta de cada dedo: el vértice más lejano a lo largo de su última falange
Wf=np.zeros((nv,NB))
for k in range(4):np.add.at(Wf,(np.arange(nv),BO[:,k]),W[:,k])
FIN={}
for f in range(1,6):
    i=IB['f%d3'%f];d=AX[i][2];g=Wf[:,i]>.5;FIN[f]=H[i]+d*((P[g]-H[i])@d).max()
def yema(f,t=.55,a=0.):
    # punto de la piel en la cara de la palma de la última falange, a t (0 a 1) de su largo; a: girado alrededor del dedo (grados; + hacia S)
    i=IB['f%d3'%f];d=AX[i][2];D=AX[i][1];L=(FIN[f]-H[i])@d;S=np.cross(d,D);a=np.radians(a);n=-(np.cos(a)*D+np.sin(a)*S);c=H[i]+t*L*d;g=Wf[:,i]>.5;q=P[g]-c;s=q@d;l=q@np.cross(d,n);h_=q@n;k=(np.abs(s)<2.6)&(np.abs(l)<2.6)&(h_>0);return i,c+n*h_[k].max(),n
CY={}
def yem(M,f,t=.55,a=0.):
    k=(f,t,a)
    if k not in CY:CY[k]=yema(f,t,a)
    i,p,n=CY[k];return M[i,:,:3]@p+M[i,:,3],M[i,:,:3]@n
eje3=lambda M,f:M[IB['f%d3'%f]][:,:3]@AX[IB['f%d3'%f]][2]
# de 13 ángulos (índice 4, pulgar 5, corazón 4) a los 24 de la página: el anular y el meñique siguen al corazón; rm: lo que se recogen de más
def X24(x,mu=(0,0,0),rm=(0,0,0,0,0,0,0,0)):
    a,b,c=x[9],x[11],x[12];q=cl((72-b)/40,0,1);X=np.zeros(24);X[:13]=x[:13];X[13:17]=(a+5*q+1,-3*q,b+13*q+2,c+4*q+1);X[17:21]=(a+6*q+2,-7*q,b+17*q+3,c+5*q+2);X[13:21]+=rm;X[21:24]=mu;return X
P0=np.array([34.,2,34,12, 16,6,0,14,10, 38,-2,38,14]);SG=np.array([20.,6,16,9, 16,14,18,12,14, 14,5,12,8])
LO=np.array([-25.,-11,-6,0,-32,-34,-45,-12,-22,-20,-9,-4,0]);HI=np.array([62.,14,82,42,48,46,55,40,55,70,8,86,46])
# la muñeca que hace falta para que el brazo vaya hacia e (de la muñeca al codo), con la mano en R: doblar y ladear, en grados
def muneca(R,e):
    v=R.T@u(e);th=np.degrees(np.arcsin(np.clip(v[2],-.99,.99)));E0=e0
    # RMU=Rz(l)·Rx(d): primero doblar, luego ladear
    best=None
    r=np.hypot(E0[1],E0[2]);ph=np.degrees(np.arctan2(E0[2],E0[1]));  # e0.y=r cos ph, e0.z=r sin ph ; girado d: y=r cos(ph+d), z=r sin(ph+d)
    s=np.clip(v[2]/r,-1,1);
    for d in(np.degrees(np.arcsin(s))-ph,180-np.degrees(np.arcsin(s))-ph):
        d=(d+180)%360-180;y=r*np.cos(np.radians(ph+d));l=np.degrees(np.arctan2(v[1],v[0])-np.arctan2(y,E0[0]));l=(l+180)%360-180
        if best is None or abs(d)+abs(l)<abs(best[0])+abs(best[1]):best=(d,l)
    return best
SUB=np.arange(0,nb,1) # los puntos en los que se mira si la mano se mete en algo: los de la malla de base
def coloca(X,R,o,I=None):
    M=huesos(X);I=SUB if I is None else I;Z=(W[I][:,:,None,None]*M[BO[I]]).sum(1);V=np.einsum('nij,nj->ni',Z[:,:,:3],P[I])+Z[:,:,3];return V@R.T+o,M
# contactos: [(dedo, t, a, f(p) -> (distancia con signo a la superficie, normal hacia fuera), {'p': punto o None, 'wp':…, 'wn':…})]
def ajusta(cont,sdf,e,R0,o0,x0=P0,rm=(0,)*8,we=1.,holg=.6,wx=.42,f=None,wf=2.,it=80,libre=(),wsdf=.9,mu0=(-14,2),smu=(16,9),wR=0.,wo=0.,mas=None): # mas(R, o): otras condiciones, como el giro del antebrazo (anat.py)
    x0=np.asarray(x0,float);r0=RO.from_matrix(R0)
    no=np.ones(nb,bool)
    for fd,_ in libre: # puntos que pueden tocar: las últimas falanges que agarran
        no&=~((Wf[:nb,IB['f%d3'%fd]]>.35))
    def res(v):
        x=v[:13];R=(RO.from_rotvec(v[13:16])*r0).as_matrix();o=v[16:19];X=X24(x,(0,0,0),rm);V,M=coloca(X,R,o);out=[]
        for fd,t,a,fs,op in cont:
            p,n=yem(M,fd,t,a);p=R@p+o;n=R@n;d,N=fs(p);out+=[(d-op.get('d',0))*op.get('wd',1.6)];out+=[op.get('wn',5.)*(1+n@N)]
            if 'p' in op:
                q=np.asarray(op['p'],float);w=np.asarray(op.get('wp',(.2,.2,.2)),float);out+=list((p-q)*w)
            if 'dir' in op:out+=list(op.get('wdir',3.)*(R@eje3(M,fd)-u(op['dir'])))
        d=sdf(V);k=np.where(no,holg,-1.2);pen=np.clip(k-d,0,None);out+=list(pen*wsdf)
        mu=muneca(R,e);out+=[we*(mu[0]-mu0[0])/smu[0],we*(mu[1]-mu0[1])/smu[1],we*2*max(0,abs(mu[0]+5)-48)/8,we*2*max(0,abs(mu[1])-20)/5]
        out+=list((x-x0)/SG*wx)
        if wR:out+=list(v[13:16]*wR)
        if wo:out+=list((o-o0)*wo)
        if mas:out+=list(mas(R,o))
        return np.array(out)
    v0=np.r_[np.clip(x0,LO+.1,HI-.1),0,0,0,o0];lo=np.r_[LO,-3,-3,-3,np.asarray(o0)-400];hi=np.r_[HI,3,3,3,np.asarray(o0)+400]
    s=least_squares(res,v0,bounds=(lo,hi),max_nfev=it,x_scale=np.r_[np.full(13,10.),.3,.3,.3,20,20,20]);v=s.x;x=v[:13];R=(RO.from_rotvec(v[13:16])*r0).as_matrix();o=v[16:19];mu=muneca(R,e);X=X24(x,(mu[0],mu[1],0),rm);V,M=coloca(X,R,o);d=sdf(V)
    inf=dict(cost=s.cost,mu=np.round(mu,1).tolist(),x=np.round(x).astype(int).tolist(),pen_libre=round(float(d[~no].min()) if (~no).any() else 9,1),pen=round(float(d[no].min()),1),c=[(fd,round(float(fs(R@yem(M,fd,t,a)[0]+o)[0]),1),round(float((R@yem(M,fd,t,a)[1])@fs(R@yem(M,fd,t,a)[0]+o)[1]),2),np.round(R@yem(M,fd,t,a)[0]+o,1).tolist()) for fd,t,a,fs,op in cont])
    return dict(X=X,R=R,o=o,e=u(e),inf=inf,x=x)
# lo mismo, con el anular y el meñique también libres, para que no se metan en la mesa. sr: cuánto se pueden apartar de lo que haría el corazón
def ajusta2(cont,sdf,e,R0,o0,x0=P0,we=1.,holg=.8,wx=.42,it=90,libre=(),wsdf=.9,mu0=(-14,2),smu=(16,9),wR=0.,wo=0.,sr=(16,18,12),rm0=None,wpr=1.2):
    x0=np.asarray(x0,float);r0=RO.from_matrix(R0);no=np.ones(nb,bool);IR=[0,2,3,4,6,7]
    for fd,_ in libre:no&=~((Wf[:nb,IB['f%d3'%fd]]>.35))
    def rm_(z):
        r=np.zeros(8);r[IR]=z;return r
    def res(v):
        x=v[:13];R=(RO.from_rotvec(v[13:16])*r0).as_matrix();o=v[16:19];X=X24(x,(0,0,0),rm_(v[19:25]));V,M=coloca(X,R,o);out=[]
        for fd,t,a,fs,op in cont:
            p,n=yem(M,fd,t,a);p=R@p+o;n=R@n;d,N=fs(p);out+=[(d-op.get('d',0))*op.get('wd',1.6),op.get('wn',5.)*(1+n@N)]
            if 'p' in op:out+=list((p-np.asarray(op['p'],float))*np.asarray(op.get('wp',(.2,.2,.2)),float))
        d=sdf(V);k=np.where(no,holg,-.9);out+=list(np.clip(k-d,0,None)*wsdf);mu=muneca(R,e);out+=[we*(mu[0]-mu0[0])/smu[0],we*(mu[1]-mu0[1])/smu[1],we*2*max(0,abs(mu[0]+5)-42)/8,we*2*max(0,abs(mu[1])-18)/5];out+=list((x-x0)/SG*wx)
        # el anular y el meñique: parecidos al corazón y entre sí, sin doblarse al revés
        z=v[19:25];out+=list(z/np.array(sr*2)*.8);q=X[[15,16,19,20]];out+=list(np.clip(0-q,0,None)*.3)+list(np.clip(q-95,0,None)*.3);out+=[(z[0]-z[3])/14*.8,(z[1]-z[4])/16*.8]
        if wR:out+=list(v[13:16]*wR)
        if wo:out+=list((o-o0)*wo)
        return np.array(out)
    z0=np.zeros(6) if rm0 is None else np.asarray(rm0,float)
    v0=np.r_[np.clip(x0,LO+.1,HI-.1),0,0,0,o0,z0];lo=np.r_[LO,-3,-3,-3,np.asarray(o0)-400,[-60]*6];hi=np.r_[HI,3,3,3,np.asarray(o0)+400,[60]*6]
    s=least_squares(res,v0,bounds=(lo,hi),max_nfev=it,x_scale=np.r_[np.full(13,10.),.3,.3,.3,20,20,20,np.full(6,12.)]);v=s.x;x=v[:13];R=(RO.from_rotvec(v[13:16])*r0).as_matrix();o=v[16:19];mu=muneca(R,e);X=X24(x,(mu[0],mu[1],0),rm_(v[19:25]));V,M=coloca(X,R,o);d=sdf(V)
    inf=dict(cost=s.cost,mu=np.round(mu,1).tolist(),x=np.round(X[:21]).astype(int).tolist(),pen_libre=round(float(d[~no].min()) if (~no).any() else 9,1),pen=round(float(d[no].min()),1),c=[(fd,round(float(fs(R@yem(M,fd,t,a)[0]+o)[0]),1),round(float((R@yem(M,fd,t,a)[1])@fs(R@yem(M,fd,t,a)[0]+o)[1]),2),(R@yem(M,fd,t,a)[0]+o).round(1).tolist()) for fd,t,a,fs,op in cont])
    return dict(X=X,R=R,o=o,e=u(e),inf=inf,x=x,rm=v[19:25])
def cuerpos(g,piel_=True):
    # mallas de la mano, la manga y el puño, para verlas
    X,R,o=g['X'],g['R'],g['o'];V=piel(X)@R.T+o;e,Rb=brazo(X,R);return [(V,TQ,(.86,.66,.54),0),(S0.reshape(-1,3)@Rb.T+o,TS,(.80,.82,.84),0),(C0.reshape(-1,3)@(R@RMU(X[21:24])).T+o,TC,(.35,.36,.40),0)]
# una base de giro: los dedos (y de la mano) hacia f; el dorso (z) lo más cerca posible de b
def base(f,b):
    y=u(f);z=np.asarray(b,float);z=u(z-(z@y)*y);x=np.cross(y,z);return np.stack([x,y,z],1)
# la mano con la pinza (del pulgar al dedo d) hacia p, los dedos hacia f y el centro de la pinza en c
def monta(x,p,f,c,d=2,t=(.5,.5),rm=(0,)*8):
    M=huesos(X24(x,(0,0,0),rm));a,na=yem(M,1,t[0]);b,nb_=yem(M,d,t[1]);q=u(b-a);g=u(eje3(M,1)+eje3(M,d));g=u(g-(g@q)*q);B0=np.stack([q,g,np.cross(q,g)],1);p=u(p);f=np.asarray(f,float);f=u(f-(f@p)*p);B1=np.stack([p,f,np.cross(p,f)],1);R=B1@B0.T;return R,np.asarray(c,float)-R@((a+b)/2),np.linalg.norm(b-a)
