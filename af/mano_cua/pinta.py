# pinta.py: uñas y color, y los dos mapas que van a la página
import sys
if __name__=='__main__' and '--solo' in sys.argv:
    exec(open('piel.py').read().split("Hh=np.zeros(len(ok));CAV=")[0]);z=np.load('/tmp/piel_a.npz');Hh,CAV,ROJ,VEN,CD=[z[k] for k in('Hh','CAV','ROJ','VEN','CD')];g=lambda d,s:np.exp(-(d/s)**2)
else:from piel import *
from matplotlib.path import Path as MPath
UN=np.zeros(len(ok));LU=np.zeros(len(ok));BL=np.zeros(len(ok));DB=np.full(len(ok),9.);UX=np.zeros(len(ok));UY=np.zeros(len(ok));FU=np.zeros(len(ok),int)
for f,u in UNA.items():
    rad=10.5 if f==1 else 7.6 if f<5 else 6.4;j=DE[f]['j'][DE[f]['s']>DE[f]['L'][1]-2];q=P[j]-u['c'];x2=np.arctan2(q@u['l'],q@u['n']+rad)*rad;y=q@u['d'];B=u['B'].copy();B[:,0]=np.arctan2(B[:,0],u['hn']+rad)*rad
    x0=(B[:,0].max()+B[:,0].min())/2;w=np.ptp(B[:,0])/2-(.25 if f==1 else .15);y0,y1=B[:,1].min()+.15,B[:,1].max()-(.2 if f<5 else -.6);u.update(x0=x0,w=w,y0=y0,y1=y1,rad=rad)
    # contorno: raíz redondeada, lados casi rectos, punta redondeada
    t=np.linspace(0,1,60);R0=.62*w;R1=.70*w;lado=lambda s:w*(1-.05*np.cos(np.pi*s)) # algo más estrecha en la raíz
    n1=2.15;raiz=[(x0+w*.97*np.sign(np.cos(a))*abs(np.cos(a))**(2/n1),y0+R0*1.1-R0*1.1*abs(np.sin(a))**(2/n1)) for a in np.linspace(np.pi,0,160)];punta=[(x0+w*1.03*np.sign(np.cos(a))*abs(np.cos(a))**(2/2.5),y1-R1*.95+R1*.95*abs(np.sin(a))**(2/2.5)) for a in np.linspace(0,np.pi,160)]
    C=np.array(raiz+punta);C=np.r_[C,C[:1]];s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(C,axis=0),axis=1))];tt=np.linspace(0,s[-1],700);C=np.stack([np.interp(tt,s,C[:,k]) for k in(0,1)],1);X=np.c_[x2,y];d=cKDTree(C).query(X)[0];de=MPath(C).contains_points(X);d=np.where(de,-d,d);cara=q@u['n']>-6;d=np.where(cara&(N[j]@u['n']>.02),d,9.)
    DB[j]=np.minimum(DB[j],d);UX[j]=(x2-x0)/w;UY[j]=(y-y0)/(y1-y0);FU[j]=f;LUr=.24 if f==1 else .17 if f<4 else .11;lu=ss(.35,-.35,(np.hypot((x2-x0)/(w*.78),(y-(y0-w*.30))/(w*.30+LUr*(y1-y0)+.8))-1)*4);LU[j]=np.maximum(LU[j],lu)
    print('uña',f,'ancho %.1f, de %.1f a %.1f'%(2*w,y0,y1))
UN=ss(.10,-.10,DB)
j=np.where(DB<8)[0];d=DB[j];yy_=UY[j];borde=ss(.955,.985,yy_+.030*UX[j]**2);prox=ss(.30,.0,yy_) # la piel monta sobre la raíz y los lados; en la punta, la uña asoma
piel=(1-borde);Hh[j]=Hh[j]*(1-g(np.minimum(d,0)*0+np.maximum(d,0),1.2)*.8)*(1-UN[j])
Hh[j]+=piel*(-.30*g(d-.05,.32)+.17*g(d-.95,.66)*(d>0)+.10*prox*g(d-.55,.40)*(d>0)) # surco y repliegue
Hh[j]+=borde*(.30*ss(.25,-.12,d)-.30*g(d-.30,.28)) # el borde libre
Hh[j]+=UN[j]*(.006*np.sin(UX[j]*31+.8*np.sin(UX[j]*9))+.012*fbm(P[j],2.5,2,90))
CAV[j]=CAV[j]*(1-UN[j])+piel*g(d-.08,.34)*.70+borde*g(d-.22,.22)*.8
# cutícula: piel fina, algo más clara y reseca, junto a la raíz
CUT=np.zeros(len(ok));CUT[j]=piel*prox*g(d-.34,.22)
# ---- color. Punto de partida: la fotografía, sin sus manchas de compresión
im=cv2.cvtColor(cv2.imread(SKIN),cv2.COLOR_BGR2RGB).astype(np.float32)/255;im=np.where(im<=.04045,im/12.92,((im+.055)/1.055)**2.4)
x=OU[:,0]*498;yv=(1-OU[:,1])*405;fr_=x>=410;px=np.where(fr_,x-410+8,x+725);py=np.where(fr_,yv+270,yv+1630)
# las islas, sin que el fondo se cuele por los bordes al difuminar
MK=np.zeros((2048,2048),np.float32);uv0=CU[QC]*np.array([498,405]);uv0=np.stack([uv0[...,0],405-uv0[...,1]],-1);k=uv0[:,:,0].max(1)>=410;uv0=uv0+np.where(k[:,None,None],np.array([8-410,270]),np.array([725,1630]));_,mk,_=raster(uv0,np.ones((len(uv0),4,1)),2048,2048);MK=cv2.erode(mk.astype(np.uint8),np.ones((3,3),np.uint8)).astype(np.float32)
bl=lambda s:cv2.GaussianBlur(im*MK[...,None],(0,0),s)/np.maximum(cv2.GaussianBlur(MK,(0,0),s),1e-4)[...,None]
sm=lambda I:np.stack([map_coordinates(I[...,c],[py-.5,px-.5],order=1) for c in range(3)],1)
c1,c2,c3=sm(bl(1.3)),sm(bl(5.)),sm(bl(22.));COL=c1*.50+c2*.35+c3*.15
lum=lambda c:c@np.array([.2126,.7152,.0722])
# un solo tono de fondo, dorso algo más tostado que la palma; de la foto se queda lo que varía
D1=np.array([.395,.248,.190]);P1=np.array([.462,.300,.240]);ba=P1+(D1-P1)*ss(-.45,.35,CD)[:,None];med=np.array([np.median(COL[CD>.3],0),np.median(COL[CD<-.3],0)]);ref=med[1]+(med[0]-med[1])*ss(-.45,.35,CD)[:,None];ra=np.clip(COL/ref,.45,1.9)
# cerca de la uña la foto trae un manchón blanco: allí, solo el tono de fondo
ce=ss(6.5,2.5,DB)[:,None];yem=np.zeros(len(ok))
for f in range(1,6):D_=DE[f];yem[D_['j']]=np.maximum(yem[D_['j']],ss(D_['L'][1]+4,D_['L'][2]-5,D_['s'])*D_['w'])
ra=1+(ra-1)*(1-ce)*(1-.6*yem[:,None])*.95;COL=ba*ra
mul=lambda k,c:1+np.clip(k,0,1)[:,None]*(np.array(c)-1)
COL=COL*mul(ROJ*.55,[.93,.76,.74])*mul(yem*.75,[1.04,.84,.82])*mul(VEN*.50,[.80,.93,.97])*mul(CAV*.62,[.74,.52,.46])
# manchas suaves, pecas y algún lunar
COL=COL*(1+.10*fbm(P,11.,3,100)[:,None]*np.array([.6,1.,1.1]))*(1+.07*fbm(P,2.2,3,110)[:,None]*np.array([.7,1.,1.]))
rg=np.random.default_rng(3);dj=np.where((CD>.35)&(DB>5))[0];pc=P[rg.choice(dj,46,replace=False)];r=np.r_[rg.uniform(.28,.55,43),[.75,.6,.85]];k=np.r_[rg.uniform(.08,.26,43),[.55,.42,.38]]
for q,a,b in zip(pc,r,k):d=np.linalg.norm(P-q,axis=1);x=d<4*a;COL[x]*=mul(b*np.exp(-(d[x]/a)**4),[.55,.42,.36])
# uña: lecho rosado, media luna, borde blanco; al apretar, la parte de la punta se queda más blanca
ROS=np.array([.520,.285,.235]);LUN=np.array([.610,.430,.375]);BLA=np.array([.660,.575,.480]);PAL=np.array([.590,.385,.320]);c=np.tile(ROS,(len(ok),1));c=c*(1+.10*fbm(P,4.,2,120)[:,None]);c=c+(PAL-c)*(ss(.52,.90,UY)*.62)[:,None];c=c+(LUN-c)*(LU*.72)[:,None];li=ss(.885,.925,UY+.055*UX**2);c=c+(BLA-c)*(li*.88)[:,None];c=c*mul(g(UY+.055*UX**2-.895,.018)*.35,[.86,.66,.60]);c=c*(1-.10*ss(.72,1.,np.abs(UX)))[:,None]
COL=COL*(1-UN[:,None])+c*UN[:,None];COL=COL*mul(g(DB-.10,.34)*(1-li*.7)*.42*(DB<8),[.62,.42,.36]);COL=COL+(np.array([.53,.36,.29])-COL)*(CUT*.40)[:,None]
# ---- vello del dorso: pelos finos, cortos y tumbados hacia el meñique (quitado: a esta finura parecían arañazos)
PEL=np.zeros(len(ok))
if 0:
    zo=(np.where((N@dor>.35),1.,0)*np.clip(fr,0,1)*ss(.0,30.,P@el+18));
    for f in(2,3,4,5):D_=DE[f];zo[D_['j']]=np.maximum(zo[D_['j']],(np.cos(D_['th'])>.55)*(D_['s']>4)*(D_['s']<D_['L'][0]-7)*.9*(D_['w']>.9))
    ca=np.where(zo>.02)[0];pr=zo[ca]*np.where((xx[ca]<1150)|(yy[ca]<600),1,0);pr/=pr.sum();n=430;ra_=rg.choice(ca,n,p=pr);tP=cKDTree(P[do]);ln=[]
    for q0 in P[ra_]:
        L=rg.uniform(3.,7.5);dirr=unit(dm*.75+el*.8+rg.normal(0,.28,3));cu=rg.normal(0,.10);la=np.cross(dirr,dor);t=np.linspace(0,1,14)[:,None];q=q0+L*t*dirr+cu*L*t**2*la;q=P[do][tP.query(q)[1]];ln.append((q,rg.uniform(.35,.9)))
    A=np.concatenate([q for q,_ in ln]);Wq=np.concatenate([k*np.linspace(1,.25,14) for _,k in ln]);seg=np.concatenate([np.r_[np.diff(q,axis=0),[[0,0,0]]] for q,_ in ln]);t=cKDTree(A);d,i=t.query(P[do],distance_upper_bound=1.2);x=np.isfinite(d);jx=do[x];i=i[x];a=A[i];u=seg[i];l=(u**2).sum(1);tt=np.clip(((P[jx]-a)*u).sum(1)/np.maximum(l,1e-9),0,1);d=np.linalg.norm(P[jx]-a-tt[:,None]*u,axis=1);PEL[jx]=np.exp(-(d/.11)**2)*Wq[i]
COL=COL*mul(PEL*.62,[.42,.34,.28])
# ---- de vuelta a la imagen
def llena(v,ch):
    I=np.zeros((H*W,ch),np.float32);I[ok]=v.reshape(len(ok),ch);I=I.reshape(H,W,ch);k=m.astype(np.float32);out=I.copy();q=k.copy()
    for _ in range(26):b=cv2.blur(out,(3,3)).reshape(H,W,ch);bw=cv2.blur(q,(3,3));f=(q==0)&(bw>1e-4);out[f]=b[f]/bw[f][:,None];q[f]=1
    out[q==0]=v.reshape(len(ok),ch).mean(0);return out
C=llena(COL.astype(np.float32),3);Hm=llena(Hh.astype(np.float32),1)[...,0];LI=llena(UN.astype(np.float32),1)[...,0];np.savez_compressed('mapas.npz',C=C,H=Hm,U=LI,m=m)
s=np.clip(C,0,1);s=np.where(s<=.0031308,s*12.92,1.055*s**(1/2.4)-.055);cv2.imwrite('color.png',cv2.cvtColor((s*255+.5).astype(np.uint8),cv2.COLOR_RGB2BGR));cv2.imwrite('altura.png',np.clip(128+Hm*160,0,255).astype(np.uint8));print('altura',np.percentile(Hh,[.1,1,50,99,99.9]).round(3))
