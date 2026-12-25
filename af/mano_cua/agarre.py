# agarre.py (en un espejo: la mano es la izquierda y se calcula la derecha, con el disco al revés): busca los ángulos de los dedos y el sitio de la mano para coger el disco por el canto: el índice, el corazón y el anular en la cara de la escala y el pulgar en la otra
from base import *
from disco import *
from scipy.optimize import least_squares
from scipy.spatial.transform import Rotation as Ro
import sys
ESC=.94;P0s=P0
t=np.zeros(nV);pa=np.zeros(nV);t[CV]=FQ[:,2];pa[CV]=FQ[:,3]
ib=lambda n:NOM.index(n)
PAD={f:np.where((WM[:,ib(f'f{f}-3')]>.8)&(t>2.38)&(t<2.72)&(pa>.72))[0] for f in range(1,6)}
# la uña del pulgar de la malla mira hacia (.57,.74,.35); la yema, al revés (los atributos de MANO_D la traían cambiada)
UP=np.array([.57,.74,.35]);UP/=np.linalg.norm(UP);PAD[1]=np.where((WM[:,ib('f1-3')]>.8)&(t>2.36)&(t<2.74)&(normales(P0,F)@-UP>.80))[0]
FIN={f:np.where((WM[:,ib(f'f{f}-3')]+WM[:,ib(f'f{f}-2')])>.5)[0] for f in range(1,6)}
print({f:len(v) for f,v in PAD.items()})
# lo que se busca: giro (vector), sitio, y los ángulos
JN=[('w',0),('w',1),('f2-1',0),('f2-1',1),('f2-2',0),('f2-3',0),('f3-1',0),('f3-1',1),('f3-2',0),('f3-3',0),('f4-1',0),('f4-1',1),('f4-2',0),('f4-3',0),('f5-1',0),('f5-1',1),('f5-2',0),('f5-3',0),('f1-1',0),('f1-1',1),('f1-1',2),('f1-2',0),('f1-3',0)]
def ang(q):
    p={}
    for (n,k),v in zip(JN,q):p.setdefault(n,[0,0,0])[k]=float(v)
    return p
def coloca(x):
    V=pon(ang(x[6:]),fino=False)*ESC;return Ro.from_rotvec(x[:3]).apply(V)+x[3:6]*.01
TRI=F
def nor(V,ids):
    N=normales(V,F)[ids].mean(0);return N/np.linalg.norm(N)
# ángulos a gusto (grados) y cuánto se pueden apartar
PRI=dict(zip(JN,[-24,-4, 46,-1,25,8, 47,0,27,8, 49,1,27,8, 47,5,27,9, 0,0,0,-8,4]));SIG=dict(zip(JN,[7,6, 8,5,7,4, 8,4,7,4, 8,4,7,4, 9,5,8,4, 22,22,18,10,8]))
R=float(sys.argv[1]) if len(sys.argv)>1 else .0615
FI={2:19.,3:.5,4:-17.5,1:9.} # a qué ángulo del canto (0, justo delante; positivo, hacia arriba) va cada yema
def meta(f):a=np.radians(FI[f]);return np.array([(.0045 if f>1 else -.0045),R*np.sin(a),R*np.cos(a)])
SEG=[(f,k) for f in range(1,6) for k in(1,2,3)]
def puntos(p):
    G=huesos(p);O={}
    for f in range(1,6):
        L=[]
        for k in(1,2,3):
            b=BO[ib(f'f{f}-{k}')];A,a=G[ib(f'f{f}-{k}')];L.append(A@np.array(b['h'])+a)
        L.append(A@P0[TIP[f]]+a);O[f]=np.array(L)
    return O
TIP={1:782,2:29,3:221,4:413,5:605};RAD={1:[.0125,.0112,.0088],2:[.0104,.0092,.0074],3:[.0104,.0092,.0072],4:[.0098,.0086,.0070],5:[.0085,.0074,.0060]}
def dseg(a,b,c,d):
    u=b-a;v=d-c;w=a-c;A=u@u;B=u@v;C=v@v;D=u@w;Ee=v@w;k=A*C-B*B;s=np.clip((B*Ee-C*D)/k if k>1e-12 else 0,0,1);tt=np.clip((B*s+Ee)/C,0,1);s=np.clip((B*tt-D)/A,0,1);return np.linalg.norm(w+s*u-tt*v)
def res(x):
    p=ang(x[6:]);V=coloca(x);N=normales(V,F);r=[]
    for f in(1,2,3,4):
        c=V[PAD[f]].mean(0);m=meta(f);w=(1.,.55,.55);sg=1 if f>1 else -1
        r+=[(c[0]-m[0]+sg*.0007)/.0006*w[0],(c[1]-m[1])/.0025,(c[2]-m[2])/.0025]
        n=N[PAD[f]].mean(0);n/=np.linalg.norm(n);r+=list((n-np.array([-sg,0,0]))/(.16 if f>1 else .24))
        # la yema entera pegada a la cara
    # sin meterse en el disco más que lo que se aplasta una yema
    I=np.concatenate([FIN[f] for f in range(1,6)]);d=sdfm(V[I]);r+=list(np.minimum(d+.0011,0)/.0010)
    # el meñique, cerca de la cara sin tocarla
    c=V[PAD[5]].mean(0);r+=[(c[0]-.0085)/.005,(c[1]+.037)/.008,(np.hypot(c[1],c[2])-.064)/.008]
    for (n,v) in zip(JN,x[6:]):r.append((v-PRI[n])/SIG[n])
    # los dedos de al lado, juntos y sin cruzarse
    O=puntos(p)
    for a,b in((2,3),(3,4),(4,5)):
        for i in range(3):
            for j in range(3):
                g=(dseg(O[a][i],O[a][i+1],O[b][j],O[b][j+1])-(RAD[a][i]+RAD[b][j])*.97);r.append(min(g,0)/.0008)
    r+=[(x[6+JN.index((f'f{f}-3',0))]-.45*x[6+JN.index((f'f{f}-2',0))])/5 for f in(2,3,4,5)]
    # la muñeca: el antebrazo, hacia quien mira y algo hacia fuera
    A=Ro.from_rotvec(x[:3]).as_matrix();e=A@EJ;r+=list((e-EO)/.12)
    return np.array(r)
EO=np.array([-.80,-.14,.52]);EO/=np.linalg.norm(EO)
if __name__=='__main__':
    best=None
    # postura de partida: la mano, con los dedos hacia −z, la palma hacia −x y el pulgar arriba
    d3=np.array(BO[ib('f3-1')]['h']);d3/=np.linalg.norm(d3);nP=np.array([.773,-.634,-.012]);nP-=d3*(nP@d3);nP/=np.linalg.norm(nP);a=np.stack([-nP,np.cross(d3*-1,-nP),-d3],1) # columnas: x (dorso), y, z
    A0=Ro.from_euler('y',-55,degrees=True).as_matrix()@a.T;print('det',np.linalg.det(A0),'pulgar arriba',(A0@np.array(BO[ib('f1-2')]['h']))[1])
    for s in range(8):
        rg=np.random.default_rng(s);x0=np.r_[Ro.from_matrix(A0).as_rotvec()+rg.normal(0,.15,3),[-6.,2.,18.]+rg.normal(0,1,3),[PRI[n]+rg.normal(0,.4)*SIG[n] for n in JN]]
        o=least_squares(res,x0,method='trf',max_nfev=80,x_scale=np.r_[[.2]*3,[1]*3,[10]*len(JN)]);print(s,round(o.cost,2));
        if best is None or o.cost<best.cost:best=o
    x=best.x;np.save('agarre.npy',x);p=ang(x[6:]);print({k:np.round(v,1).tolist() for k,v in p.items()});V=coloca(x)
    for f in(1,2,3,4,5):c=V[PAD[f]].mean(0)*1000;n=normales(V,F)[PAD[f]].mean(0);print('yema',f,np.round(c,1),'radio %.1f'%np.hypot(c[1],c[2]),'normal',np.round(n/np.linalg.norm(n),2))
    d=sdfm(V);print('lo más metido %.2f mm'%(d.min()*1000));A=Ro.from_rotvec(x[:3]).as_matrix();print('antebrazo',np.round(A@EJ,2),'muñeca',np.round(x[3:6]*10,1))
