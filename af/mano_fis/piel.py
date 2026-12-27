# piel.py : la piel de la mano, con lo que la de «Vitruvian» no trae: rojeces en los nudillos, las yemas y los pliegues, venas y tendones en el dorso, manchas pequeñas, pecas y vello fino
# Se pinta entre atlas.py y expo.py: lee /tmp/at0.npz (color c8 y relieve g8) y escribe /tmp/at.npz. Todo se coloca en el espacio, sobre la mano extendida (mm: x, hacia el meñique; y, hacia los dedos; z, hacia el dorso), así que en las costuras de la imagen no hay saltos
import numpy as np,cv2,sys
# La mano es de alguien de 20 a 30 años (27 dic 2026). Con las venas en relieve, el vello, las pecas, las rojeces y las arrugas de la grabación tal cual, el profesor vio las de una persona de 60 o 70, «un poco creepy». Cuánto queda de cada cosa, sobre lo que hay calculado más abajo:
J_=dict(vena=.17,venar=.06,tend=.26,bulto=.46,vello=.05,peca=.10,rojo=.86,mancha=.46,melan=.55,lento=.46,arruga=.40,fino=.56,oscuro=.46)
from mv import *
from atlas import coloca,W,H
m=Mano(corte=.10);UV,_=coloca(m);w0=m.H['w'];ey=N(m.H[3][0]-w0);ez=-m.pal;ez=N(ez-ey*(ez@ey));ex=N(np.cross(ey,ez));ex=ex if (m.H[5][0]-w0)@ex>0 else -ex;B=np.stack([ex,ey,ez],1);L=lambda p:(np.asarray(p)-w0)@B*1000
J={f:np.array([L(q) for q in m.H[f]]) for f in range(1,6)}
sst=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(v,np.float32)-a)/(b-a),0,1))
# ---------- de cada punto de la imagen, dónde está en la mano, hacia dónde mira y de qué falange es
def mapa():
    V=L(m.V).astype(np.float32);F=m.F;fn=np.cross(V[F[:,2]]-V[F[:,0]],V[F[:,3]]-V[F[:,1]]);n=np.zeros_like(V);[np.add.at(n,F[:,j],fn) for j in range(4)];n/=np.linalg.norm(n,axis=1)[:,None]+1e-9
    if ((V[F].mean(1)-V.mean(0))*fn).sum()<0:n=-n
    A=np.concatenate([V,n,m.W.astype(np.float32)],1);O=np.zeros((H,W,A.shape[1]),np.float32);K=np.zeros((H,W),np.uint8)
    for f in np.where(m.isl==0)[0]:
        for t in((0,1,2),(0,2,3)):
            a,b,c=UV[f][list(t)];x0,y0=np.floor(np.minimum(np.minimum(a,b),c)-1).astype(int);x1,y1=np.ceil(np.maximum(np.maximum(a,b),c)+1).astype(int);x0=max(x0,0);y0=max(y0,0);x1=min(x1,W-1);y1=min(y1,H-1)
            if x1<x0 or y1<y0:continue
            X,Y=np.meshgrid(np.arange(x0,x1+1)+.5,np.arange(y0,y1+1)+.5);d=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
            if abs(d)<1e-9:continue
            u=((X-a[0])*(c[1]-a[1])-(c[0]-a[0])*(Y-a[1]))/d;v=((b[0]-a[0])*(Y-a[1])-(X-a[0])*(b[1]-a[1]))/d;k=(u>=-.02)&(v>=-.02)&(u+v<=1.02)
            if not k.any():continue
            q=A[F[f][list(t)]];O[y0:y1+1,x0:x1+1][k]=(1-u[k]-v[k])[:,None]*q[0]+u[k][:,None]*q[1]+v[k][:,None]*q[2];K[y0:y1+1,x0:x1+1][k]=1
    return O,K
try:
    z=np.load('/home/claude/w/mano/piel/mapa.npz');O,K=z['O'],z['K']
except Exception:
    O,K=mapa()
    # alrededor de la mano, lo del punto más cercano
    d,l=cv2.distanceTransformWithLabels(1-K,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);iy,ix=np.where(K>0);lu=np.zeros(l.max()+1,int);lu[l[iy,ix]]=np.arange(len(iy));q=lu[l];O=np.where((K==0)[...,None],O[iy[q],ix[q]],O);np.savez('/home/claude/w/mano/piel/mapa.npz',O=O,K=K)
P=O[...,:3];NM=O[...,3:6]/(np.linalg.norm(O[...,3:6],axis=2,keepdims=True)+1e-9);WT=O[...,6:]
# dorso (1), costado (0), palma (−1), según la falange
AX=np.zeros((17,3),np.float32);AX[0]=AX[16]=[0,0,1]
for f in range(1,6):
    for i in range(3):AX[3*(f-1)+1+i]=m.ax[f][i][1]@B
DO=np.einsum('hwk,kc,hwc->hw',WT,AX,NM);FI=np.stack([WT[...,3*(f-1)+1:3*f+1].sum(-1) for f in range(1,6)],-1);MA=WT[...,0]+WT[...,16]
# ---------- ruido suave en el espacio: s, tamaño de las manchas (mm)
def ruido(s,k,oct=2):
    r=0;a=1.;t=0
    for o in range(oct):
        q=P/(s/2**o)+17.3*k+31.7*o;i=np.floor(q).astype(np.int64);f=q-i;f=f*f*f*(f*(f*6-15)+10);v=0
        for c in range(8):
            j=i+np.array([c&1,c>>1&1,c>>2&1]);h=(j[...,0]*73856093^j[...,1]*19349663^j[...,2]*83492791^(k*7919+o*104729))&0xffffffff;h=(h*2654435761)&0xffffffff;h^=h>>15;h=(h*2246822519)&0xffffffff;h=(h>>8&0xffff)/32767.5-1
            w=1.
            for e in range(3):w=w*(f[...,e] if c>>e&1 else 1-f[...,e])
            v=v+h*w
        r=r+a*v;t+=a*a;a*=.55
    return (r/np.sqrt(t)*2.2).astype(np.float32)
G=lambda c,s:np.exp(-(((P-np.asarray(c,np.float32))/np.asarray(s,np.float32))**2).sum(-1))
# ---------- venas, tendones y vello, dibujados de plano sobre el dorso
E1=.08;X0,Y0_=-72.,-92.;CW,CH=int(136/E1),int(276/E1);rs=np.random.RandomState(7)
def suave(p,n=60):
    # Catmull-Rom por los puntos dados
    p=np.asarray(p,float);p=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]);o=[]
    for i in range(1,len(p)-2):
        t=np.linspace(0,1,n,endpoint=False)[:,None];a,b,c,d=p[i-1:i+3];o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t**2+(3*b-a-3*c+d)*t**3))
    return np.vstack(o+[p[-2:-1]])
def lineas(LS):
    # cada línea: puntos (mm), radio, fuerza a lo largo. Da la altura (perfil redondeado) y cuánto tiñe
    Hh=np.zeros((CH,CW),np.float32)
    for p,r,fu,se in LS:
        q=suave(p);l=np.r_[0,np.cumsum(np.linalg.norm(np.diff(q,axis=0),axis=1))];n=np.gradient(q,axis=0);n=np.c_[-n[:,1],n[:,0]]/(np.linalg.norm(n,axis=1)[:,None]+1e-9);R=np.random.RandomState(se);a=R.rand(4)*6.28;q=q+n*(.55*np.sin(l/4.1+a[0])+.35*np.sin(l/1.9+a[1]))[:,None];f=np.interp(np.linspace(0,1,len(q)),np.linspace(0,1,len(fu)),fu)*(.80+.20*np.sin(l/7.+a[2]))
        x0,y0=q.min(0)-4*r-1;x1,y1=q.max(0)+4*r+1;i0,i1=max(0,int((x0-X0)/E1)),min(CW,int((x1-X0)/E1));j0,j1=max(0,int((y0-Y0_)/E1)),min(CH,int((y1-Y0_)/E1));st=4;X,Y=np.meshgrid(X0+(np.arange(i0,i1,st)+.5)*E1,Y0_+(np.arange(j0,j1,st)+.5)*E1);D=np.full(X.shape,1e9);Fm=np.zeros(X.shape)
        for s in range(0,len(q),2):
            d=(X-q[s,0])**2+(Y-q[s,1])**2;k=d<D;D[k]=d[k];Fm[k]=f[s]
        v=(Fm*np.exp(-(np.sqrt(D)/r)**2.4)).astype(np.float32);v=cv2.resize(v,(i1-i0,j1-j0),interpolation=cv2.INTER_CUBIC);Hh[j0:j1,i0:i1]=np.maximum(Hh[j0:j1,i0:i1],v)
    return cv2.GaussianBlur(Hh,(0,0),.35/E1)
K2,K3,K4,K5=[J[f][0,:2] for f in(2,3,4,5)]
VE=[([(-24,-88),(-23,-50),(-21,-20),(-18,2),(-15,20),(-13,36),(-10,50),(-9,64),(-10,80),(-11,92)],1.75,[.5,.8,1,1,.95,1,.9,.8,.5,.1],1),
 ([(-10,50),(-19,60),(-27,72),(-30,84)],1.25,[.8,.65,.45,.1],2),
 ([(8,94),(8,80),(7,66),(4,54),(-3,45),(-13,38)],1.55,[.1,.6,.95,1,.9,.8],3),
 ([(26,86),(25,72),(22,58),(20,44),(20,28),(22,10),(21,-14),(17,-45),(13,-88)],1.65,[.1,.6,.9,1,1,.9,.8,.7,.5],4),
 ([(7,66),(14,62),(22,57)],1.05,[.7,.45,.7],5),([(20,30),(9,26),(-3,20),(-15,18)],1.10,[.7,.40,.45,.8],6),
 ([(-43,48),(-37,38),(-29,27),(-19,12)],1.35,[.25,.8,.8,.7],7),([(21,8),(8,-4),(-4,-24),(-12,-52),(-22,-80)],1.2,[.6,.45,.6,.55,.4],8),([(36,60),(30,48),(20,36)],1.0,[.15,.5,.6],9)]
for f in(2,3,4,5):                                             # las de los dedos, a los lados del dorso, muy tenues
    a,b=J[f][0,:2],J[f][1,:2];d=N(b-a);n=np.array([-d[1],d[0]]);l=np.linalg.norm(b-a)
    for s in(-1,1):VE.append(([a+n*s*5.5+d*6,a+n*s*4.4+d*l*.35,a+n*s*3.6+d*l*.62,a+n*s*4.6+d*l*.9],.75,[.1,.40,.38,.1],20+f*2+(s>0)))
    VE.append(([a+n*4.4+d*l*.36,a+d*l*.46,a-n*3.6+d*l*.60],.62,[.30,.22,.30],40+f))
TE=[([K2+[1,-3],(-14,58),(-10,34),(-6,8)],1.75,[1,.75,.30,.12],11),([K3+[0,-3],(-1,58),(-1,34),(-1,8)],1.85,[1,.80,.35,.15],12),([K4+[-1,-3],(11,55),(7,32),(4,8)],1.75,[1,.75,.30,.12],13),([K5+[-1,-3],(25,45),(16,26),(9,8)],1.55,[.9,.6,.25,.10],14),([J[1][2,:2]+[2,-6],J[1][1,:2]+[1,-2],(-33,32),(-22,12)],1.8,[.45,.8,.7,.35],15)]
vena=lineas(VE);venr=cv2.GaussianBlur(vena,(0,0),.75/E1);vena=cv2.GaussianBlur(vena,(0,0),.40/E1);tend=cv2.GaussianBlur(lineas(TE),(0,0),.6/E1)
# vello: trazos finos y curvos. Zonas: (centro, medio ancho, medio alto, cuántos, largo, dirección en grados desde la y)
def vello():
    C=np.zeros((CH,CW),np.float32);Z=[]
    for f,n in((2,46),(3,52),(4,50),(5,34)):
        a,b=J[f][0,:2],J[f][1,:2];d=N(b-a);Z.append((a+(b-a)*.54,4.4,np.linalg.norm(b-a)*.19,n,(3.2,6.0),np.degrees(np.arctan2(d[0],d[1]))+24))
        a,b=J[f][1,:2],J[f][2,:2];d=N(b-a);Z.append((a+(b-a)*.50,3.0,np.linalg.norm(b-a)*.12,8,(2.0,3.4),np.degrees(np.arctan2(d[0],d[1]))+20))
    Z+=[((24,34),13,24,85,(4.5,8.0),38),((4,30),20,24,38,(4.0,7.0),30),((6,-34),30,34,420,(6.0,11.0),32),((-37,44),6,10,20,(3.5,6.0),-10)]
    for c,ax,ay,n,l,g in Z:
        g0=np.radians(g);d=np.array([np.sin(g0),np.cos(g0)]);e=np.array([d[1],-d[0]])
        for _ in range(n):
            u,v=rs.normal(0,.55,2);
            if abs(u)>1.3 or abs(v)>1.3:continue
            p=np.asarray(c)+e*u*ax+d*v*ay;h=g0+rs.normal(0,.26);k=rs.normal(.02,.035);L_=rs.uniform(*l);t=np.linspace(0,1,14);an=h+k*t*L_*1.2;q=p+np.c_[np.cumsum(np.sin(an)),np.cumsum(np.cos(an))]*L_/14;al=rs.uniform(.45,1.)
            for i in range(13):
                a_=al*(1-.75*t[i]**1.5);pa=((q[i]-[X0,Y0_])/E1*16).astype(int);pb=((q[i+1]-[X0,Y0_])/E1*16).astype(int);o=np.zeros((1,1));cv2.line(C,tuple(int(x) for x in pa),tuple(int(x) for x in pb),float(a_),1,cv2.LINE_AA,4)
    return cv2.GaussianBlur(C,(0,0),.75)
pelo=vello()
mx=((P[...,0]-X0)/E1).astype(np.float32);my=((P[...,1]-Y0_)/E1).astype(np.float32);R_=lambda A:cv2.remap(A,mx,my,cv2.INTER_LINEAR,borderValue=0)
do=sst(.18,.62,DO);vn,vr,tn,pe=R_(vena)*do,R_(venr)*do,R_(tend)*do*sst(-6,6,P[...,1]),R_(pelo)*sst(.30,.66,DO)
# ---------- la sangre (rojez), la melanina y lo pálido
roj=np.zeros((H,W),np.float32);pal=np.zeros_like(roj);mel=np.zeros_like(roj);bul=np.zeros_like(roj)
for f in range(1,6):
    j=J[f];fk=FI[...,f-1];dirs=[m.ax[f][i][1]@B for i in range(3)]
    kn=[(0,7.5,9.,.55),(1,6.5,7.5,1.),(2,5.,6.,.80)] if f>1 else [(1,8.5,9.5,.75),(2,6.5,7.5,.95)]
    for i,al,an,q in kn:
        c=j[i]+dirs[min(i,2)]*(9. if i==0 or f==1 and i==1 else 7.5);g=np.exp(-((((P-c.astype(np.float32))**2).sum(-1))/((al+an)/2)**2))*sst(.0,.55,DO);roj+=q*g
        if i==0 or f==1 and i==1:pal+=.5*np.exp(-((((P-c.astype(np.float32))**2).sum(-1))/4.2**2))*do;bul+=1.0*np.exp(-((((P-c.astype(np.float32))**2).sum(-1))/6.5**2))*do
        else:mel+=.75*np.exp(-((((P-c.astype(np.float32))**2).sum(-1))/5.2**2))*do
    d3=N(j[3]-j[2]);t=(P-j[2].astype(np.float32))@d3.astype(np.float32)/np.linalg.norm(j[3]-j[2]);roj+=.85*sst(.30,.95,t)*fk*(1-.45*do);roj+=.30*fk*sst(.55,.15,np.abs(DO))                       # yemas y costados de los dedos
pa=sst(-.15,-.60,DO)*MA;roj+=pa*(.26+.42*G((-24,38,-14),(15,22,16))+.38*G((30,30,-10),(13,26,16))+.30*G((8,72,-8),(30,9,14)))   # las eminencias de la palma y la base de los dedos
roj+=.35*G((-22,14,2),(16,14,16))*do
n1,n2,n3,n4=ruido(1.5,1),ruido(4.2,2),ruido(11.,3,1),ruido(.75,4,1);m1,m2=ruido(2.6,5),ruido(14.,6,1)
san=roj*.60*J_['rojo']+J_['mancha']*(.065*n1+.105*n2+.150*n3+.030*n4)*(.80+.30*np.clip(roj,0,1)+.35*pa);me_=J_['melan']*(mel*.45+.045*m1+.11*m2)+.05*do*MA
# pecas, en el dorso
pec=np.zeros_like(roj);iy,ix=np.where((K>0)&(DO>.35)&(MA>.4));s=rs.randint(0,len(iy),30)
for i in s:
    c=P[iy[i],ix[i]];r=rs.uniform(.30,.85);y0,y1,x0,x1=max(0,iy[i]-14),iy[i]+15,max(0,ix[i]-14),ix[i]+15;q=np.exp(-((((P[y0:y1,x0:x1]-c)**2).sum(-1))/r**2)**1.3);pec[y0:y1,x0:x1]=np.maximum(pec[y0:y1,x0:x1],q*rs.uniform(.06,.22))
for c,r,a in(((-6,30),.62,.30),((27,20),.50,.24)):   # las dos manos llevan la misma piel, una en espejo: un lunar marcado se vería repetido
    k=np.argmin(np.where((K>0)&(DO>.5),(P[...,0]-c[0])**2+(P[...,1]-c[1])**2,1e9));yy,xx=np.unravel_index(k,K.shape);pec=np.maximum(pec,a*np.exp(-((((P-P[yy,xx])**2).sum(-1))/r**2)**1.6))
if __name__=='__main__':
    a=np.load('/tmp/at0.npz');c8=a['c8'][...,::-1].astype(np.float32)/255;g8=a['g8'].astype(np.float32)/255-.5
    # del color de antes, solo su variación lenta; el tono, de piel clara
    C0=c8[:,:W];lum=cv2.GaussianBlur(C0,(0,0),5)/np.median(C0[K>0],axis=0);lum=1+(np.clip(lum,.80,1.18)-1)*.55*J_['lento']
    dor=np.array([.866,.694,.580],np.float32);pmt=np.array([.884,.722,.622],np.float32);b=sst(.60,-.65,DO)[...,None];C=(dor*(1-b)+pmt*b)*lum
    sa=np.clip(san,-.55,1.25)[...,None];C*=np.exp(sa*np.array([-.022,-.135,-.118],np.float32));C*=np.exp(-np.clip(me_,-.4,1.2)[...,None]*np.array([.075,.120,.165],np.float32));C*=1+.045*np.clip(pal,0,1)[...,None]*np.array([.6,1.3,1.3],np.float32)
    C*=np.exp(-J_['vena']*vn[...,None]*np.array([.185,.092,.042],np.float32));C*=1+J_['tend']*tn[...,None]*np.array([.018,.026,.016],np.float32);C*=1-J_['peca']*pec[...,None]*np.array([.42,.52,.58],np.float32)
    h=g8[:,:W];h1=cv2.GaussianBlur(h,(0,0),2.2);h=(h-h1)*(1-(1-J_['fino'])*sst(-.45,.25,DO))+h1*(1-(1-J_['arruga'])*sst(-.45,.25,DO));hu=cv2.GaussianBlur(np.maximum(-h,0),(0,0),1.3);C*=np.exp(-(np.clip(hu,0,.30)*(.22+.78*sst(-.10,.45,DO)))[...,None]*J_['oscuro']*np.array([.32,.68,.74],np.float32))                # dentro de las arrugas, más oscura y más roja
    p_=np.clip(pe,0,1)[...,None]*.52*J_['vello'];C=C*(1-p_)+np.array([.30,.215,.160],np.float32)*p_
    g=h*(1.02-.24*MA*np.clip(DO,0,1))+vr*.40*J_['venar']+tn*.38*J_['tend']+np.clip(bul,0,1)*.24*J_['bulto']+(.030*n4+.020*n1)*(1-.5*b[...,0]);g=np.clip(g,-.5,.5)
    kf=cv2.GaussianBlur((cv2.dilate(K,np.ones((21,21),np.uint8))>0).astype(np.float32),(0,0),3);md=np.median(C[K>0],axis=0);C=C*kf[...,None]+md*(1-kf[...,None]);g=g*kf
    o8=a['c8'].copy();o8[:,:1826]=(np.clip(C,0,1)*255+.5).astype(np.uint8)[:,:1826,::-1];q8=a['g8'].copy();q8[:,:1826]=((g+.5)*255+.5).clip(0,255).astype(np.uint8)[:,:1826]
    np.savez('/tmp/at.npz',c8=o8,g8=q8,rug=a['rug']);cv2.imwrite('/tmp/piel_c.png',o8);cv2.imwrite('/tmp/piel_h.png',q8);cv2.imwrite('/tmp/piel_v.png',np.vstack([cv2.resize(o8,(1024,694),interpolation=cv2.INTER_AREA),cv2.cvtColor(cv2.resize(q8,(1024,694),interpolation=cv2.INTER_AREA),cv2.COLOR_GRAY2BGR)]));print('mediana',md.round(3),'vena máx',vn.max().round(2))
