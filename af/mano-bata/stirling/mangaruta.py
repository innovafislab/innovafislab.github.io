# mangaruta.py [paso] [archivo]: ¿toca la manga (y la mano, la manga) algo del montaje en algún fotograma del camino?
from ruta import *
from mapa_ret import *
import sys;AV=sys.argv if __name__=="__main__" else [""]
D=pickle.load(open(S_+'camino.pkl','rb'));st=int(AV[1]) if len(AV)>1 else 3;zz=np.load(S_+(AV[2] if len(AV)>2 else 'manga2.npz'));NT,NS=int(zz['NT']),int(zz['NS']);PM=zz['P'].reshape(NS,NT,3)[::2,::2];ns,nt=PM.shape[:2]
g=np.arange(nt*(ns-1)).reshape(ns-1,nt);b=np.roll(g,-1,1);FM=np.concatenate([np.stack([g,b,b+nt],-1).reshape(-1,3),np.stack([g,b+nt,g+nt],-1).reshape(-1,3)]);PM=PM.reshape(-1,3);EM=np.unique(np.sort(np.r_[FM[:,[0,1]],FM[:,[1,2]],FM[:,[2,0]]],1),axis=0)
def ejes(e):
    Y=-e;Zs=np.array([0,1.,0]);Zs=u(Zs-(Zs@e)*e);return np.c_[np.cross(Y,Zs),Y,Zs]
if __name__=='__main__':
    ult='';mi=99
    for i in range(0,len(D['t']),st):
        s=D['t'][i];Rm=ejes(D['E'][i]);V=PM@Rm.T+D['O'][i];h1=s<=INST['suelta']+1e-6;h2=INST['freno']-1e-6<=s<=INST['suelta2']+1e-6;m=dict(fijo=ID3,T0=ID3,T1=ID3)
        if not h1:m['GSO']=ID3
        if s>INST['suelta2']:m['GFR']=ID3
        r=ES.choca(V,FM,EM,m)
        # la pieza que lleva, contra la manga
        if h1 or h2:
            gr='GSO' if h1 else 'GFR';q=P_ if h1 else S1;Rr=mat3(D['Q'][i])@q['R'].T;r+=ES.choca(V,FM,EM,{gr:(Rr,D['O'][i]-Rr@q['o'])})
        y=V[:,1].min();mi=min(mi,y);msg=str([(a[0],a[1],[str(c)[:14] for c in a[2]],a[3]) for a in r]) if r else ''
        if y<3:msg+=' mesa %.0f'%y
        if msg:print('t %.2f'%s,msg,flush=True)
    print('lo más bajo de la manga: %.0f mm'%mi)
