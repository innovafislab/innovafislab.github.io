# pre.py: la mano ya en postura, con la luz del laboratorio y sus sombras (embree), para ajustar la piel antes de llevarla a la página
import json,numpy as np,cv2
from embreex import rtcore_scene as rs
from embreex.mesh_construction import TriangleMesh
EA=json.load(open('/tmp/env_app.json'));G=np.array([q[:7] for q in EA['g']]);UB=np.array(EA['ub'])
DL=[(q[:3],q[3:6]) for q in G if True];NA=104
for i in range(NA):
    y=1-2*(i+.5)/NA;r=np.sqrt(1-y*y);f=i*2.399963
    if y<0:DL.append((np.array([r*np.cos(f),y,r*np.sin(f)]),UB*4*np.pi/NA))
LD=np.array([d for d,_ in DL]);LC=np.array([c for _,c in DL])
def cuT(c,viv=.36):
    l=c@np.array([.2126,.7152,.0722]);M=c.max(-1)+1e-5;mn=c.min(-1);t=np.clip((1-mn/M-.5)/.5,0,1);s=t*t*(3-2*t);k=1.10-s*(viv-.14*l/M);c=np.maximum(l[...,None]+(c-l[...,None])*k[...,None]-.00787,0);return np.minimum(c*(c*3.17066+.77363)/(c*(c*3.16581+.97226)+.28478),1)
Z=np.load('/home/claude/w/mano/mapas.npz');CT=Z['C'];HT=Z['H'];UT=Z['U']
hx=cv2.Sobel(HT,cv2.CV_32F,1,0,ksize=3,scale=1/8);hy=cv2.Sobel(HT,cv2.CV_32F,0,1,ksize=3,scale=1/8)
def samp(I,u):
    x=u[:,0]-.5;y=u[:,1]-.5;x0=np.clip(np.floor(x).astype(int),0,I.shape[1]-2);y0=np.clip(np.floor(y).astype(int),0,I.shape[0]-2);a=(x-x0);b=(y-y0);I=I.reshape(I.shape[0],I.shape[1],-1);a=a[:,None];b=b[:,None];return I[y0,x0]*(1-a)*(1-b)+I[y0,x0+1]*a*(1-b)+I[y0+1,x0]*(1-a)*b+I[y0+1,x0+1]*a*b
class Esc:
    def __init__(s):s.T=[];s.N=[];s.U=[];s.C=[];s.k=[]
    def mano(s,V,Fq,Nv,uv): # V en metros
        t=np.r_[Fq[:,[0,1,2]],Fq[:,[0,2,3]]];s.T.append(V[t]);s.N.append(Nv[t]);s.U.append(np.r_[uv[:,[0,1,2]],uv[:,[0,2,3]]]);s.C.append(np.zeros((len(t),4)));s.k.append(np.ones(len(t),int))
    def pieza(s,V,Fq,col,rug=.5):
        t=np.r_[Fq[:,[0,1,2]],Fq[:,[0,2,3]]] if Fq.shape[1]==4 else Fq;fn=np.cross(V[t[:,1]]-V[t[:,0]],V[t[:,2]]-V[t[:,0]]);n=np.zeros_like(V)
        for j in range(3):np.add.at(n,t[:,j],fn)
        n/=np.maximum(np.linalg.norm(n,axis=1),1e-15)[:,None];fu=fn/np.maximum(np.linalg.norm(fn,axis=1),1e-15)[:,None];nn=n[t];pl=(nn*fu[:,None]).sum(-1,keepdims=True)<.8;nn=np.where(pl,fu[:,None],nn);s.T.append(V[t]);s.N.append(nn);s.U.append(np.zeros((len(t),3,2)));s.C.append(np.tile(np.r_[col,rug],(len(t),1)));s.k.append(np.zeros(len(t),int))
    def fin(s):
        s.T=np.concatenate(s.T).astype(np.float32);s.N=np.concatenate(s.N);s.U=np.concatenate(s.U);s.C=np.concatenate(s.C);s.k=np.concatenate(s.k);s.sc=rs.EmbreeScene();TriangleMesh(s.sc,s.T);return s
def mira(E,az,el,c,ancho,W=700,H=600,ss_=1,dist=1.2,sss=1.,rel=1.,fondo=(.80,.82,.83),ex=1.):
    W*=ss_;H*=ss_;d=np.array([np.sin(az)*np.cos(el),np.sin(el),np.cos(az)*np.cos(el)]);x=np.cross([0,1,0],d);x/=np.linalg.norm(x);y=np.cross(d,x);O=np.array(c)+d*dist
    X,Y=np.meshgrid((np.arange(W)+.5-W/2)/W*ancho,-(np.arange(H)+.5-H/2)/W*ancho);D=(np.array(c)+X[...,None]*x+Y[...,None]*y-O).reshape(-1,3);D/=np.linalg.norm(D,axis=1)[:,None]
    r=E.sc.run(np.tile(O,(len(D),1)).astype(np.float32),D.astype(np.float32),output=1);i=r['primID'];ok=np.where(i>=0)[0];i=i[ok];a,b=r['u'][ok].astype(float),r['v'][ok].astype(float);q=1-a-b;B=np.stack([q,a,b],1)[...,None];n=(E.N[i]*B).sum(1);n/=np.linalg.norm(n,axis=1)[:,None];p=(E.T[i]*B).sum(1);V=-D[ok];uv=(E.U[i]*B).sum(1);k=E.k[i]==1
    alb=E.C[i][:,:3].copy();rug=E.C[i][:,3].copy();ng=n.copy();un=np.zeros(len(i))
    if k.any():
        alb[k]=np.clip(samp(CT,uv[k]),0,1);un[k]=samp(UT,uv[k])[:,0];gx=samp(hx,uv[k])[:,0]*rel;gy=samp(hy,uv[k])[:,0]*rel # pendiente, en mm por píxel del mapa
        T=E.T[i[k]].astype(float)*1000;U=E.U[i[k]];e1=T[:,1]-T[:,0];e2=T[:,2]-T[:,0];u1=U[:,1]-U[:,0];u2=U[:,2]-U[:,0];de=u1[:,0]*u2[:,1]-u2[:,0]*u1[:,1];de=np.where(np.abs(de)<1e-9,1e-9,de);Pu=(e1*u2[:,1:2]-e2*u1[:,1:2])/de[:,None];Pv=(e2*u1[:,:1]-e1*u2[:,:1])/de[:,None];nn=n[k]
        # gradiente de la altura sobre la superficie
        A=(Pu*Pu).sum(1);Bm=(Pu*Pv).sum(1);C_=(Pv*Pv).sum(1);dt=np.maximum(A*C_-Bm*Bm,1e-12);gu=(C_*gx-Bm*gy)/dt;gv=(A*gy-Bm*gx)/dt;gr=gu[:,None]*Pu+gv[:,None]*Pv;gr-=nn*(gr*nn).sum(1)[:,None];l=np.linalg.norm(gr,axis=1);gr*=np.minimum(1,.9/np.maximum(l,1e-9))[:,None];nn=nn-gr;n[k]=nn/np.linalg.norm(nn,axis=1)[:,None]
        rug[k]=.50-.30*un[k]
    # luz: una dirección cada vez, con su sombra; la piel difumina el paso de la luz a la sombra, más en el rojo
    E_=np.zeros((len(i),3));Sp=np.zeros((len(i),3));nv=np.clip((n*V).sum(1),1e-3,1);a2=rug**4;o=(p+ng*.0005).astype(np.float32);wr=np.array([.30,.11,.05])*sss
    for d_,c_ in zip(LD,LC):
        cg=(ng@d_);v=E.sc.run(o,np.tile(d_,(len(o),1)).astype(np.float32),output=1)['primID']<0;v=np.where(cg>-.05,v,False)*1.;cn=n@d_
        for ch in range(3):
            w=np.where(k,wr[ch],0);mz=cn*(1-w)+cg*w if True else cn;E_[:,ch]+=c_[ch]*np.where(k,np.clip((mz+w)/(1+w),0,1)**1.0/(1+w*.35)*v,np.clip(cn,0,1)*v)
        h=V+d_;h/=np.linalg.norm(h,axis=1)[:,None];nh=np.clip((n*h).sum(1),0,1);vh=np.clip((V*h).sum(1),0,1);nl=np.clip(cn,0,1);a2l=np.minimum(a2+.02,1);Dg=a2l/(np.pi*(nh*nh*(a2l-1)+1)**2);kq=(rug+1)**2/8;Gv=nl/(nl*(1-kq)+kq)/(nv*(1-kq)+kq);F0=np.where(k,.028+.02*un,.04);Fr=F0+(1-F0)*(1-vh)**5;Sp+=(Dg*Gv*Fr/4*v)[:,None]*c_
    C=alb*E_/np.pi+Sp*np.where(k,.95,.7)[:,None];im=np.tile(np.array(fondo),(W*H,1)).astype(float);im[ok]=cuT(C*ex);im=im.reshape(H,W,3)
    if ss_>1:im=im.reshape(H//ss_,ss_,W//ss_,ss_,3).mean((1,3))
    return (np.clip(im,0,1)*255+.5).astype(np.uint8)
