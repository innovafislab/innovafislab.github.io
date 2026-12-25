# exporta.py: junta la mano y la manga en un solo archivo para la web: ../webrepo/img/mano/mano.bin (gzip) y las tres texturas de la piel (webp)
import numpy as np,ctypes,gzip,json,sys,time,os
from pose import *
from coge2 import arma
from scipy.spatial import cKDTree
OUT='/home/claude/w/webrepo/img/mano/';os.makedirs(OUT,exist_ok=True);L=ctypes.CDLL(H_+'horno.so');f4=lambda a:np.ascontiguousarray(a,np.float32);pf=lambda a:a.ctypes.data_as(ctypes.POINTER(ctypes.c_float))
QA=z['Q'];TA=np.r_[QA[:,[0,1,2]],QA[:,[0,2,3]]];nv=len(j['P']);Zp=np.load(H_+'posturas.npz');XS={n:Zp['x'][i] for i,n in enumerate(Zp['n'])}
def norm(P,T):
    n=np.zeros_like(P);k=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]])
    for i in range(3):np.add.at(n,T[:,i],k)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
# direcciones repartidas por la esfera
ND=560;i=np.arange(ND);y=1-2*(i+.5)/ND;r=np.sqrt(1-y*y);DI=f4(np.c_[r*np.cos(i*2.399963),y,r*np.sin(i*2.399963)])
def hornea(P,T,p,n,t0=.6):
    tr=f4(P[T].reshape(-1,9));p,n=f4(p),f4(n);o=np.zeros((len(p),10),np.float32);L.hornea(pf(tr),len(tr),pf(p),pf(n),len(p),pf(DI),ND,ctypes.c_float(t0),pf(o));return o
# --- manga
M=np.load(H_+(sys.argv[1] if len(sys.argv)>1 else 'manga0.npz'));SP=M['P'].astype(float);NT,NS=int(M['NT']),int(M['NS']);g=np.arange(NT*(NS-1)).reshape(NS-1,NT);a=g;b=np.roll(g,-1,1);TS=np.concatenate([np.stack([a,b,b+NT],-1).reshape(-1,3),np.stack([a,b+NT,a+NT],-1).reshape(-1,3)])
SP[:,1]-=14 # recogida un poco: deja libre la muñeca al doblarla
# que mire hacia fuera
c=SP.reshape(NS,NT,3).mean(1).repeat(NT,0);nS=norm(SP,TS)
if ((SP-c)*nS).sum(1).mean()<0:TS=TS[:,[0,2,1]];nS=-nS
sk=PA[:,1]<8;kt=cKDTree(PA[sk]);PS_,NS_=PA[sk],NA[sk]
for _ in range(6):
    d,k=kt.query(SP);h=((SP-PS_[k])*NS_[k]).sum(1);m=(d<9)&(h<2.2);SP[m]+=NS_[k[m]]*(2.25-h[m])[:,None]
    G=SP.reshape(NS,NT,3);s=G.copy();s[1:-1]=.5*G[1:-1]+.125*(G[:-2]+G[2:]+np.roll(G,1,1)[1:-1]+np.roll(G,-1,1)[1:-1]);w=np.zeros(NT*NS);w[m]=1;w=w.reshape(NS,NT);w=np.maximum.reduce([w,np.roll(w,1,1),np.roll(w,-1,1),np.r_[w[1:],w[-1:]],np.r_[w[:1],w[:-1]]])[...,None];SP=(G*(1-w)+s*w).reshape(-1,3)
nS=norm(SP,TS);print('manga dentro de la piel:',int(m.sum()))
mu0=(-22,0,0);t=time.time();PO=['sue','cla','res','man'];TR=[]
RM=fk({},mu0)[IA][:3,:3]
def con(P,T,Q,U):return np.r_[P,Q],np.r_[T,U+len(P)]
for n in PO:
    V=piel(fk(arma(XS[n]),mu0),PA,WA);N=norm(V,TA);A_,B_=con(V,TA,SP@RM.T,TS);TR.append(hornea(A_,B_,V[:nv],N[:nv]))
    if n=='cla':
        VI=V@RM;A_,B_=con(VI,TA,SP,TS);SO=hornea(A_,B_,SP,nS,.9);SI=hornea(A_,B_,SP,-nS,.9)
print('horno %.0f s'%(time.time()-t),[round(float(q[:,9].mean()),3) for q in TR],round(float(SO[:,9].mean()),3),round(float(SI[:,9].mean()),3))
ES=np.array([np.pi*.2821,*(3*[2.0944*.4886]),*(2*[.7854*1.0925]),.7854*.63,.7854*1.0925,.7854*.5463])*1.02 # hasta dónde llega cada número
q8=lambda o:np.clip(np.round(o[:,:9]/ES*127),-127,127).astype(np.int8)
q16=lambda P:np.round(P*100).astype(np.int16)
W=j['W'];k=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,k,1);w/=w.sum(1,keepdims=True);w8=np.floor(w*255+.5).astype(int);w8[:,0]+=255-w8.sum(1)
AR=[('P',q16(j['P'])),('Q',j['Q'].astype(np.uint16)),('U',np.round(np.clip(j['UV'],0,1)*65535).astype(np.uint16)),('B',k.astype(np.uint8)),('W',w8.astype(np.uint8)),('T',np.stack([q8(o) for o in TR])),('S',q16(SP)),('SO',q8(SO)),('SI',q8(SI))]
hd=dict(nv=nv,nq=len(j['Q']),NT=NT,NS=NS,po=PO,es=ES.round(5).tolist(),B=B,par=[int(v) for v in PAR],H=H.round(3).tolist(),E=E.round(3).tolist(),ax=[[AX[i][q].round(5).tolist() for q in range(3)] for i in range(len(B))],
    x={n:XS[n].round(2).tolist() for n in XS},g={n:dict(c=Zp['c'][i].round(2).tolist(),p=Zp['p'][i].round(4).tolist(),f=Zp['f'][i].round(4).tolist(),w=float(Zp['w'][i])) for i,n in enumerate(Zp['n'])},ar=[])
o=0
for n,a in AR:hd['ar'].append([n,a.dtype.name,o,a.size]);o+=a.nbytes+(-a.nbytes%4)
h=json.dumps(hd,separators=(',',':')).encode();h+=b' '*(-len(h)%4);buf=np.uint32(len(h)).tobytes()+h+b''.join(a.tobytes()+b'\0'*(-a.nbytes%4) for _,a in AR)
z_=gzip.compress(buf,9);open(OUT+'mano.bin','wb').write(z_);print('mano.bin',len(buf),'→',len(z_))
from PIL import Image
c=Image.open(H_+'piel_c.png').convert('RGB');n=np.array(Image.open(H_+'piel_n.png').convert('RGB'));r=np.array(Image.open(H_+'piel_r.png').convert('L'))
R=int(os.environ.get('RES','1536'));
if R<2048:c=c.resize((R,R),Image.LANCZOS)
c.save(OUT+'piel_c.webp',quality=84,method=6)
# en gris, para no perder nada al comprimir el color: arriba, x e y del relieve; abajo, la aspereza
s=lambda a:np.array(Image.fromarray(a).resize((R,R),Image.LANCZOS)) if R!=a.shape[0] else a
Image.fromarray(np.r_[np.c_[s(n[...,0]),s(n[...,1])],np.c_[s(r),s(r)*0+128]]).save(OUT+'piel_n.webp',quality=84,method=6)
print({f:os.path.getsize(OUT+f) for f in os.listdir(OUT)})
