# coge_k2.py a0 h: el mando de la fuente, que queda a 75,5 mm de la mesa: la mano lo gira de a0-h a a0+h sin tocar la mesa, con el antebrazo por encima de ella y sin pasar de la palma hacia abajo
from coge import *
HM=-.0755;MT=float(sys.argv[3]);DA=float(sys.argv[4])
def pron(e,ra):
    u=np.array([0,1.,0])-e*e[1];u/=np.linalg.norm(u);r=ra-e*(e@ra);r/=np.linalg.norm(r);return np.degrees(np.arctan2(np.cross(u,r)@e,u@r))
NU=[np.array(BO[ib('f2-1')]['h']),np.array(BO[ib('f5-1')]['h'])]
def res2(y,a0,h,z,det=False):
    x=y[:-2];D=np.array([np.sin(y[-2])*np.cos(y[-1]),np.sin(y[-1]),np.cos(y[-2])*np.cos(y[-1])])
    p=ang(x[6:]);V=coloca(x);N=normales(V,F);r=[]
    for f,m in z['ye'].items():
        if m is None:continue
        c=V[PADK[f]].mean(0);a,ra,hh=polar(c,2);da=(a-m[0]+180)%360-180;w=m[2];r+=[(ra-z['R']+.0008)/.0006*w,np.radians(da)*z['R']/.0065*w,(hh-m[1]*.001)/.0035*w];u=c.copy();u[2]=0;u/=np.linalg.norm(u);n=N[PADK[f]].mean(0);n/=np.linalg.norm(n);r+=list((n+u)/.75*w)
    d=sdfC(V[TODO],z['R'],2,*z['h']);r+=list(np.minimum(d+.0008,0)/.0006);r+=list(np.minimum(V[TODO][:,2]-.0012,0)/.0006)
    for (n,k),v,a,s in zip(JN,x[6:],z['PRI'],z['SI']):r.append((v-a)/s)
    O=puntos(p)
    for a,b in((2,3),(3,4),(4,5)):
        for i in range(3):
            for j in range(3):r.append(min(dseg(O[a][i],O[a][i+1],O[b][j],O[b][j+1])-(RAD[a][i]+RAD[b][j])*.97,0)/.0008)
    r+=[(x[6+JN.index((f'f{f}-3',0))]-.42*x[6+JN.index((f'f{f}-2',0))])/5 for f in(2,3,4,5)]
    R0=Ro.from_rotvec(x[:3]);E=R0.apply(EJ);E/=np.linalg.norm(E);mu=x[3:6]*.01;G=huesos(p);nu=[];
    for f in(2,5):
        b=BO[ib(f'f{f}-1')];A,a=G[ib(f'f{f}-1')];nu.append(R0.apply((A@np.array(b['h'])+a)*ESC))
    ra=nu[0]-nu[1];b3=BO[ib('f3-1')];A3,a3=G[ib('f3-1')];de=R0.apply((A3@np.array(b3['h'])+a3)*ESC);de/=np.linalg.norm(de);inf=[]
    for a in(a0-h,a0,a0+h):
        Q=Ro.from_euler('z',a,degrees=True);e=Q.apply(E);w=np.degrees(np.arccos(np.clip(e@D,-1,1)));r.append(max(0,w-22)/3);m=Q.apply(mu);r.append(min(0,(m[1]-HM)-.026)/.0015);r.append(min(0,(m[1]+.055*D[1]-HM)-.045)/.0015);r.append(min(0,(m[1]+.20*D[1]-HM)-.055)/.003)
        yy=Q.apply(V[TODO])[:,1];r+=list(np.minimum(yy-HM-.001,0)/.0006)
        mt=np.degrees(np.arccos(np.clip(-Q.apply(de)@D,-1,1)));r.append(max(0,mt-MT)/3);pr=pron(e,Q.apply(ra));r.append(max(0,pr-88)/6);r.append(min(0,pr+40)/6);inf.append((a,e.round(2).tolist(),'dobla %.0f'%w,'pron %.0f'%pr,'muñeca en total %.0f'%mt,'muñeca a %.0f mm'%((m[1]-HM)*1000)))
    r+=[(y[-2]-np.radians(DA))/.25,(y[-1]-np.radians(8))/.25]
    if det:print('  hacia',D.round(2));[print('  ',*i) for i in inf]
    return np.array(r)
ZK=dict(R=.0184,h=(-.02,.0182),ye={2:(118,9.5,1),3:(72,9.5,1),4:(26,11,.5),5:None,1:(206,10,1)},PRI=[-28,0, 36,2,30,14, 36,0,32,14, 38,-3,32,14, 30,-6,36,16, 0,0,0,0,14],SI=[12,12, 15,8,14,8, 15,7,14,8, 15,7,14,8, 15,9,15,8, 24,24,22,14,11])
if __name__=='__main__':
    for a0 in map(float,sys.argv[2].split(',')):
        h=float(sys.argv[1]);best=None
        for s,ini in enumerate((np.load('/tmp/zee/coge_K_vieja.npy'),np.load('/tmp/zee/kk_a.npy'))):
            y=np.r_[ini,np.radians(34),np.radians(10)]
            y=least_squares(res2,y,args=(a0,h,ZK),max_nfev=70,x_scale=np.r_[[.2]*3,[1]*3,[10]*len(JN),[.2]*2]).x;c=.5*(res2(y,a0,h,ZK)**2).sum()
            if best is None or c<best[0]:best=(c,y)
        c,y=best;print('== a0 %.0f ± %.0f coste %.1f'%(a0,h,c));res2(y,a0,h,ZK,True);np.save('/tmp/zee/k2_%d.npy'%a0,y);z=dict(ZK,eje=2,punta=True);cuenta('K',y[:-2]);sys.stdout.flush()
