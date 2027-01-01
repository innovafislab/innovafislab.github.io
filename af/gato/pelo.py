# pelo.py: el pelo del gato, de atigrado y peinado (t = 0) a de punta (t = 1). Uso: python pelo.py salida.npz t [densidad]
import numpy as np,sys
from scipy.ndimage import map_coordinates
from scipy.spatial import cKDTree
sys.path.insert(0,'/home/claude/w/gato/py')
from forma import *
S='/home/claude/w/gato/';sal,t=sys.argv[1],float(sys.argv[2]);DE=float(sys.argv[3]) if len(sys.argv)>3 else 1.
M=np.load(S+'malla.npz');rg=np.random.default_rng(5);ss=lambda a,b,x:(lambda s:s*s*(3-2*s))(np.clip((x-a)/(b-a),0,1));u=lambda v:v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
# distancia a la piel y su normal, de las rejillas
G=[(M['V%d'%k],M['a%d'%k],float(M['h%d'%k])) for k in(1,2)];GR=[np.gradient(V,h) for V,_,h in G]
def sobre(p):
    d=np.empty(len(p),np.float32);n=np.empty_like(p);a=p[:,1]>-6.;a&=p[:,1]<5.
    for k,m in((0,a),(1,~a)):
        V,o,h=G[k];c=((p[m]-o)/h).T;d[m]=map_coordinates(V,c,order=1,mode='nearest')
        for j in range(3):n[m,j]=map_coordinates(GR[k][j],c,order=1,mode='nearest')
    return d,u(n)
# ruido suave, de baja frecuencia
def ru(p,f,k=0):return (np.sin(p[:,0]*f+1.3*k+1.7*np.sin(p[:,1]*f*.7+k))+np.sin(p[:,1]*f*1.13+2.1*k+1.3*np.sin(p[:,2]*f*.8+p[:,0]*f*.5))+np.sin(p[:,2]*f*.9+p[:,0]*f*.6+.7*k))/3
# ---------- de qué color es cada sitio
def poli(x,y,L):
    d=np.full(len(x),9.)
    for a,b in zip(L[:-1],L[1:]):
        a=np.array(a);b=np.array(b);e=b-a;q=np.clip(((x-a[0])*e[0]+(y-a[1])*e[1])/(e@e),0,1);d=np.minimum(d,np.hypot(x-a[0]-q*e[0],y-a[1]-q*e[1]))
    return d
RAYAS=[([(.40,1.50),(.47,2.5),(.60,3.7),(.72,4.9)],.17),([(1.22,1.72),(1.28,2.7),(1.38,3.7),(1.40,4.9)],.20),([(.40,1.50),(.80,2.00),(1.22,1.72)],.12),([(1.22,1.72),(1.95,1.72),(2.75,1.92)],.14),([(0,2.3),(0,4.9)],.13),([(2.60,1.80),(2.60,2.6),(2.45,3.5)],.15),
 ([(3.02,.34),(3.7,.06),(4.5,-.55),(5.4,-1.5)],.19),([(2.15,-1.42),(3.1,-1.62),(4.2,-2.35),(5.2,-3.2)],.17),([(2.3,-3.45),(3.3,-3.95),(4.6,-4.4)],.22)]
C=dict(par=((.13,.098,.070),(.47,.345,.215)),ray=((.050,.038,.030),(.030,.022,.018)),cre=((.50,.41,.31),(.80,.68,.52)),bla=((.74,.70,.64),(.93,.90,.86)),nar=((.27,.165,.09),(.58,.37,.205)))
C={k:np.array(v) for k,v in C.items()}
def color(p):
    q=p+np.stack([ru(p,2.1,1),ru(p,2.3,2),0*p[:,0]],1)*.10;x=np.abs(q[:,0]);y=q[:,1];n=len(p);c=np.repeat(C['par'][None],n,0)
    def pon(k,w):nonlocal c;w=np.clip(w,0,1)[:,None,None];c=c*(1-w)+C[k][None]*w
    el=lambda cx,cy,rx,ry,b=.35:ss(1+b,1-b,np.hypot((x-cx)/rx,(y-cy)/ry))
    cab=ss(-5.5,-4.2,y)
    pon('nar',ss(.80,.35,x)*ss(1.3,.3,y)*ss(-2.4,-1.5,y)*.85);pon('nar',el(1.6,.4,2.0,1.4)*.25*cab)
    pon('cre',el(1.75,1.14,1.05,.34)*.80*cab);pon('cre',el(1.95,-1.22,1.5,.42)*.85*cab);pon('cre',el(.98,-.75,.34,.55)*.7*cab);pon('cre',el(3.1,-2.9,1.9,.85)*.75*cab)
    pon('bla',el(.78,-2.72,1.12,.72,.30)*cab);pon('bla',ss(1.75,1.0,x)*ss(-2.9,-3.25,y)*cab)
    cu=1-cab;pon('cre',cu*ss(3.4,1.6,x)*ss(-13.5,-9.,y)*.9);pon('bla',cu*ss(2.4,.9,x)*ss(-13.,-8.5,y))
    m=np.zeros(n)
    for L,w in RAYAS:m=np.maximum(m,ss(w*1.45,w*.55,poli(x,y,L))*cab)
    pad=np.zeros(n)
    for a,b in((1.02,-2.38),(1.40,-2.46),(1.74,-2.62),(.98,-2.66),(1.38,-2.80),(1.70,-2.98)):pad=np.maximum(pad,ss(.085,.03,np.hypot(x-a,y-b)))
    m=np.maximum(m,pad*.75)
    # collares, barras de las patas y rayas de los costados
    z=p[:,2];k=ru(p,.9,4)*.5;co=lambda y0,w,x0:ss(w*1.4,w*.6,np.abs(y-y0-.05*x*x+k*.6))*ss(x0-.5,x0+.6,x)*cu
    m=np.maximum(m,np.maximum(co(-7.9,.36,1.5),co(-10.9,.40,2.0)));pa=ss(3.9,3.3,x)*ss(-14.5,-16.,y)
    for y0 in(-15.8,-17.9,-20.0,-21.9):m=np.maximum(m,ss(.52,.16,np.abs(y-y0+.16*(x-2.1)**2-k*.75-.28*np.sign(p[:,0])))*pa*np.clip(.62+.75*ru(p,1.5,9+y0),0,.85))
    m=np.maximum(m,ss(.35,.75,np.sin((y*.9+x*.55+z*.12)*2.1+k*1.6))*ss(3.2,4.2,x)*cu*.9*(1-pa))
    pon('ray',m);pon('cre',ss(-24.0,-24.8,y)*.75);return c,m
# ---------- hacia dónde va peinado y cuánto mide
CN=np.array([0,-1.75,1.75])
def peinado(p,n):
    s=np.sign(p[:,0]);x=np.abs(p[:,0]);y=p[:,1];F=u(p-CN);F[:,1]-=.42*ss(1.2,3.5,x)*ss(1.,-2.,y);F[:,2]-=.25
    B=np.stack([.16*p[:,0]*ss(-9,-5,y)+.05*p[:,0],-np.ones(len(p)),0*y],1);w=ss(-4.0,-6.2,y)[:,None];F=u(F)*(1-w)+u(B)*w;F+=np.stack([ru(p,1.7,7),ru(p,1.9,8),0*y],1)*.16;return u(F-(F*n).sum(1,keepdims=True)*n)
def largo(p):
    x=np.abs(p[:,0]);y=p[:,1];r=np.linalg.norm(p-CN,axis=1);L=.26+.20*ss(.6,2.2,r)+.55*ss(2.2,6.5,r);L+=1.55*np.exp(-(((x-3.7)/1.6)**2+((y+1.9)/1.9)**2))+.35*ss(2.4,4.2,y)+.75*np.exp(-(((x-3.6)/1.2)**2+((y-.9)/1.0)**2))
    q=p.copy();q[:,0]=x;h,tt=hueco(q);L=np.where((tt>-.6)&(h<1.2),L*(.34+.66*np.clip(h/1.2,0,1)),L);w=ss(-3.9,-6.,y);B=2.3+.9*ss(3.2,1.2,x)*ss(-14.,-8.,y);pa=ss(-15.,-17.,y)*ss(3.9,3.2,x);B=B*(1-pa)+1.05*pa;B*=1-.45*ss(-23.,-25.,y);return L*(1-w)+B*w
K=9
# cuánto taparía a la oreja el pelo de ese sitio, si creciera
def tapa(p):x=np.abs(p[:,0]);return ss(1.0,1.9,x)*ss(1.0,2.0,p[:,1])*ss(5.6,4.6,x)
def raices(v,f,N,peso,sem):
    r=np.random.default_rng(sem);A=v[f];a=np.linalg.norm(np.cross(A[:,1]-A[:,0],A[:,2]-A[:,0]),axis=1)*peso(A.mean(1));i=r.choice(len(f),N,p=a/a.sum());b=r.random((2,N));m=b.sum(0)>1;b[:,m]=1-b[:,m];return A[i,0]+(A[i,1]-A[i,0])*b[0][:,None]+(A[i,2]-A[i,0])*b[1][:,None]
def crece(R,N,F,L,ca,sem,rizo=.10,cae=.0,mech=42,tie=.55,lev=(.80,.16),ex=.50,te=1.):
    # R, raíz; N, normal; F, hacia dónde va peinado; L, largo. Devuelve los puntos
    r=np.random.default_rng(sem);n=len(R);f1=r.normal(0,1,(n,3));f2=r.random(n);g=r.choice(n,max(4,n//mech),replace=False);gi=cKDTree(R[g]).query(R)[1];g=g[gi];mm=r.normal(0,1,(len(np.unique(g)),3));_,inv=np.unique(g,return_inverse=True);mm=mm[inv]
    tau=ss(0,1,np.clip(t*1.55-.55*(.55*f2+.45*r.random(n)[g]),0,1))*te;p=R-N*.03;P=[p.copy()];lm=(.74+.52*r.random(inv.max()+1))[inv];ds=L/K*(1+ex*tau)*(1-tau+tau*lm);dP=u(N*.95+u(R-np.where(R[:,1:2]>-5,np.array([[0,-.3,-3.6]]),np.array([[0,-13.,-7.]])))*.42+f1*.10+mm*.17)
    for k in range(K):
        s=(k+.5)/K;h,nn=(sobre(p) if ca else (np.full(n,.2),N));Fk=u(F-(F*nn).sum(1,keepdims=True)*nn);a=lev[0]*(1-s)**1.6+lev[1];a=a-np.clip((h-.05-L*(.06+.20*s))*3.,0,.6)
        d0=u(Fk+nn*a[:,None]+f1*rizo*(.5+s)+mm*rizo*.9);d1=u(dP+np.array([0,-cae*s,0])+f1*.05*s);w=(tau*(1.15-.15*s))[:,None];d=u(d0*(1-np.clip(w,0,1))+d1*np.clip(w,0,1));p=p+d*ds[:,None]
        if ca:h,nn=sobre(p);p=p+nn*np.maximum(.012+.05*s*np.minimum(L,1.)-h,0)[:,None]
        P.append(p.copy())
    P=np.array(P);s=np.linspace(0,1,K+1)[:,None,None];cl=(tie+(.80-tie)*tau[None,:,None])*ss(.10,1.,s)*(.6+.4*f2)[None,:,None];rl=(L[g]/L)[None,:,None];P=P*(1-cl)+(P[:,g]+(R-R[g])[None]*(1-.75*s))*cl;return P.transpose(1,0,2)
TO=dict(p=[],c=[],r=[])
def mete(P,c,ra):TO['p'].append(P.astype(np.float32));TO['c'].append(c.astype(np.float32));s=np.linspace(0,1,K+1);TO['r'].append((ra[:,None]*np.clip(1.1-.95*s**2.2,.06,1)[None]).astype(np.float32))
def tinte(c,m,sem):
    r=np.random.default_rng(sem);n=len(c);k=(.78+.44*r.random((n,1)));a,b=c[:,0]*k,c[:,1]*k;q=(r.random(n)<.16*(1-m))[:,None];b=np.where(q,b*.42,b);q=(r.random(n)<.10*(1-m))[:,None];b=np.where(q,np.minimum(b*1.35,.95),b);return np.concatenate([a,b],1)
# la cabeza y el cuerpo
for v,f,N,ten,sem in((M['v1'],M['f1'],int(190000*DE),lambda c:(c[:,1]>-6.1)*(1+1.3*ss(4.,1.5,np.linalg.norm(c-CN,axis=1))),1),(M['v2'],M['f2'],int(150000*DE),lambda c:c[:,1]<=-6.0,2)):
    R=raices(v,f,N,ten,sem);_,n=sobre(R);q=R.copy();q[:,0]=np.abs(q[:,0]);h,tt=hueco(q);yb=-3.14-.30*np.sin(np.clip(q[:,0]/1.35,0,1)*np.pi*.62);bo=(q[:,0]<1.38)&(np.abs(q[:,1]-yb)<.055)&(q[:,2]>-.9);ok=(n[:,2]>-.45)&~((tt>0)&(h<.03))&(nariz(R)>.035)&~bo;R,n=R[ok],n[ok];F=peinado(R,n);L=largo(R)*rg.uniform(.72,1.12,len(R));c,m=color(R);P=crece(R,n,F,L,True,sem+10,ex=(.50-(.75-.9*np.random.default_rng(70+sem).random(len(R))**6)*ss(1.6,3.6,R[:,1]))*(1-tapa(R))-.45*tapa(R));mete(P,tinte(c,m,sem+20),.0046*(.75+.5*rg.random(len(R)))*(1-.25*ss(1.,.3,L)));print('pelos',len(R),L.min(),L.max())
# las orejas: por detrás y en el borde, corto; por dentro, mechones largos y claros desde el borde de dentro
for s in(1,-1):
    N=int(16000*DE);uu=np.sign(rg.random(N)-.5)*(1-.16*rg.random(N)**1.5);vv=rg.random(N)**.9*.985;ro=rg.random(N)<.0;q=np.array([s,1,1.]);e=.02
    R=oreja(uu,vv)*q;tu=u(oreja(np.clip(uu+e,-1,1),vv)*q-oreja(np.clip(uu-e,-1,1),vv)*q);tv=u(oreja(uu,np.clip(vv+e,0,1))*q-oreja(uu,np.clip(vv-e,0,1))*q);nn=u(np.cross(tu,tv));nn*=np.sign(nn[:,2:3]+1e-9);fu=u(tu*np.sign(uu)[:,None])
    F=u(tv*.9+fu*.55);c=np.repeat(C['par'][None],N,0);w=ss(.55,.95,vv)[:,None,None]*.8;c=c*(1-w)+C['ray'][None]*w;k=ss(.5,.0,vv)[:,None,None]*(uu<0)[:,None,None]*.7;c=c*(1-k)+C['cre'][None]*k;L=.42*rg.uniform(.7,1.3,N)*(1+.9*ss(.35,0,vv));mete(crece(R,u(nn*.35+fu*.65),F,L,False,31+s,mech=14,tie=.35,te=.45),tinte(c,w[:,0,0],32+s),np.full(N,.0045))
    N=int(13000*DE);uu=-1+.95*rg.random(N)**1.7;vv=.02+.66*rg.random(N)**1.2;R=oreja(uu,vv)*q;F=u(np.stack([s*(.55+.5*rg.random(N)),.95-.2*rg.random(N),.45+0*uu],1));c=np.repeat(C['bla'][None]*.93,N,0);L=(2.7-1.6*vv)*rg.uniform(.55,1.15,N);mete(crece(R,u(F+np.array([0,0,1.])),F,L,False,41+s,mech=60,tie=.72,rizo=.06,lev=(.3,.10),te=.25),tinte(c,np.ones(N),42+s),np.full(N,.0042))
    N=int(26000*DE);uu=rg.uniform(-1,1,N);vv=rg.random(N)**.8*.97;R=oreja(uu,vv)*q;e=.02;tu=u(oreja(np.clip(uu+e,-1,1),vv)*q-oreja(np.clip(uu-e,-1,1),vv)*q);tv=u(oreja(uu,np.clip(vv+e,0,1))*q-oreja(uu,np.clip(vv-e,0,1))*q);nn=u(np.cross(tu,tv));nn*=np.sign(nn[:,2:3]+1e-9);F=u(tv*.9-tu*.60*np.sign(uu)[:,None]);c=np.repeat((C['par'][None]*.35+C['cre'][None]*.65),N,0)*(.50+.50*np.abs(uu)**1.3)[:,None,None];L=(.34+.50*np.abs(uu)**2)*rg.uniform(.6,1.3,N);mete(crece(R,nn,F,L,False,51+s,mech=14,tie=.35,te=.30),tinte(c,np.zeros(N),52+s),np.full(N,.0038))
# bigotes: blancos, gruesos en la raíz; y las cejas
B=[]
for s in(1,-1):
    for a,b,lo,an in((1.02,-2.38,6.2,.16),(1.40,-2.46,6.8,.10),(1.74,-2.62,5.6,.02),(.98,-2.66,6.6,-.02),(1.38,-2.80,7.2,-.08),(1.70,-2.98,6.2,-.16),(1.15,-3.00,5.4,-.26),(1.50,-3.14,4.8,-.34)):
        z=np.linspace(2.4,-1,500);q=np.stack([np.full(500,s*a),np.full(500,b),z],1);i=np.argmax(todo(q)<0);d=np.array([s*.95,an+rg.normal(0,.05),.34-.05*a]);d=d/np.linalg.norm(d);p=q[i].copy();k=24;L=[p.copy()];cu=np.array([s*-.02,-.050+.035*t,-.055+.03*t])*rg.uniform(.7,1.2)
        for j in range(k):d=d+cu;d/=np.linalg.norm(d);p=p+d*lo*rg.uniform(.97,1.03)/k;L.append(p.copy())
        B.append(L)
    for a,b,lo in((1.55,1.45,3.0),(1.85,1.55,3.4),(2.15,1.55,2.8),(1.70,1.62,2.4)):
        z=np.linspace(1.5,-3,500);q=np.stack([np.full(500,s*a),np.full(500,b),z],1);i=np.argmax(todo(q)<0);d=np.array([s*(.30+.25*(a-1.5)),.9,.62]);d/=np.linalg.norm(d);p=q[i].copy();k=24;L=[p.copy()]
        for j in range(k):d=d+np.array([s*.012,-.012+.010*t,-.045+.03*t]);d/=np.linalg.norm(d);p=p+d*lo/k;L.append(p.copy())
        B.append(L)
B=np.array(B,np.float32);sb=np.linspace(0,1,B.shape[1]);br=np.repeat((.0135*(1-sb)**.8+.0016)[None],len(B),0);bc=np.repeat(np.array([[.92,.91,.89,.96,.95,.93]]),len(B),0)
# la piel: del color del pelo que lleva, algo más oscura
def piel(v,k=.55):return (color(v)[0].mean(1)*k).astype(np.float32)
c1=piel(M['v1']);q=M['v1'].copy();q[:,0]=np.abs(q[:,0]);h,tt=hueco(q);w=ss(.16,.02,h)*(tt>0);c1=c1*(1-w[:,None])+np.array([.012,.009,.007])*w[:,None];yb=-3.14-.30*np.sin(np.clip(q[:,0]/1.35,0,1)*np.pi*.62);w=ss(.12,.04,np.abs(q[:,1]-yb))*(q[:,0]<1.45)*(q[:,2]>-1.);c1=c1*(1-w[:,None])+np.array([.035,.015,.012])*w[:,None]
q=(M['v3']-NZ)/KN;x=np.abs(q[:,0]);bd=ss(.10,.0,np.minimum(.20+.46*np.clip((q[:,1]+.42)/.72,0,1)-x,.33-.10*(x/.6)**2-q[:,1]));ag=ss(1.25,.7,np.sqrt(((x-.34)/.19)**2+((q[:,1]+.10+.35*(x-.34))/.115)**2));c3=np.array([.43,.165,.115])*(1-bd[:,None]*.75);c3=c3*(1-ag[:,None]*.93)
uo=M['uo'];co=np.array([.33,.215,.185])*(.35+.65*ss(-.1,.95,np.abs(uo[:,0]))[:,None])*(.50+.50*ss(0,.6,uo[:,1]))[:,None]
np.savez(sal,pp=np.concatenate(TO['p']),pc=np.concatenate(TO['c']),pr=np.concatenate(TO['r']),bp=B,br=br.astype(np.float32),bc=bc,c1=c1,c2=piel(M['v2']),c3=c3.astype(np.float32),co=co.astype(np.float32));print('total',sum(len(a) for a in TO['p']))
