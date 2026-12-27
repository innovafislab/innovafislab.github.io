# exporta_sti.py: junta la mano, el puño del jersey, la manga de la bata y todo el movimiento en un archivo para la web: img/mano/stirling.bin (gzip); y la piel, en joven_c.webp y joven_n.webp
# Uso: python3 exporta_sti.py [carpeta de salida]
from ruta import *
import gzip,json,sys,os
from PIL import Image
OUT=sys.argv[1] if len(sys.argv)>1 else '/home/claude/w/webrepo/img/mano/';OR=np.array([30.,0,165.]) # OR: dónde está el grupo del motor (GM) en la escena en la que se ha hecho el camino, en mm
D=pickle.load(open(S_+'camino.pkl','rb'));nv=len(j['P']);Qj=j['Q'];NB_=1689;NE=5055
# la malla de base (sin subdividir), para dar sombra: las cuatro esquinas de cada cara
QB=[[int(v) for k in range(4) for v in Qj[4*f+k] if v<NB_] for f in range(len(Qj)//4)];assert all(len(q)==4 and len({int(v) for k in range(4) for v in Qj[4*f+k] if v>=NE})==1 for f,q in enumerate(QB))
W=j['W'];k=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,k,1);w/=w.sum(1,keepdims=True);w8=np.floor(w*255+.5).astype(int);w8[:,0]+=255-w8.sum(1)
q100=lambda P:np.round(np.asarray(P)*100).astype(np.int16);q50=lambda P:np.round(np.asarray(P)*50).astype(np.int16)
# la manga, con algo menos de detalle
zz=np.load(S_+'manga2.npz');NT0,NS0=int(zz['NT']),int(zz['NS']);S=zz['P'].reshape(NS0,NT0,3).astype(float)
from scipy.interpolate import RegularGridInterpolator
NT,NS=96,152;S_c=np.concatenate([S[:,-3:],S,S[:,:4]],1);f=RegularGridInterpolator((np.arange(NS0),np.arange(-3,NT0+4)),S_c,method='cubic');gi,gj=np.meshgrid(np.linspace(0,NS0-1,NS),np.arange(NT)*NT0/NT,indexing='ij');SR=f(np.stack([gi,gj],-1));print('manga',SR.shape,'se aparta como mucho',round(float(np.abs(RegularGridInterpolator((np.linspace(0,NS0-1,NS),np.arange(NT+1)*NT0/NT),np.concatenate([SR,SR[:,:1]],1))((np.repeat(np.arange(NS0)[:,None],NT0,1),np.repeat(np.arange(NT0)[None],NS0,0)))-S).max()),2),'mm')
# cuánta luz del entorno llega a cada punto de la manga con lo que tapan sus propios pliegues (0 a 1): la que se calcula en la práctica no llega a tanto detalle
import ctypes
def norm(P,T):
    n=np.zeros_like(P);k=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]])
    for i in range(3):np.add.at(n,T[:,i],k)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
rej=lambda ns,nt:(lambda g:(lambda b:np.concatenate([np.stack([g,b,b+nt],-1).reshape(-1,3),np.stack([g,b+nt,g+nt],-1).reshape(-1,3)]))(np.roll(g,-1,1)))(np.arange(nt*(ns-1)).reshape(ns-1,nt))
L_=ctypes.CDLL(H_+'horno.so');f4=lambda a:np.ascontiguousarray(a,np.float32);pf=lambda a:a.ctypes.data_as(ctypes.POINTER(ctypes.c_float));ND=420;i_=np.arange(ND);y_=1-2*(i_+.5)/ND;r_=np.sqrt(1-y_*y_);DI=f4(np.c_[r_*np.cos(i_*2.399963),y_,r_*np.sin(i_*2.399963)])
SP0=S.reshape(-1,3);T0_=rej(NS0,NT0);SPR=SR.reshape(-1,3);TR_=rej(NS,NT);nR_=norm(SPR,TR_);cR=SR.mean(1).repeat(NT,0)
if ((SPR-cR)*nR_).sum(1).mean()<0:nR_=-nR_
tr=f4(SP0[T0_].reshape(-1,9));p_,n_=f4(SPR+nR_*.15),f4(nR_);o_=np.zeros((len(p_),10),np.float32);L_.hornea(pf(tr),len(tr),pf(p_),pf(n_),len(p_),pf(DI),ND,ctypes.c_float(.5),pf(o_));KA=o_[:,9].reshape(NS,NT);print('manga, luz que ve cada punto: media %.2f, percentiles 1, 10 y 50: %s'%(KA.mean(),np.percentile(KA,[1,10,50]).round(2)))
# y un trecho más de brazo, recto, para que en una pantalla estrecha no se vea dónde acaba
MAS=14;c_=SR.mean(1);d_=c_[-1]-c_[-22];d_/=np.linalg.norm(d_);u_=SR[-1]-c_[-1];g_=np.arange(NT)/NT*2*np.pi;EX=[c_[-1]+d_*15.5*k+u_*(1+.006*k)*(1+.012*np.sin(3*g_+.35*k)*min(1,k/4)+.008*np.sin(5*g_-.5*k)*min(1,k/4))[:,None] for k in range(1,MAS+1)];SR=np.concatenate([SR,np.array(EX)]);KA=np.concatenate([KA,np.repeat(KA[-1:],MAS,0)]);NS+=MAS;print('manga hasta',SR[-1].mean(0).round(),NS)
zp=np.load(S_+'puno.npz');PU=zp['P'];PS,PT=PU.shape[:2]
# diferencias a lo largo de la primera dimensión: se comprimen mucho mejor
def dif(a,n=1):
    a=a.astype(np.int64)
    for _ in range(n):a=np.r_[a[:1],np.diff(a,axis=0)]
    assert np.abs(a).max()<32768,np.abs(a).max();return a.astype(np.int16)
Qd=D['Q'].copy()
for i in range(1,len(Qd)):
    if Qd[i]@Qd[i-1]<0:Qd[i]=-Qd[i]
# el antebrazo sale de la mano y la muñeca: se comprueba
er=max(np.linalg.norm(mat3(Qd[i])@RMU(D['MU'][i])@e0-D['E'][i]) for i in range(len(Qd)));print('antebrazo: error',round(float(er),4))
F=np.c_[np.round(D['X']*50),np.round(D['MU']*50),np.round(Qd*16000),np.round((D['O']-OR)*50)].astype(np.int64);nc=F.shape[1]
SS=int(32000/np.abs(SR).max());print('manga: 1 mm =',SS)
AR=[('P',q100(j['P'])),('Q',Qj.astype(np.uint16)),('U',np.round(np.clip(j['UV'],0,1)*65535).astype(np.uint16)),('B',k.astype(np.uint8)),('W',w8.astype(np.uint8)),('G',np.array(QB,np.uint16)),('S',dif(np.round(SR*SS).astype(np.int16).reshape(NS,-1),2)),('C',dif(q100(PU).reshape(PS,-1))),('K',np.round(np.clip(KA,0,1)*255).astype(np.uint8)),('F',dif(F,2).T.copy())]
pose=lambda q:dict(q=quat(q['R']).round(6).tolist(),o=((q['o']-OR)/1000).round(6).tolist())
I_=D['I'];hd=dict(sS=SS,nv=nv,nq=len(Qj),nb=NB_,ng=len(QB),NT=NT,NS=NS,PT=PT,PS=PS,pv=[round(float(v)/1000,5) for v in zp['v']],nf=len(F),nc=nc,fps=FPS,par=[int(v) for v in PAR],hu=['f'+b[6]+b[8] if b.startswith('finger') else 'm'+b[10] if b.startswith('meta') else b[0] for b in B],H=(H/1000).round(6).tolist(),ax=[[AX[i][q].round(5).tolist() for q in range(3)] for i in range(len(B))],e0=e0.round(5).tolist(),I={k:(v if not isinstance(v,float) else round(v,3)) for k,v in I_.items()},TD=[list(map(lambda a:round(a,3),v)) for v in I_['D']],TI=[list(map(lambda a:round(a,3),v)) for v in I_['I']],pie=pose(P_),pes=pose(S1),ar=[])
o=0
for n,a in AR:hd['ar'].append([n,a.dtype.name,o,a.size]);o+=a.nbytes+(-a.nbytes%4)
h=json.dumps(hd,separators=(',',':')).encode();h+=b' '*(-len(h)%4);buf=np.uint32(len(h)).tobytes()+h+b''.join(a.tobytes()+b'\0'*(-a.nbytes%4) for _,a in AR);zb=gzip.compress(buf,9,mtime=0);open(OUT+'stirling.bin','wb').write(zb)
print('stirling.bin',len(buf),'→',len(zb),{n:len(gzip.compress(a.tobytes(),9)) for n,a in AR},'cabecera',len(h))
if '--piel' in sys.argv or not os.path.exists(OUT+'joven_c.webp'):
    R=1536;c=Image.open(H_+'joven_c.png').convert('RGB').resize((R,R),Image.LANCZOS);c.save(OUT+'joven_c.webp',quality=86,method=6);n=np.array(Image.open(H_+'joven_n.png').convert('RGB'));r=Image.open(H_+'joven_r.png').convert('L');s=lambda a:np.array(Image.fromarray(a).resize((R,R),Image.LANCZOS));r=np.array(r.resize((R,R),Image.LANCZOS));Image.fromarray(np.r_[np.c_[s(n[...,0]),s(n[...,1])],np.c_[r,r*0+128]]).save(OUT+'joven_n.webp',quality=84,method=6)
print({f:os.path.getsize(OUT+f) for f in os.listdir(OUT)})
