# exporta.py: deja en common/cua_manoz_d.js todo lo que necesita la página: mallas de las tres posturas, su luz, la manga y las imágenes de la piel
import base64,io,json,sys
from prt import *
import atlas
from atlas import Q2,CV2,U2,W,H,WM,NOM,nV,F,PAR,EJ,ESC,P0m,cc
from PIL import Image
import cv2
c=np.load('cajas.npz');T=np.load('prt.npz');b64=lambda a:base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
bl=[];ix={}
def mete(k,a):ix[k]=[sum(len(x) for x in bl),a.size,{'int16':'h','uint16':'H','int8':'b','uint8':'B'}[a.dtype.name]];r=np.ascontiguousarray(a).tobytes();r+=b'\0'*(-len(r)%4);bl.append(r)
for k in 'ROG':assert np.abs(c[k]).max()<.327,k;mete('p'+k,np.round(c[k]*1e5).astype(np.int16))
for k in 'ROG':mete('t'+k,np.clip(np.round(T[k]/1.15*127),-127,127).astype(np.int8))
mete('q',Q2.astype(np.uint16));mete('cv',CV2.astype(np.uint16));mete('cu',np.clip(np.round(U2/np.array([W,H])*65535),0,65535).astype(np.uint16))
# cuándo se cierra cada dedo (0, antes; 1, después) y cuánto es antebrazo cada punto (lo que gira con la muñeca)
wf=np.stack([WM[:,[NOM.index(f'f{f}-{k}') for k in(1,2,3)]].sum(1) for f in range(1,6)],1);fa=wf@np.array([.10,.0,.22,.45,.75])+(1-wf.sum(1))*.30
s=(P0m/1000)@EJ;wa=np.clip((s+.012)/.040,0,1);wa=wa*wa*(3-2*wa);mete('au',np.round(np.c_[fa,wa]*255).astype(np.uint8))
fr={k:dict(m=[round(float(v),5) for v in c['A'+k].T.ravel()],t=[round(float(v),5) for v in c['t'+k]]) for k in 'ROG'} # por columnas
# articulaciones de cada postura, para la sombra: por dedo, base, dos nudillos y punta
from posturas import POS,Xf,RD,huesos,TIP
from atlas import BO
P0=atlas.P0
for k in 'ROG':
    Gh=huesos(POS[k]);Mx,tx=Xf(POS[k]);J=[]
    for f in range(1,6):
        for n in(1,2,3):
            i=NOM.index(f'f{f}-{n}');A_,a_=Gh[i];J.append(A_@np.array(BO[i]['h'])+a_)
        J.append(A_@P0[TIP[f]]+a_)
    fr[k]['j']=[round(float(v),4) for p_ in J for v in RD@(Mx@(ESC*p_)+tx)]
# ---- la manga
NA,NL=112,224;x=np.fromfile('/tmp/manga_f.bin' if len(sys.argv)<2 else sys.argv[1],np.float32).reshape(NL,NA,3).astype(float)
na,nl=64,86;tj=np.r_[np.linspace(0,9,7)[:-1],9+(NL-1-9)*np.linspace(0,1,nl-6)**1.10];j0=np.minimum(tj.astype(int),NL-2);fj=(tj-j0)[:,None,None];R=x[j0]*(1-fj)+x[j0+1]*fj;ti=np.arange(na)*NA/na;i0=ti.astype(int);fi=(ti-i0)[None,:,None];R=R[:,i0]*(1-fi)+R[:,(i0+1)%NA]*fi
# más allá del codo sigue recta: se repite el trozo de .34 a .60, dado la vuelta para que empalme
zc=R[:,:,2].mean(1);k0=int(np.argmin(np.abs(zc-.575)));k1=int(np.argmin(np.abs(zc-.375)));rep=R[k0-1:k1:-1].copy();rep[:,:,2]=2*R[k0][None,:,2]-rep[:,:,2];R=np.concatenate([R[:k0+1],rep]);print('manga hasta %.2f m'%R[-1,:,2].mean(),len(R),'filas')
# alrededor del codo (.27) la tela se alisa: ahí la manga se dobla en la página y un pliegue vivo saldría en punta
zc=R[:,:,2].mean(1);Z_=np.exp(-.5*((zc[:,None]-zc[None])/.011)**2);Z_/=Z_.sum(1,keepdims=True);c0=R.mean(1,keepdims=True);A_=(R-c0);A_=np.einsum('ij,jkl->ikl',Z_,R)-c0
for _ in range(3):A_=A_*.5+.25*(np.roll(A_,1,1)+np.roll(A_,-1,1))
w_=np.exp(-.5*(np.maximum(0,np.abs(zc-.275)-.035)/.020)**2)[:,None,None]*.92;R=R+(A_+c0-R)*w_
def malla(R):
    n,m=R.shape[:2];Q=np.array([[j*m+i,j*m+(i+1)%m,(j+1)*m+(i+1)%m,(j+1)*m+i] for j in range(n-1) for i in range(m)]);return R.reshape(-1,3),Q
zz=R[:,:,2];R[:,:,2]=np.where(zz>.50,.50+(zz-.50)*2.1,zz) # y más larga aún, por si se ve hasta el hombro
V,Q=malla(R);N=normales(V,Q)
if (N.reshape(R.shape)[30]*(R[30]-R[30].mean(0))).sum()<0:Q=Q[:,::-1];N=-N
Nr=N.reshape(R.shape);ND=Nr.copy();ND[:,:,2]*=.2;ND/=np.linalg.norm(ND,axis=2,keepdims=True)
den=[R[k]-ND[k]*.0013 for k in range(8,-1,-1)];canto=[R[0]-ND[0]*.00095-np.array([0,0,.00045]),R[0]-ND[0]*.00035-np.array([0,0,.00045])];RR=np.stack(den+canto+list(R));nd=len(den)+len(canto)
V,Q=malla(RR);N=normales(V,Q)
if (N.reshape(RR.shape)[nd+30]*(RR[nd+30]-RR[nd+30].mean(0))).sum()<0:Q=Q[:,::-1];N=-N
giro=int(Q[0,1]==1) # sentido de las caras
# el brazo, dentro, también tapa luz
n=40;P=[];q=[];S=np.linspace(.0,.78,9)
for s_ in S:
    k=np.clip((s_-.02)/.22,0,1);k=k*k*(3-2*k)
    for i in range(n):w=2*np.pi*i/n;P.append([(.029+.0165*k)*.98*np.cos(w),(.0262+.0165*k)*.98*np.sin(w),s_])
for j in range(8):
    for i in range(n):q.append([j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i])
TM=transfer(V,N,[(V,Q),(np.array(P),np.array(q))],n=500,eps=.0003);TM=TM.reshape(RR.shape[0],na,9)
for _ in range(1):TM=(TM+.5*(np.roll(TM,1,1)+np.roll(TM,-1,1)))/2
mete('sp',np.round(V*2.9e4).astype(np.int16));mete('st',np.clip(np.round(TM.reshape(-1,9)/1.15*127),-127,127).astype(np.int8))
# distancia a lo largo de la tela, para el dobladillo y las costuras (mm)
L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(RR,axis=0),axis=2).mean(1))];L=(L-L[nd])*1000
sm=dict(na=na,nr=RR.shape[0],giro=giro,l=[round(float(v),1) for v in L])
# ---- las imágenes
z=np.load('mapas.npz');C=np.clip(z['C'],0,1);Hm=z['H'].astype(np.float32);U=z['U'];s=np.where(C<=.0031308,C*12.92,1.055*C**(1/2.4)-.055)
def webp(a,q,modo=None):b=io.BytesIO();Image.fromarray(a).save(b,'WEBP',quality=q,method=6);return b.getvalue()
# pendientes (mm por mm). La densidad cambia de la mano a los parches de las uñas
yy,xx=np.mgrid[0:H,0:W];den=np.full((H,W),3.0*498/(0.94*1000*0+455.0)) # se mide abajo
from atlas import UV2,raster
V2=M2@(M1@P0m);uv=UV2;e1=uv[:,1]-uv[:,0];e2=uv[:,3]-uv[:,0];x2=np.abs(e1[:,0]*e2[:,1]-e1[:,1]*e2[:,0]);p=V2[F2];a3=np.linalg.norm(np.cross(p[:,1]-p[:,0],p[:,3]-p[:,0]),axis=1);d=np.sqrt(x2/np.maximum(a3,1e-9));dm,mk,_=raster(UV2,np.repeat(d[:,None,None],4,1));dm=dm[...,0];k=mk.astype(np.float32);den=cv2.GaussianBlur(dm*k,(0,0),9)/np.maximum(cv2.GaussianBlur(k,(0,0),9),1e-3);den=np.where(cv2.GaussianBlur(k,(0,0),9)>.02,den,3.3);print('px por mm',np.percentile(d,[5,50,95]).round(2))
Hs=cv2.GaussianBlur(Hm,(0,0),.55);sx=cv2.Sobel(Hs,cv2.CV_32F,1,0,ksize=3,scale=1/8)*den;sy=cv2.Sobel(Hs,cv2.CV_32F,0,1,ksize=3,scale=1/8)*den;MX_=.8;# en el borde de cada isla la pendiente se toma de los puntos de dentro: si no, se ve la costura
mi=cv2.erode(z['m'].astype(np.uint8),np.ones((5,5),np.uint8)).astype(np.float32)
def orilla(v):
    o=v*mi;q=mi.copy()
    for _ in range(14):b_=cv2.blur(o,(3,3));bw=cv2.blur(q,(3,3));f_=(q==0)&(bw>1e-4);o[f_]=b_[f_]/bw[f_];q[f_]=1
    return o
sx,sy=orilla(sx),orilla(sy);pe=np.concatenate([sx,sy],0);print('pendientes p99.9 %.2f'%np.percentile(np.abs(pe),99.9));pe=np.clip(128+pe/MX_*127,0,255).round().astype(np.uint8)
ma=cv2.resize(U[640:1216,1150:1494],(172,288),interpolation=cv2.INTER_AREA);ma=(np.clip(ma,0,1)*255).round().astype(np.uint8)
im={'c':webp((s*255+.5).astype(np.uint8),91),'n':webp(pe,78),'u':webp(ma,88)};print({k:len(v)//1024 for k,v in im.items()},'kB')
blob=b''.join(bl);print('mallas y luz',len(blob)//1024,'kB',{k:v[1] for k,v in ix.items()})
D=dict(ix=ix,nv=nV,w=W,h=H,fr=fr,e=[round(float(v),5) for v in EJ],m=sm,mx=MX_,b=base64.b64encode(blob).decode(),**{'i'+k:'data:image/webp;base64,'+base64.b64encode(v).decode() for k,v in im.items()})
t='// Hecho con af/mano_cua/ (exporta.py). La malla, los pesos y el tono de la piel de partida son de MakeHuman, de dominio público (CC0); las posturas, el relieve, las uñas, las venas y la manga están calculados allí\nconst CUMD='+json.dumps(D,separators=(',',':'),ensure_ascii=False)+';\n'
open('/home/claude/taller/af/common/cua_manoz_d.js','w').write(t);print('archivo',len(t)//1024,'kB')
