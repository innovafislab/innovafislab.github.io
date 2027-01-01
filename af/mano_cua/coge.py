# coge.py: busca los ángulos de los dedos y el sitio de la mano para coger una pieza redonda. T: la funda del tubo, de 27 mm; P: el tubo desnudo, de 17,6 mm, por un extremo; K: el mando de la fuente, de 37 mm
from base import *
from scipy.optimize import least_squares
from scipy.spatial.transform import Rotation as Ro
import sys
ESC=.94;t_=np.zeros(nV);pa=np.zeros(nV);t_[CV]=FQ[:,2];pa[CV]=FQ[:,3];ib=lambda n:NOM.index(n)
PAD={f:np.where((WM[:,ib(f'f{f}-3')]>.8)&(t_>2.38)&(t_<2.72)&(pa>.72))[0] for f in range(1,6)}
UP=np.array([.57,.74,.35]);UP/=np.linalg.norm(UP);PAD[1]=np.where((WM[:,ib('f1-3')]>.8)&(t_>2.36)&(t_<2.74)&(normales(P0,F)@-UP>.80))[0]
PAD0=PAD;FIN={f:np.where((WM[:,ib(f'f{f}-3')]+WM[:,ib(f'f{f}-2')])>.5)[0] for f in range(1,6)};TODO=np.where(WM[:,:20].sum(1)>.5)[0]
JN=[('w',0),('w',1),('f2-1',0),('f2-1',1),('f2-2',0),('f2-3',0),('f3-1',0),('f3-1',1),('f3-2',0),('f3-3',0),('f4-1',0),('f4-1',1),('f4-2',0),('f4-3',0),('f5-1',0),('f5-1',1),('f5-2',0),('f5-3',0),('f1-1',0),('f1-1',1),('f1-1',2),('f1-2',0),('f1-3',0)]
def ang(q):
    p={}
    for (n,k),v in zip(JN,q):p.setdefault(n,[0,0,0])[k]=float(v)
    return p
def coloca(x,fino=False):V=pon(ang(x[6:]),fino=fino)*ESC;return Ro.from_rotvec(x[:3]).apply(V)+x[3:6]*.01
TIP={1:782,2:29,3:221,4:413,5:605};RAD={1:[.0125,.0112,.0088],2:[.0104,.0092,.0074],3:[.0104,.0092,.0072],4:[.0098,.0086,.0070],5:[.0085,.0074,.0060]}
def puntos(p):
    G=huesos(p);O={}
    for f in range(1,6):
        L=[]
        for k in(1,2,3):b=BO[ib(f'f{f}-{k}')];A,a=G[ib(f'f{f}-{k}')];L.append(A@np.array(b['h'])+a)
        L.append(A@P0[TIP[f]]+a);O[f]=np.array(L)
    return O
def dseg(a,b,c,d):
    u=b-a;v=d-c;w=a-c;A=u@u;B=u@v;C=v@v;D=u@w;Ee=v@w;k=A*C-B*B;s=np.clip((B*Ee-C*D)/k if k>1e-12 else 0,0,1);tt=np.clip((B*s+Ee)/C,0,1);s=np.clip((B*tt-D)/A,0,1);return np.linalg.norm(w+s*u-tt*v)
d3=np.array(BO[ib('f3-1')]['h']);d3/=np.linalg.norm(d3);nP=np.array([.773,-.634,-.012]);nP-=d3*(nP@d3);nP/=np.linalg.norm(nP);pu=np.cross(d3,nP) # hacia dónde van los dedos, la palma y el lado del pulgar
def base_(dedos,palma): # giro que lleva la mano de partida a esas direcciones
    a=np.array(dedos,float);a/=np.linalg.norm(a);b=np.array(palma,float);b-=a*(a@b);b/=np.linalg.norm(b);return np.stack([a,b,np.cross(a,b)],1)@np.stack([d3,nP,pu],1).T
# piezas: eje (0 x, 1 y, 2 z), radio; yemas: {dedo: (ángulo alrededor del eje, en grados; altura a lo largo, mm; peso)}; libre: dedos que no tocan
def sdfC(P,R,eje,h0,h1):
    q=np.delete(P,eje,1);r=np.linalg.norm(q,axis=1)-R;h=np.maximum(h0-P[:,eje],P[:,eje]-h1);return np.where((r>0)|(h>0),np.hypot(np.maximum(r,0),np.maximum(h,0)),np.maximum(r,h))
PZ={
 'T':dict(eje=1,R=.0135,h=(-.12,.12),ye={2:(-128,26,1),3:(-132,7,1),4:(-132,-12,1),5:(-126,-30,.8),1:(50,10,1)},EO=(.84,-.26,.47),de=(-.25,-.10,-1),pl=(-1,.0,.1),x0=(5.5,.5,6.),PRI=[-18,0, 42,2,34,14, 44,0,36,15, 46,-1,37,15, 48,-4,36,15, 0,0,0,-4,10]),
 'P':dict(eje=1,R=.0088,h=(-.05,.25),ye={2:(176,15,1),3:(180,-3,1),4:(184,-20,.7),5:None,1:(4,4,1)},EO=(.66,-.46,.59),de=(-.55,.05,-1),pl=(-1,-.1,.35),x0=(6.5,-3.,4.5),PRI=[-18,4, 46,2,44,20, 48,0,46,20, 52,-1,48,20, 48,-3,44,18, 0,0,0,-4,12],punta=True,suelo=-.0084),
 'K':dict(eje=2,R=.0184,h=(-.02,.0182),ye={2:(122,9.5,1),3:(74,9.5,1),4:(24,10.5,.9),5:None,1:(206,10,1)},EO=(.40,.20,.89),de=(-.25,-.12,-1),pl=(-.40,-.90,-.1),x0=(3.5,3.5,14.5),PRI=[-12,0, 34,2,40,22, 34,0,42,22, 36,-3,42,22, 30,-6,40,18, 0,0,0,0,14],panel=True,punta=True)}
SI=[9,8, 11,6,11,6, 11,5,11,6, 11,5,11,6, 12,7,12,6, 22,22,18,11,9]
PADK={f:np.where((WM[:,ib(f'f{f}-3')]>.8)&(t_>2.60)&(t_<2.90)&(pa>.45))[0] for f in range(1,6)};PADK[1]=np.where((WM[:,ib('f1-3')]>.8)&(t_>2.52)&(t_<2.88)&(normales(P0,F)@-UP>.55))[0]
def polar(c,eje): # ángulo y radio alrededor del eje: eje y, desde +z hacia +x; eje z, desde +x hacia +y
    if eje==1:return np.degrees(np.arctan2(c[0],c[2])),np.hypot(c[0],c[2]),c[1]
    return np.degrees(np.arctan2(c[1],c[0])),np.hypot(c[0],c[1]),c[2]
def resi(x,z,kp=1.,det=False):
    p=ang(x[6:]);V=coloca(x);N=normales(V,F);r=[];e=z['eje'];PAD=PADK if z.get('punta') else PAD0
    for f,m in z['ye'].items():
        if m is None:continue
        c=V[PAD[f]].mean(0);a,ra,h=polar(c,e);da=(a-m[0]+180)%360-180;w=m[2];r+=[(ra-z['R']+.0008)/.0005*w,np.radians(da)*z['R']/.0035*w,(h-m[1]*.001)/(.0022 if z.get('punta') else .0045)*w];u=c.copy();u[e]=0;u/=np.linalg.norm(u);n=N[PAD[f]].mean(0);n/=np.linalg.norm(n);r+=list((n+u)/(.50 if z.get('punta') else .22 if f>1 else .30)*w)
    d=sdfC(V[TODO],z['R'],e,*z['h']);r+=list(np.minimum(d+.0010,0)/.0006*kp)
    if 'suelo' in z:r+=list(np.minimum(V[TODO][:,0]-z['suelo'],0)/.0006*kp)
    if z.get('panel'):r+=list(np.minimum(V[TODO][:,2]-.0012,0)/.0006*kp)
    for (n,k),v,a,s in zip(JN,x[6:],z['PRI'],SI):r.append((v-a)/s)
    O=puntos(p)
    for a,b in((2,3),(3,4),(4,5)):
        for i in range(3):
            for j in range(3):r.append(min(dseg(O[a][i],O[a][i+1],O[b][j],O[b][j+1])-(RAD[a][i]+RAD[b][j])*.97,0)/.0008)
    r+=[(x[6+JN.index((f'f{f}-3',0))]-.42*x[6+JN.index((f'f{f}-2',0))])/5 for f in(2,3,4,5)]
    EO=np.array(z['EO']);EO=EO/np.linalg.norm(EO);r+=list((Ro.from_rotvec(x[:3]).as_matrix()@EJ-EO)/.16);return np.array(r)
def busca(k,n=6):
    z=PZ[k];best=None;A0=base_(z['de'],z['pl'])
    for s in range(n):
        rg=np.random.default_rng(s);x=np.r_[(Ro.from_rotvec(rg.normal(0,.18 if s else 0,3))*Ro.from_matrix(A0)).as_rotvec(),np.array(z['x0'])+rg.normal(0,1 if s else 0,3),[a+rg.normal(0,.3 if s else 0)*q for a,q in zip(z['PRI'],SI)]]
        for kp in(.25,1.,2.):x=least_squares(resi,x,args=(z,kp),method='trf',max_nfev=45,x_scale=np.r_[[.2]*3,[1]*3,[10]*len(JN)]).x
        c=.5*(resi(x,z,1.)**2).sum();V=coloca(x);print(k,s,'coste %.1f'%c,'metido %.2f mm'%(sdfC(V[TODO],z['R'],z['eje'],*z['h']).min()*1000),flush=True)
        if best is None or c<best[0]:best=(c,x)
    return best[1]
def cuenta(k,x):
    z=PZ[k];PAD=PADK if z.get('punta') else PAD0;V=coloca(x);N=normales(V,F);p=ang(x[6:]);print(k,{a:np.round(v,0).tolist() for a,v in p.items()})
    for f in range(1,6):
        c=V[PAD[f]].mean(0);a,ra,h=polar(c,z['eje']);u=c.copy();u[z['eje']]=0;u/=np.linalg.norm(u);n=N[PAD[f]].mean(0);n/=np.linalg.norm(n);print('  yema %d: a %.1f mm del eje, %.0f°, altura %.1f mm, de frente %.2f'%(f,ra*1000,a,h*1000,-(n@u)))
    print('  antebrazo',np.round(Ro.from_rotvec(x[:3]).as_matrix()@EJ,2),'muñeca (mm)',np.round(x[3:6]*10,0))
if __name__=='__main__':
    for k in sys.argv[1:]:x=busca(k);np.save('coge_'+k+'.npy',x);cuenta(k,x)
