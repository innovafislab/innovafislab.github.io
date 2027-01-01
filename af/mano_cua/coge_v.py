# coge_v.py: la mano izquierda coge el polarizador por el vástago, con el pulgar por delante y el índice por detrás, pegados al canto del disco, y los otros tres dedos recogidos. Se calcula como derecha, en un espejo (x al revés): la palma, hacia +x; el pulgar, hacia +z; el disco, hacia +y. En la mesa la palma mira al suelo (+x es hacia arriba); en el banco, el pulgar queda arriba y el vástago entra en su columna hasta que los dedos llegan a la boca
from coge import *
from disco import sdfm,cap
RV=.0050;YB=-.0766-.0200 # la boca de la columna, en el marco del disco, al soltarlo
vas=lambda P:cap(P,(0,-.070,0),(0,-.1142,0),RV)
todo=lambda P:np.minimum(sdfm(P),vas(P))
def columna(P):
    r=np.hypot(P[:,0],P[:,2])-.0120;h=P[:,1]-YB;return np.where((r>0)|(h>0),np.hypot(np.maximum(r,0),np.maximum(h,0)),np.maximum(r,h))
PV=dict(zip(JN,[-26,-4, 40,0,40,16, 62,0,78,36, 66,-3,82,38, 66,-7,78,36, 0,0,0,-6,14]));SV=dict(zip(JN,[7,7, 11,6,12,5, 9,5,9,6, 9,5,9,6, 10,6,10,6, 26,26,22,12,10]))
Y0=-.0848;MV={2:(.0030,Y0,-.0050),1:(.0030,Y0+.0005,.0050)}
def resv(x,EO,kp=1.):
    p=ang(x[6:]);V=coloca(x);N=normales(V,F);r=[]
    for f,m in MV.items():
        ids=PADK[f];c=V[ids].mean(0);s=-1 if f==2 else 1;r+=[(c[0]-m[0])/.0022,(c[1]-m[1])/.0016,(c[2]-m[2]+s*.0006)/.0005];n=N[ids].mean(0);n/=np.linalg.norm(n);r+=list((n-np.array([0,0,-s]))/(.42,.42,.30))
    W=V[TODO];r+=list(np.minimum(todo(W)+.0009,0)/.0006*kp);r+=list(np.minimum(columna(W)-.0015,0)/.0010*kp);r+=list(np.minimum(W[:,0]+.0116,0)/.0006*kp);b=W[:,1]+.1275;r+=list(np.where(W[:,2]<.041,np.minimum(b,0),0)/.0008*kp) # con el polarizador puesto, la mano no llega al carril del banco
    for n,v in zip(JN,x[6:]):r.append((v-PV[n])/SV[n])
    O=puntos(p)
    for a,b in((2,3),(3,4),(4,5)):
        for i in range(3):
            for j in range(3):r.append(min(dseg(O[a][i],O[a][i+1],O[b][j],O[b][j+1])-(RAD[a][i]+RAD[b][j])*.95,0)/.0008)
    for f in(2,3):
        for i in range(3):
            for j in range(3):r.append(min(dseg(O[1][i],O[1][i+1],O[f][j],O[f][j+1])-(RAD[1][i]+RAD[f][j])*.97,0)/.0010 if not(f==2 and i==2 and j==2) else 0)
    r+=[(x[6+JN.index((f'f{f}-3',0))]-.45*x[6+JN.index((f'f{f}-2',0))])/6 for f in(2,3,4,5)]
    r+=list((Ro.from_rotvec(x[:3]).as_matrix()@EJ-EO)/.13);r.append((pron(x)-PN)/5);return np.array(r)
# pronación en el banco, con el vástago de pie (0, el pulgar arriba); en la mesa son 90 más
PN=float(sys.argv[2]) if __name__=='__main__' and len(sys.argv)>2 else 20.
def pron(x):
    p=ang(x[6:]);G=huesos(p);R0=Ro.from_rotvec(x[:3]).as_matrix();e=R0@EJ;e=e/np.linalg.norm(e);k=[]
    for f in(2,5):b=BO[ib(f'f{f}-1')];A,a=G[ib(f'f{f}-1')];k.append(R0@(A@np.array(b['h'])+a))
    ra=k[0]-k[1];u=np.array([0,1,0])-e*e[1];q=ra-e*(e@ra);return np.degrees(np.arctan2(np.cross(u,q)@e,u@q))
if __name__=='__main__':
    EO=np.array([float(v) for v in sys.argv[1].split(',')]);EO/=np.linalg.norm(EO);best=None;x0=np.load('coge_P.npy');A0=Ro.from_rotvec(x0[:3])
    for s in range(7):
        rg=np.random.default_rng(s);x=np.r_[(Ro.from_rotvec(rg.normal(0,.22 if s else 0,3))*A0).as_rotvec(),x0[3:6]+np.array([0,-8.5,0])+rg.normal(0,.8 if s else 0,3),[PV[n]+rg.normal(0,.3 if s else 0)*SV[n] for n in JN]]
        for kp in(.25,1.,2.):x=least_squares(resv,x,args=(EO,kp),max_nfev=50,x_scale=np.r_[[.2]*3,[1]*3,[10]*len(JN)]).x
        c=.5*(resv(x,EO,1.)**2).sum();V=coloca(x);W=V[TODO];print(s,'coste %.1f'%c,'metido %.2f mm, columna %.2f, mesa %.2f'%(todo(W).min()*1000,columna(W).min()*1000,(W[:,0].min()+.0124)*1000),flush=True)
        if best is None or c<best[0]:best=(c,x)
    x=best[1];np.save('coge_V.npy',x);V=coloca(x);N=normales(V,F);p=ang(x[6:]);print({a:np.round(v,0).tolist() for a,v in p.items()})
    for f in range(1,6):c=V[PADK[f]].mean(0)*1000;n=N[PADK[f]].mean(0);print('  yema',f,c.round(1),'normal',(n/np.linalg.norm(n)).round(2))
    R0=Ro.from_rotvec(x[:3]).as_matrix();print('  antebrazo',(R0@EJ).round(2),'muñeca (mm)',(x[3:6]*10).round(0))
