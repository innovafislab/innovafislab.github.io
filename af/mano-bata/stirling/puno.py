# puno.py: el puño de punto del jersey que asoma bajo la bata: ceñido a la muñeca, en los ejes del antebrazo sin doblar. → puno.npz
from ruta import *
from mapa_ret import *
from mangaruta import ejes
NT_,S0=64,19.
d=e0;D_=np.array([0,0,1.]);D_=u(D_-(D_@d)*d);S__=np.cross(D_,d) # d: hacia el codo; D_: dorso
sk=Malla(PJ,FH);W0=np.zeros(3)
def radio(s):
    a=np.arange(NT_)/NT_*2*np.pi;dr=np.cos(a)[:,None]*S__+np.sin(a)[:,None]*D_;c=W0+d*s;o=np.tile(c,(NT_,1)).astype(np.float32);t=sk.s.run(o,dr.astype(np.float32),query='DISTANCE');return t,dr
ss=np.arange(12,131,6.);DD=pickle.load(open(S_+'camino.pkl','rb'));Rm_=np.zeros((len(ss),NT_));an=np.arange(NT_)/NT_*2*np.pi;DR=np.cos(an)[:,None]*S__+np.sin(an)[:,None]*D_
# lo más que abulta la piel en todo el camino, vista desde el antebrazo
for i in range(0,len(DD['t']),6):
    Rh=mat3(DD['Q'][i]);F_=Rh@RMU(DD['MU'][i]);m_=Malla((manoV(DD['X'][i],Rh,DD['O'][i],DD['MU'][i])-DD['O'][i])@F_,FH)
    for k,s in enumerate(ss):
        t=m_.s.run(np.tile(d*s,(NT_,1)).astype(np.float32),DR.astype(np.float32),query='DISTANCE');t=np.where(t>60,0,t);Rm_[k]=np.maximum(Rm_[k],t)
u_=[k for k in range(len(ss)) if Rm_[k].min()>5];ku=u_[-1];print('la piel llega a',ss[ku])
for k in range(ku+1,len(ss)):Rm_[k]=Rm_[ku]+.055*(ss[k]-ss[ku])
R=Rm_;radio=lambda s:(None,DR);print('radio máximo de la piel: a',ss[[0,1,2,3,5]],[(round(float(R[i].min()),1),round(float(R[i].max()),1)) for i in(0,1,2,3,5)])
# la tela no entra en los huecos: envolvente convexa de cada sección, suavizada a lo largo
from scipy.spatial import ConvexHull
def envuelve(r):
    a=np.arange(NT_)/NT_*2*np.pi;p=np.c_[r*np.cos(a),r*np.sin(a)];h=ConvexHull(p);n=h.equations[:,:2];c=h.equations[:,2];q=np.c_[np.cos(a),np.sin(a)];k=q@n.T;t=np.where(k>1e-6,-c/np.maximum(k,1e-6),1e9).min(1);return t
R=np.array([envuelve(r) for r in R]);from scipy.ndimage import gaussian_filter
R=gaussian_filter(R,(.8,1.2),mode=('nearest','wrap'))
def rs(s):i=np.clip((s-ss[0])/6.,0,len(ss)-1.001);k=int(i);f=i-k;return R[k]*(1-f)+R[k+1]*f
# perfil: por dentro, un trocito; el borde, redondo; y por fuera. (s, separación de la piel)
PF=[(S0+9,.6),(S0+4,.6),(S0+1.2,.7),(S0+.25,1.1),(S0,1.7),(S0+.3,2.3),(S0+1.2,2.7)]+[(S0+x,2.8) for x in(3,5.5,8.5,12,16,20,25,31,38,46,55,65,76,88,100,110)]
P=[];U_=[];L=0;ant=None
for s,g in PF:
    r=rs(s)+g+.45*np.sin(3*np.arange(NT_)/NT_*2*np.pi+s*.05)*min(1,max(0,(s-S0-10)/20));_,dr=radio(s);q=d*s+dr*r[:,None];P.append(q);L+=0 if ant is None else float(np.linalg.norm(q-ant,axis=1).mean());ant=q;U_.append(L)
P=np.array(P);np.savez(S_+'puno.npz',P=P.astype(np.float32),v=np.array(U_,np.float32),s=np.array([q[0] for q in PF],np.float32));print(P.shape,'radio exterior',[round(float(np.linalg.norm(P[i]-d*PF[i][0],axis=1).max()),1) for i in(7,12,18,-1)])
if __name__=='__main__':
    n,m=P.shape[:2];g=np.arange(m*(n-1)).reshape(n-1,m);b=np.roll(g,-1,1);FP=np.concatenate([np.stack([g,b,b+m],-1).reshape(-1,3),np.stack([g,b+m,g+m],-1).reshape(-1,3)]);EP=np.unique(np.sort(np.r_[FP[:,[0,1]],FP[:,[1,2]],FP[:,[2,0]]],1),axis=0)
    zz=np.load(S_+'manga2.npz');NT,NS=int(zz['NT']),int(zz['NS']);PM=zz['P'].reshape(NS,NT,3)[:110:2,::2];ns,nt=PM.shape[:2];g=np.arange(nt*(ns-1)).reshape(ns-1,nt);b=np.roll(g,-1,1);FM=np.concatenate([np.stack([g,b,b+nt],-1).reshape(-1,3),np.stack([g,b+nt,g+nt],-1).reshape(-1,3)]);PM=PM.reshape(-1,3);EM=np.unique(np.sort(np.r_[FM[:,[0,1]],FM[:,[1,2]],FM[:,[2,0]]],1),axis=0)
    D=pickle.load(open(S_+'camino.pkl','rb'));sur=PJ[:,1]>-200;FH2=FH[(PJ[FH][:,:,1]>-14).any(1)];EH2=np.unique(np.sort(np.r_[FH2[:,[0,1]],FH2[:,[1,2]],FH2[:,[2,0]]],1),axis=0)
    for i in range(0,570,10):
        Rm=ejes(D['E'][i]);V=PM@Rm.T+D['O'][i];Rh=mat3(D['Q'][i]);C_=P.reshape(-1,3)@(Rh@RMU(D['MU'][i])).T+D['O'][i];VH=manoV(D['X'][i],Rh,D['O'][i],D['MU'][i]);mm=Malla(V,FM);mp=Malla(C_,FP);mh=Malla(VH,FH)
        a=[len(mm.corta(C_,EP)[0]),len(mp.corta(V,EM)[0])];b_=[len(mm.corta(VH,EH2)[0]),len(mh.corta(V,EM)[0])];c_=[len(mp.corta(VH,EH)[0]),len(mh.corta(C_,EP)[0])]
        if any(a+b_+c_):
            q=mh.corta(C_,EP)[1];qs=((q-D['O'][i])@(Rh@RMU(D['MU'][i])))@d if len(q) else [];print('t %.2f'%D['t'][i],D['MU'][i].round(0),'puño-manga',a,'mano-manga',b_,'mano-puño',c_,'a' if len(q) else '',np.round([min(qs),max(qs)],0) if len(q) else '')
