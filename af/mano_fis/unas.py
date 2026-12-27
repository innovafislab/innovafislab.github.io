# unas.py : las uñas y la piel que las rodea. Las de la malla son una placa plana, a ras: aquí cada una se hace de nuevo, con su curvatura, su grosor y su borde libre, metida bajo los pliegues de piel de los lados y con la cutícula encima. Son piezas rígidas que van con la última falange
# Coordenadas en cada dedo, en mm: x, a lo ancho, por el arco; y, hacia la punta; r, distancia al eje del dedo
import bpy,numpy as np,cv2,sys
from scipy import sparse
from scipy.sparse.linalg import spsolve
from mathutils.bvhtree import BVHTree
from mathutils import Vector
from mv import *
sst=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(v,float)-a)/(b-a),0,1))
EPX=17                                                               # píxeles por milímetro en la imagen
# por dedo: r0, radio del arco; W, medio ancho de la uña; yc, la cutícula; ye, el borde libre; y1, dónde acaban los pliegues de los lados; Xm, medio ancho del parche; yp, hasta dónde llega hacia el nudillo
UN={1:dict(r0=8.4,W=6.1,yc=-7.2,ye=6.3,y1=4.6,Xm=10.6,gi=11),2:dict(r0=6.6,W=5.0,yc=-5.3,ye=6.35,y1=4.7,Xm=8.9,gi=0),3:dict(r0=7.0,W=5.3,yc=-5.7,ye=6.55,y1=4.9,Xm=9.2,gi=0),4:dict(r0=6.6,W=5.05,yc=-5.4,ye=6.45,y1=4.8,Xm=8.9,gi=0),5:dict(r0=5.6,W=4.05,yc=-4.3,ye=5.3,y1=3.9,Xm=7.7,gi=0)}
for u in UN.values():u['yp']=u['yc']-5.4;u['Y1']=u['ye']+.9
def marco(m,f):
    # origen, en la superficie de la uña; a, a lo ancho; d, hacia la punta; n, hacia fuera
    u=m.unas[f];n0=N(u['n']);d=m.ax[f][2][0];s=m.isl==u['k'];V=m.V[np.unique(m.F[s])];Vt=np.linalg.svd(V-V.mean(0))[2];d=Vt[0]*np.sign(Vt[0]@d)
    F=m.F[s];fn=np.cross(m.V[F[:,2]]-m.V[F[:,0]],m.V[F[:,3]]-m.V[F[:,1]]);fn*=np.sign(fn.sum(0)@n0);top=(fn@n0)/(np.linalg.norm(fn,axis=1)+1e-15)>.45;n=N(fn[top].sum(0));n=N(n-d*(n@d));g=np.radians(UN[f]['gi']);n=N(np.cos(g)*n+np.sin(g)*np.cross(d,n));return dict(c=m.V[np.unique(F[top])].mean(0)*1,a=N(np.cross(d,n)),d=d,n=n)
class Sup:
    "la superficie que se dibuja, un paso de Catmull-Clark, con sus triángulos, normales y sitio en la imagen"
    def __init__(s,m,S,V,uv=None):
        nV,nf=len(m.V),len(m.F);H=np.vstack([m.F[:,[j,(j+1)%4]] for j in range(4)]);_,inv=np.unique(np.sort(H,1),axis=0,return_inverse=True);FE=inv.ravel().reshape(4,nf).T;s.X=S@V
        Q=np.concatenate([np.stack([m.F[:,j],nV+nf+FE[:,j],nV+np.arange(nf),nV+nf+FE[:,(j+3)%4]],1) for j in range(4)]);s.isl=np.tile(m.isl,4);nq=len(Q)
        cr=np.cross(s.X[Q[:,2]]-s.X[Q[:,0]],s.X[Q[:,3]]-s.X[Q[:,1]]);s.N=np.zeros_like(s.X);[np.add.at(s.N,Q[:,j],cr) for j in range(4)];ce=s.X.mean(0);sg=np.sign(((s.X[Q].mean(1)-ce)*cr).sum());s.N*=sg;s.N/=np.linalg.norm(s.N,axis=1)[:,None]+1e-15
        s.T=np.vstack([Q[:,[0,1,2]],Q[:,[0,2,3]]]);s.isl=np.r_[s.isl,s.isl];s.bv=BVHTree.FromPolygons([Vector(x) for x in s.X],s.T.tolist())
        if uv is not None:
            q=np.concatenate([np.stack([uv[:,j],(uv[:,j]+uv[:,(j+1)%4])/2,uv.mean(1),(uv[:,j]+uv[:,(j+3)%4])/2],1) for j in range(4)]);s.U=np.vstack([q[:,[0,1,2]],q[:,[0,2,3]]])
    def rayos(s,M,r0,x,y):
        # desde fuera hacia el eje del dedo; r en mm (nan si no da), triángulo, normal y sitio en la imagen
        x,y=np.asarray(x,float),np.asarray(y,float);r=np.full(x.shape,np.nan);t=np.full(x.shape,-1);n=np.zeros(x.shape+(3,));w=np.zeros(x.shape+(2,));O=M['c']-M['n']*r0*1e-3
        for i in np.ndindex(x.shape):
            p=x[i]/r0;q=np.sin(p)*M['a']+np.cos(p)*M['n'];o=O+y[i]*1e-3*M['d'];h=s.bv.ray_cast(Vector(o+q*.018),Vector(-q),.0175)
            if h[0] is None:continue
            P=np.array(h[0]);r[i]=(P-o)@q*1e3;k=t[i]=h[2];A,B,C=s.X[s.T[k]];v0,v1,v2=B-A,C-A,P-A;d00,d01,d11,d20,d21=v0@v0,v0@v1,v1@v1,v2@v0,v2@v1;de=d00*d11-d01*d01
            if de<1e-24:continue
            b=(d11*d20-d01*d21)/de;c=(d00*d21-d01*d20)/de;g=np.array([1-b-c,b,c]);z=g@s.N[s.T[k]];n[i]=z/np.linalg.norm(z)
            if hasattr(s,'U'):w[i]=g@s.U[k]
        return r,t,n,w
def rellena(R,k,bi=True):
    "rellena R donde k, con la superficie más lisa que casa con lo de alrededor"
    h,w=R.shape;i=np.arange(h*w).reshape(h,w);D=lambda a,b:sparse.coo_matrix((np.r_[np.ones(a.size),-np.ones(a.size)],(np.r_[np.arange(a.size)]*1 if False else np.tile(np.arange(a.size),2),np.r_[a.ravel(),b.ravel()])),(a.size,h*w)).tocsr()
    A=sparse.vstack([D(i[:,1:],i[:,:-1]),D(i[1:],i[:-1])]);L=(A.T@A).tocsr();B=(L@L if bi else L).tocsr();u=k.ravel();z=np.nan_to_num(R).ravel().copy();z[u]=spsolve(B[u][:,u].tocsc(),-B[u][:,~u]@z[~u]);return z.reshape(h,w)
class Una:
    def __init__(s,m,S,f,uv):
        s.f=f;s.__dict__.update(UN[f]);s.M=marco(m,f);s.m,s.S=m,S;s.s0=Sup(m,S,m.V,uv)
        # mapa de la superficie original, cada 0,25 mm
        s.gx=np.arange(-s.r0*1.75,s.r0*1.75+.01,.25);s.gy=np.arange(s.yp-2.5,s.ye+1.6,.25);X,Y=np.meshgrid(s.gx,s.gy);r,t,n,w=s.s0.rayos(s.M,s.r0,X,Y);vi=(t>=0)&(s.s0.isl[t]>0)
        s.uv0,s.t0,s.vieja,s.X,s.Y=w,t,vi,X,Y
        # la línea del medio de la uña de antes
        j=np.abs(s.gx)<.8;ry=np.array([np.nanmean(np.where(vi[i][j],r[i][j],np.nan)) if vi[i][j].any() else np.nan for i in range(len(s.gy))]);k=np.isfinite(ry)&(s.gy<s.ye-.8);s.cm=np.polyfit(s.gy[k],ry[k],2)
        no=~np.isfinite(r)|(r<s.r0*.30);k=cv2.dilate(vi.astype(np.uint8),np.ones((5,5),np.uint8))>0;k|=no;s.R=rellena(np.where(no,0,r),k)
        yy=np.linspace(s.yc+1,2.,24);c=[np.median(s.medio(yy)-s.ref(q*(s.W+.6),yy)+.50) for q in(-1,1)];e=np.clip(np.mean(c),.95,1.45);s.cb=[np.clip(.5*q+.5*e,.90,1.55) for q in c]
    def _in(s,A,x,y):return cv2.remap(A.astype(np.float32),((np.asarray(x,np.float32)-s.gx[0])/.25).reshape(-1,1).astype(np.float32),((np.asarray(y,np.float32)-s.gy[0])/.25).reshape(-1,1).astype(np.float32),cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).reshape(np.shape(x))
    def ref(s,x,y):x,y=np.broadcast_arrays(np.asarray(x,float),np.asarray(y,float));return s._in(s.R,x,y)
    def medio(s,y):return np.polyval(s.cm,np.clip(y,s.yc-2,s.ye))+(np.asarray(y)-np.clip(y,s.yc-2,s.ye))*np.polyval(np.polyder(s.cm),s.ye)
    def placa(s,x,y):
        x,y=np.broadcast_arrays(np.asarray(x,float),np.asarray(y,float));return s.medio(y)-np.where(x<0,*s.cb)*np.abs(x/s.W)**2.2
    def ancho(s,y):
        L=s.W*1.02;t=np.clip((s.yc+L-np.asarray(y,float))/L,0,1);return s.W*(1-t**2.35)**(1/2.35)*(1+.015*sst(s.yc+L,s.ye-3.5,y)-.085*sst(s.ye-3.6,s.ye+.6,y))
    def contorno(s,n):
        "de la esquina izquierda, por la cutícula, a la derecha: puntos y normales hacia fuera"
        t=np.linspace(0,1,400);y=s.yc+(s.y1-s.yc)*t**1.9;w=s.ancho(y);P=np.vstack([np.c_[-w[::-1],y[::-1]],np.c_[w,y][1:]]);l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];q=np.linspace(0,l[-1],n);C=np.c_[np.interp(q,l,P[:,0]),np.interp(q,l,P[:,1])]
        g=np.gradient(np.c_[np.interp(np.linspace(0,l[-1],1500),l,P[:,0]),np.interp(np.linspace(0,l[-1],1500),l,P[:,1])],axis=0);g=cv2.GaussianBlur(g,(1,0),0,sigmaX=1,sigmaY=22) if False else np.stack([np.convolve(np.pad(g[:,i],60,mode='edge'),np.hanning(121)/np.hanning(121).sum(),'valid') for i in(0,1)],1);T_=np.c_[np.interp(q,np.linspace(0,l[-1],1500),g[:,0]),np.interp(q,np.linspace(0,l[-1],1500),g[:,1])];T_/=np.linalg.norm(T_,axis=1)[:,None];return C,np.c_[-T_[:,1],T_[:,0]]*-1
    def dist(s,x,y):
        "distancia al contorno (positiva, fuera)"
        C,_=s.contorno(400);q=np.stack([np.asarray(x,float),np.asarray(y,float)],-1).reshape(-1,2);d=np.sqrt(((q[:,None]-C[None])**2).sum(-1).min(1)).reshape(np.shape(x));den=(np.abs(x)<s.ancho(np.maximum(y,s.yc)))&(np.asarray(y)>s.yc);return np.where(den,-d,d)
    def xyr(s,V):q=V-(s.M['c']-s.M['n']*s.r0*1e-3);a,n=q@s.M['a']*1e3,q@s.M['n']*1e3;return np.arctan2(a,n)*s.r0,q@s.M['d']*1e3,np.hypot(a,n)
    def punto(s,x,y,r):p=np.asarray(x)/s.r0;return s.M['c']-s.M['n']*s.r0*1e-3+(np.asarray(r)[...,None]*(np.sin(p)[...,None]*s.M['a']+np.cos(p)[...,None]*s.M['n'])+np.asarray(y)[...,None]*s.M['d'])*1e-3
    def hunde(s,V):
        "lo que se aparta la malla de antes para dejarles sitio (metros, por punto)"
        x,y,r=s.xyr(V);D=np.zeros_like(V);k=(r<s.r0*1.9)&(np.abs(x)<s.r0*2.4)&(y>s.yp-3)&(y<s.ye+3)&(((V-s.M['c'])@s.M['n'])>-s.r0*1.25e-3);i=np.where(k)[0];v=s.dist(x[i],y[i]);isl=np.zeros(len(V),bool);isl[np.unique(s.m.F[s.m.isl==s.m.unas[s.f]['k']])]=True
        pr=sst(-2.,-4.5,y[i]-s.yc-3)*0+sst(s.yc+3.5,s.yc-.5,y[i]);am=1-sst(.7,2.0+1.5*pr,v);am*=1-sst(s.y1-4.6,s.y1-2.3,y[i]);rn=r[i]-1.35*am-.26*(1-sst(2.2+1.0*pr,3.7+1.5*pr,v))*(1-sst(s.y1-3.4,s.y1-.6,y[i]))
        q=isl[i];ym=s.ye-1.5;yn=np.where(q,np.minimum(y[i],ym+.25*np.clip(y[i]-ym,0,2)),y[i]);rn[q]=np.minimum(r[i][q],s.placa(np.clip(x[i][q],-s.W,s.W),yn[q])-(1.35-.80*sst(s.y1-2.5,s.y1-.3,yn[q])));c_=~q&(y[i]>s.y1-1.5)&(y[i]<s.ye+.3)&(np.abs(x[i])<s.ancho(y[i])-.25);rn[c_]=np.minimum(rn[c_],s.placa(np.clip(x[i][c_],-s.W,s.W),y[i][c_])-.50);p=x[i]/s.r0;D[i]=((rn-r[i])*1e-3)[:,None]*(np.sin(p)[:,None]*s.M['a']+np.cos(p)[:,None]*s.M['n'])+((yn-y[i])*1e-3)[:,None]*s.M['d'];return D
    def pliegue(s,s1,nu=43):
        "la piel de alrededor: tira que nace bajo la uña, monta sobre ella y se apoya en el dedo. s1: la superficie ya hundida"
        C,m=s.contorno(nu);pr=sst(s.yc+4.2,s.yc-.2,C[:,1]);pr=pr;u=np.linspace(0,1,nu);fin=sst(0,.075,np.minimum(u,1-u));V=np.array([-.62,-.46,-.32,-.20,-.09,.03,.14,.29,.50,.80,1.20,1.70,2.30,3.00,3.70]);nv=len(V);fv=.92+.52*pr;mu=np.minimum(u,1-u);ex=.42+.58*sst(0,.17,mu);f2=.30+.70*sst(0,.24,mu);XY=np.zeros((nu,nv,2));R=np.zeros((nu,nv));ruido=lambda k,a:a*np.array([np.sin(2.1*k+i*.9+s.f*1.7)*.6+np.sin(5.3*k+i*2.3+s.f)*.4 for i in range(nu)])
        for j,v0 in enumerate(V):
            v=v0*(fv*ex if v0>.3 else np.ones(nu) if v0>0 else .15+.85*sst(.0,.075,mu));P=C+m*(v+ruido(1.,.05)*(abs(v0)<.4))[:,None];XY[:,j]=P;x,y=P[:,0],P[:,1];pl=s.placa(x,y);rf=s.ref(x,y)
            la=np.interp(v0,[-.62,-.46,-.32,-.20,-.09,.03,.14,.29,.50,.80,1.2],[-.95,-.70,-.42,-.08,.14,.27,.36,.42,.45,.45,.45]);cu=np.interp(v0,[-.62,-.46,-.32,-.20,-.09,.03,.14,.29,.50,.80,1.2],[-.50,-.18,.012,.040,.085,.15,.21,.27,.32,.36,.40])
            e=np.where(la>0,la*f2,la)*(1-pr)+cu*pr;h=(.30*f2*np.exp(-((v-.75)/.85)**2))*(1-pr)+.16*np.exp(-((v-1.0)/1.2)**2)*pr;t=sst(.10,1.45,v);r=(pl+e)*(1-t)+(rf+h)*t;R[:,j]=r
        # por las puntas, se mete en la piel
        r1=s1.rayos(s.M,s.r0,XY[:,:,0],XY[:,:,1]);rr=s.ref(XY[:,:,0],XY[:,:,1]);z=np.where(np.isfinite(r1[0])&(np.abs(r1[0]-rr)<.40),r1[0],rr)
        for j,v0 in enumerate(V):
            k=sst(2.2,3.6,v0);R[:,j]=R[:,j]*(1-k)+(z[:,j]-.05)*k
        return dict(XY=XY,R=R,V=V,pr=pr,z=z,n1=r1[2])
    def lamina(s,ns=17,nt=17):
        "la uña: su cara de arriba, el canto del borde libre y un trozo de la de abajo"
        S_=np.sin(np.linspace(-1,1,ns-2)*np.pi/2*.94)/np.sin(np.pi/2*.94);S_=np.r_[-1,S_,1];t=np.linspace(0,1,nt);y=s.yc-.9+(s.ye-s.yc+.9)*(1-(1-t)**1.25);XY=np.zeros((ns,nt+3,2));R=np.zeros((ns,nt+3));fin=s.ye-(1.75+.18*np.sin(s.f*2.1))*np.abs(S_)**3.4+.05*np.sin(S_*5+s.f)
        for j in range(nt):
            o=.85*(1-sst(s.y1-4.4,s.y1-1.9,y[j]));w=(s.ancho(max(y[j],s.yc+s.W*.75))+o);x=S_*w;yy=np.where(y[j]>s.ye-3.2,s.ye-3.2+(y[j]-s.ye+3.2)*(fin-s.ye+3.2)/3.2,y[j]);XY[:,j]=np.c_[x,yy];R[:,j]=s.placa(x,yy)
        # canto redondeado y vuelta por debajo
        for q,(dy,dr) in enumerate(((.07,-.09),(.03,-.30),(-1.3,-.42))):
            XY[:,nt+q]=XY[:,nt-1]+np.c_[np.zeros(ns),np.full(ns,dy)];R[:,nt+q]=R[:,nt-1]+dr
        for i,k in((0,1),(ns-1,ns-2)):R[i]=R[k]-.30;XY[i]=XY[k]+[(-.03 if i==0 else .03),0]
        return dict(XY=XY,R=R,S=S_,nt=nt)
def base(u,c8,g8):
    "la piel que ya había, vista en las coordenadas del dedo: color (0 a 1), relieve y dónde vale"
    x=np.arange(-u.Xm,u.Xm,1/EPX)+.5/EPX;y=np.arange(u.yp,u.Y1,1/EPX)+.5/EPX;h,w=len(y),len(x);X,Y=np.meshgrid(x[::2],y[::2]);r,t,n,uv=u.s0.rayos(u.M,u.r0,X,Y);va=(t>=0)&(u.s0.isl[t]==0)&np.isfinite(r);S_=np.nan_to_num(uv).astype(np.float32)
    C=cv2.remap(c8.astype(np.float32)[...,::-1]/255,S_[...,0],S_[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);G=cv2.remap(g8.astype(np.float32)/255-.5,S_[...,0],S_[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    return dict(x=x,y=y,C=C,G=G,va=va)
def ruido(rs,h,w,sx,sy):
    "ruido suave de media 0 y desviación 1; sx, sy: tamaño de sus manchas, en píxeles"
    a=rs.randn(h+8,w+8).astype(np.float32);k=cv2.GaussianBlur(a,(0,0),sigmaX=max(sx,.3),sigmaY=max(sy,.3),borderType=cv2.BORDER_REFLECT)[4:-4,4:-4];return (k-k.mean())/(k.std()+1e-9)
# por dedo: lúnula (alto, mm), largo del borde libre, manchas blancas (x, y, ancho, alto, cuánto)
DET={1:dict(lu=3.3,fe=.95,man=[(1.9,1.4,.30,.22,.30)]),2:dict(lu=1.9,fe=.78,man=[]),3:dict(lu=1.7,fe=.88,man=[(1.1,2.6,.34,.10,.25)]),4:dict(lu=1.1,fe=.72,man=[]),5:dict(lu=.6,fe=.68,man=[])}
def pinta(u,b,gr,cr):
    """la imagen de la uña y de la piel que la rodea: color (sRGB, 0 a 1) y relieve (mm). gr, cr: relieve (mm) y color, con la media quitada, de un trozo de piel del dorso de la mano, para la que falta"""
    x,y=b['x'],b['y'];h,w=len(y),len(x);X,Y=np.meshgrid(x,y);rs=np.random.RandomState(40+u.f);dt=DET[u.f];S=lambda a:cv2.resize(a.astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC);R=lambda sx,sy=None:ruido(rs,h,w,sx*EPX,(sx if sy is None else sy)*EPX)
    va=cv2.erode(b['va'].astype(np.uint8),np.ones((5,5),np.uint8))>0;C=np.dstack([rellena(cv2.GaussianBlur(np.where(b['va'],b['C'][...,i],0),(0,0),2.2)/np.maximum(cv2.GaussianBlur(b['va'].astype(np.float32),(0,0),2.2),1e-3),~va,False) for i in range(3)]);C=np.where(va[...,None],b['C'],C);C=S(C)
    d=u.dist(X[::2,::2],Y[::2,::2]);d=S(d);C0=cv2.GaussianBlur(C,(0,0),1.6*EPX)
    # piel: de cerca de la uña, de un tono más parejo; y su grano, de una piel de verdad
    k=1-sst(1.0,3.4,d);C=C*(1-.6*k[...,None])+C0*.6*k[...,None];g=gr[:h,:w];C*=1+cr[:h,:w]*1.0
    pr=sst(u.yc+3.2,u.yc-.4,Y);ang=np.arctan2(Y-(u.yc+u.W),X)*u.W                     # a lo largo del contorno
    n1,n2,n3=R(.55),R(.18),R(1.6);z=g*(.35+.65*sst(6.5,1.5,d))+S(b['G'])*.54
    # piel del pliegue: arrugas a lo largo del borde, que se cruzan con otras más finas
    v=d+.10*n1+.03*n2;ar=0
    for v0,s,a in((.62,.085,.034),(1.02,.07,.026),(1.50,.10,.040),(2.05,.08,.026),(2.75,.11,.036)):
        q=v0+.16*np.sin(ang*.62+v0*5+u.f)+.05*n1;ar=ar-a*np.exp(-((v-q)/s)**2)*np.clip(.55+.75*np.sin(ang*.9+v0*9+u.f*2)+.35*n3,0,1.2)
    z+=.50*ar*(.35+.65*pr)*sst(.25,.55,d)*(1-sst(3.4,4.6,d));z+=.010*np.sin(ang*13+3*n1)*np.exp(-((d-.75)/.55)**2)*(.4+.6*pr)
    ro=np.exp(-((d-.55)/.75)**2)*(d>0);C*=1-ro[...,None]*np.array([.012,.070,.070])*(1+.35*n1[...,None]);C*=1-np.exp(-(np.maximum(d,0)/.16)**1.4)[...,None]*np.array([.030,.085,.090])*(1-.55*pr[...,None])
    # pellejito seco en la orilla de la cutícula
    se=.40*np.exp(-((d-.10)/.09)**2)*pr*np.clip(.35+.8*n2+.4*n1,0,1);C=C*(1-.38*se[...,None])+np.array([.90,.79,.73])*.38*se[...,None];z+=.022*se
    # ---------------- la uña
    D=-d;yf=u.ye-(1.75+.18*np.sin(u.f*2.1))*np.minimum(np.abs(X/(u.W*.92)),1)**3.4+.05*np.sin(X/u.W*5+u.f);fe=dt['fe']*(1+.16*np.sin(X*.8+u.f*1.9)+.08*np.sin(X*2.1+u.f))+.42*sst(.55,1.,np.abs(X)/u.W);f0=yf-fe+.075*R(.40,.40)+.035*n2
    es=.36*(.6*R(.055,2.6)+.5*R(.13,4.)+.35*R(.35,6.))                                             # estrías, a lo largo
    man=R(1.2,1.7);U=np.zeros((h,w,3))+np.array([.884,.690,.632]);U*=1+np.array([.010,.030,.034])*man[...,None]+np.array([.013,.016,.016])*es[...,None]
    U*=1-(sst(-1.5,u.ye-1.5,Y)*.9)[...,None]*np.array([.0,.030,.040]);U+=(np.exp(-(X/(u.W*.55))**2)*np.exp(-((Y+.5)/3.5)**2))[...,None]*np.array([.012,.018,.020])
    L=dt['lu'];q=((X-.15*u.W)/(u.W*.74))**2+((Y-u.yc+.35)/(L+.35))**2;lu=(1-sst(.62,1.12,q+.05*n1))*min(1,L/1.6);U=U*(1-.52*lu[...,None])+np.array([.905,.795,.745])*.52*lu[...,None]
    bn=np.exp(-((Y-f0+.32)/.26)**2);U*=1-bn[...,None]*np.array([.035,.115,.125])                 # la banda más oscura, antes del borde
    fr=sst(-.10,.16,Y-f0);U=U*(1-.90*fr[...,None])+(np.array([.865,.812,.742])*(1+.026*es[...,None]+.03*man[...,None])+np.array([.030,.036,.040])*sst(.15,.8,Y-f0)[...,None])*.90*fr[...,None]
    su=np.exp(-((Y-f0-.05)/.10)**2)*np.clip(.15+.55*R(.5,.4)+.7*sst(.55,.95,np.abs(X)/u.W),0,1);U*=1-su[...,None]*np.array([.12,.16,.19])           # lo que se queda debajo del borde
    for mx,my,a,b_,q in dt['man']:t=q*np.exp(-(((X-mx+.05*n1)/a)**2+((Y-my+.05*n2)/b_)**2)**1.4);U=U*(1-t[...,None])+np.array([.955,.885,.850])*t[...,None]
    # película de la cutícula: blanquecina, de borde roto
    pe=pr*(1-sst(.02,.30,D-.34-.16*n1-.07*n2-.10*np.sin(ang*1.7+u.f)));U=U*(1-.22*pe[...,None])+np.array([.905,.785,.725])*.22*pe[...,None];U*=1-(np.exp(-((D-.36-.16*n1-.07*n2-.10*np.sin(ang*1.7+u.f))/.055)**2)*pr*.10)[...,None]
    # junto a los pliegues, solo algo más rosada y apenas más oscura: con más sombra parecía una uña con el contorno pintado (el profesor, 27 dic 2026)
    U*=1-((np.exp(-(np.maximum(D,0)/.30)**1.2)*.105+.055*np.exp(-(np.maximum(D,0)/1.0)**1.3))*(1-sst(u.y1-.6,u.y1+1.,Y)*.75)*(1-.45*pr))[...,None]*np.array([.42,1.00,.96])
    zu=.0060*es+.0018*R(.05,.9)+.007*R(1.1,2.4)+.0055*np.sin(Y*2.3+.5*np.sin(X*.7)+u.f)*(.5+.5*np.sin(Y*.8+1))+.020*pe+.004*R(.09,.09)
    for _ in range(3):                                                                            # rayitas
        a,c=rs.uniform(-.9,.9),rs.uniform(-u.W*.7,u.W*.7);yy=rs.uniform(u.yc+2,u.ye-1);l=rs.uniform(.6,2.2);t=(X-c)*np.cos(a)+(Y-yy)*np.sin(a);m=-(X-c)*np.sin(a)+(Y-yy)*np.cos(a);q=np.exp(-(m/.028)**2)*(1-sst(l*.4,l*.5,np.abs(t)));zu-=.010*q;U*=1+.03*q[...,None]
    zu-=.016*np.exp(-((Y-f0)/.10)**2);i=sst(-.035,.035,D)[...,None]
    return np.clip(C*(1-i)+U*i,0,1),(z*(1-i[...,0])+zu*i[...,0])
def ajusta(s1,P):
    "las dos puntas de la tira quedan bajo la piel, y su orilla de fuera, justo a ras"
    P=P.copy()
    def m(p,h):
        q,n,i,D_=s1.bv.find_nearest(Vector(p));k=s1.T[i];A,B,C=s1.X[k];w=np.linalg.lstsq(np.stack([A,B,C],1),np.array(q),rcond=None)[0];nn=w@s1.N[k];nn/=np.linalg.norm(nn);return np.array(q)+nn*h*1e-3
    for i,k in((0,1.),(1,.72),(2,.34),(3,.08)):
        for l in(i,-1-i):
            for j in range(P.shape[1]):P[l,j]=P[l,j]*(1-k)+m(P[l,j],-.15)*k
    for i in range(P.shape[0]):P[i,-1]=m(P[i,-1],-.05)
    return P
def grano(a):
    "un trozo de piel del dorso de la mano, a la escala de la imagen de las uñas: relieve (mm) y color, sin su media"
    e=EPX/7.25;g=a['g8'][620:800,650:860].astype(np.float32)/255-.5;g-=cv2.GaussianBlur(g,(0,0),9);c=a['c8'][620:800,650:860,::-1].astype(np.float32)/255;c=c/cv2.GaussianBlur(c,(0,0),9)-1;z=lambda q:cv2.resize(q,None,fx=e,fy=e,interpolation=cv2.INTER_CUBIC);return z(g)*.54*.8,z(c)*.8
SIT={1:(1836,8),2:(1864,356),3:(1860,672),4:(1864,998),5:(1310,1096)};AW2=2208;GUN=.15      # dónde va cada una en la imagen; GUN: mm de relieve, de negro a blanco
def piezas(u,s1,da):
    "puntos (mm, en el sistema de la uña), normales, sitio en la imagen, datos (uña, aspereza, finura, -) y triángulos. da: aspereza y finura de la piel que ya había, por punto"
    p=u.pliegue(s1);P=ajusta(s1,u.punto(p['XY'][...,0],p['XY'][...,1],p['R']));l=u.lamina();L=u.punto(l['XY'][...,0],l['XY'][...,1],l['R']);M=np.stack([u.M['a'],u.M['d'],u.M['n']],1);N1=normales(P);N1*=np.sign((N1[:,8]@u.M['n']).sum());N2=normales(L);N2*=np.sign((N2[:,5]@u.M['n']).sum())
    # la orilla de la tira lleva la normal de la piel en la que se apoya
    def nb(q):
        w,n,i,_=s1.bv.find_nearest(Vector(q));k=s1.T[i];A,B,C=s1.X[k];g=np.linalg.lstsq(np.stack([A,B,C],1),np.array(w),rcond=None)[0];n=g@s1.N[k];return n/np.linalg.norm(n)
    DA=np.zeros(P.shape[:2]+(2,))
    for i in range(P.shape[0]):
        for j in range(P.shape[1]):
            w,n,t_,_=s1.bv.find_nearest(Vector(P[i,j]));k=s1.T[t_];g=np.clip(np.linalg.lstsq(np.stack(list(s1.X[k]),1),np.array(w),rcond=None)[0],0,1);DA[i,j]=g@da[k]/max(g.sum(),1e-9)
        for j,k in((-1,1.),(-2,.85),(-3,.35)):n=N1[i,j]*(1-k)+nb(P[i,j])*k;N1[i,j]=n/np.linalg.norm(n)
    sx,sy=SIT[u.f];uv=lambda x,y:np.stack([sx+(x+u.Xm)*EPX,sy+(y-u.yp)*EPX],-1);XY=p['XY'].copy();C,m=u.contorno(P.shape[0])
    for j,v in enumerate(p['V']):
        if v<.10:XY[:,j]=C+m*.10
    a1=np.zeros(P.shape[:2]+(4,));a1[...,0]=.5-(.5-np.interp(p['V'],[-.32,-.05,.20,.6],[.28,.36,.47,.5]))[None]*(1-.70*p['pr'])[:,None];
    ce=(1-sst(.5,1.8,p['V']))[None];a1[...,1]=DA[...,0]*(1-ce*.5)+.62*ce*.5;a1[...,2]=DA[...,1]*(1-ce*.35)+.35*ce*.35
    X2=l['XY'].copy();X2[:,l['nt']:,1]=np.minimum(X2[:,l['nt']:,1],u.ye+.35);a2=np.zeros(L.shape[:2]+(4,));a2[...,0]=1;a2[...,1]=np.interp(np.arange(L.shape[1]),[0,2,5,l['nt']-3,l['nt']-1,L.shape[1]],[.9,.75,.35,.35,.8,1]);a2[...,2]=.3
    q=lambda A,B:np.concatenate([A.reshape(-1,A.shape[-1]),B.reshape(-1,B.shape[-1])]);W=q(P,L);T=np.r_[rejas(*P.shape[:2]),rejas(*L.shape[:2],o=P.shape[0]*P.shape[1])].reshape(-1,3);NN=q(N1,N2)
    f=np.cross(W[T[:,1]]-W[T[:,0]],W[T[:,2]]-W[T[:,0]]);k=(f*NN[T].mean(1)).sum(1)<0;T[k]=T[k][:,::-1]
    return dict(P=((W-u.M['c'])@M)*1e3,N=NN@M,U=np.r_[uv(XY[...,0],XY[...,1]).reshape(-1,2),uv(X2[...,0],X2[...,1]).reshape(-1,2)],F=q(a1,a2),T=T)
def rejas(nu,nv,o=0):
    I=[]
    for i in range(nu-1):
        for j in range(nv-1):a=o+i*nv+j;b=a+nv;I+=[a,b,a+1,a+1,b,b+1]
    return np.array(I)
def normales(P):
    "de una rejilla de puntos (nu, nv, 3)"
    a=np.gradient(P,axis=0);b=np.gradient(P,axis=1);n=np.cross(a,b);return n/(np.linalg.norm(n,axis=-1,keepdims=True)+1e-15)
if __name__=='__main__':
    import expo;from atlas import coloca
    m=expo.C;uv,_=coloca(m);U=[Una(m,expo.S,f,uv) for f in range(1,6)];V1=m.V+sum(u.hunde(m.V) for u in U);s1=Sup(m,expo.S,V1,uv);o=dict(v=s1.X,t=s1.T,isl=s1.isl)
    for u in U:
        f=u.f;p=u.pliegue(s1);l=u.lamina();P=ajusta(s1,u.punto(p['XY'][...,0],p['XY'][...,1],p['R']));L=u.punto(l['XY'][...,0],l['XY'][...,1],l['R']);N1=normales(P);N1*=np.sign((N1[:,8]@u.M['n']).sum());N2=normales(L);N2*=np.sign((N2[:,5]@u.M['n']).sum())
        o.update({f'P{f}':P,f'L{f}':L,f'c{f}':u.M['c'],f'n{f}':u.M['n'],f'd{f}':u.M['d'],f'a{f}':u.M['a']})
        # lo de antes, ¿asoma? distancia de la malla hundida a la tira y a la uña
        a=p['R']-p['z'];r1=s1.rayos(u.M,u.r0,l['XY'][...,0],l['XY'][...,1])[0];b=l['R']-r1;print(f,'tira sobre lo hundido: min %.2f (filas 4-10)'%np.nanmin(a[4:-4,4:11]),'· uña sobre lo hundido: min %.2f'%np.nanmin(b[2:-2,2:l['nt']]))
    np.savez('/tmp/un.npz',**o)
