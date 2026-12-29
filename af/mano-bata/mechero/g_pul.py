# g_pul.py : cómo se aprietan los pulsadores de calibrar del medidor: con la yema del índice. Ejes: los del medidor (mm), con el origen en el centro del borde de abajo del frente; z, hacia fuera
from coge import *;from ver import *;from nube import *;import pickle,sdf,sys
from multiprocessing import Pool
PX=lambda w:(w-.5)*209.;BX=(PX(.448),PX(.572));PY=lambda v:15+218*(1-v);BY=PY(.782);BZ=4.2
LAY=dict(S=(-312.,-55.,.36),T=(-183.,-150.,.32));ESC={}
def esc_(k):
    if k in ESC:return ESC[k]
    x,z,g=LAY[k];_,G=carga(k+'1.json');Rm=RO.from_euler('y',g).as_matrix();c=np.array([x,0,z]);P,N=nube(G,('medidor','crono','otro','motor'),2.4,lambda p:(np.abs(p-(c+[60,130,120]))<[330,170,280]).all(1));P=(P-c)@Rm;N=N@Rm
    # fuera, los pulsadores
    q=(np.abs(P[:,1]-BY)<9)&(P[:,2]>-1)&(P[:,2]<8)&(np.minimum(np.abs(P[:,0]-BX[0]),np.abs(P[:,0]-BX[1]))<9);ESC[k]=dict(R=Rm,c=c,G=G,N=Nube(P[~q],N[~q]));return ESC[k]
def bots(V):return np.minimum.reduce([sdf.cil(np.stack([V[:,0]-b,V[:,2],V[:,1]-BY],1),6.6,-2,4.2) for b in BX])
def todo(k):
    E=esc_(k);return lambda V:np.minimum.reduce([E['N'].d(V),bots(V),V[:,2]+2.,V[:,1]-1.])
# las pantallas, a la vista: nada de la mano a menos de r mm de las líneas que van de ellas a la cámara
def libra(k,V,r=9.):
    E=esc_(k);cam=(CAM[k][0]-E['c'])@E['R'];d=np.full(len(V),20.)
    for x,y in((PX(.36),PY(.38)),(PX(.55),PY(.38)),(PX(.36),PY(.5725)),(PX(.55),PY(.5725))):
        a=np.array([x,y-6,0.]);v=u(cam-a);q=V-a;s=q@v;d=np.minimum(d,np.where(s>2,np.linalg.norm(q-s[:,None]*v,axis=1)-r,20.))
    return d
def mallaM(k):
    E=esc_(k);L=[];co={'motor':(.55,.57,.66),'medidor':(.35,.40,.55),'crono':(.9,.6,.2),'otro':(.3,.42,.36)}
    for n,c in co.items():
        for V,T,i,tr in E['G'].get(n,[]):
            m=V[T].mean(1);q=(np.abs(m-(E['c']+[60,130,120]))<[430,190,330]).all(1)
            if q.any():L.append(((V-E['c'])@E['R'],T[q],c,.3 if tr else 0))
    V,T=caja((-500,-1,-300),(600,-.5,600));L.append((V,T,(.38,.52,.66),0));return L
CAM=dict(S=(np.array([-42,498,1123.]),np.array([-42,90,159.])),T=(np.array([-4,984,1621.]),np.array([-4,90,195.])))
def fotosP(L,sale,k='S',W=470,H=380):
    I=[];E_=esc_(k);M=mallaM(k)
    for g in L:
        E=Esc(M+cuerpos(g));b=np.array([g.get('bx',BX[0]),BY,0]);cam=(CAM[k][0]-E_['c'])@E_['R'];ce=(np.array([-200,110,60.])-E_['c'])@E_['R']
        for e,a,f in((cam,b+[0,30,0],12 if k=='S' else 8),(cam,ce,26 if k=='S' else 17),(b+[330,120,260],b+[0,10,40],26),(b+[-260,60,60],b+[0,10,30],26)):I.append(E.foto(e,a,f,W,H))
    pega(I,4,sale)
cara=lambda p:(p[2]-BZ,np.array([0,0,1.]))
def f(a):
    k,e,di,x0,bx,t=a;Rm=esc_(k)['R'];el=u(e)@Rm;x0=np.array(x0,float);c=np.array([bx,BY,BZ]);R0=base([di[0],di[1]-.15,di[2]],[0,.9,.4]);M=huesos(X24(x0));p,_=yem(M,2,t);o0=c-R0@p;s0=todo(k);sd=lambda V:np.minimum(s0(V),libra(k,V)*.5)
    g=ajusta([(2,t,0,cara,dict(p=c,wp=(.8,.8,.2),wn=3.,dir=di,wdir=2.))],sd,el,R0,o0,x0,libre=((2,0),),mu0=(-14,2),it=45,we=1.6,wsdf=1.6);g['bx']=bx;g['e0']=e;g['di']=di;return float(g['inf']['cost']),k,e,di,g
X0=([10.,0,18,8, 16,6,-8,16,18, 62,-2,78,40],[-16,-6,0,3, 14,6,-8,12,14, 58,-2,74,38])
if __name__=='__main__':
    L=[(k,e,di,x0,BX[0],.80) for k in 'S' for e in([.60,.22,.77],[.45,.24,.86],[.66,.34,.67]) for di in([-.35,-.28,-.90],[-.25,-.38,-.89],[-.45,-.38,-.81],[-.10,-.32,-.94]) for x0 in X0]
    with Pool(2) as p:r=p.map(f,L,chunksize=1)
    r.sort(key=lambda q:q[0])
    for b in r[:14]:print(round(b[0],1),*b[1:4],b[4]['inf'])
    pickle.dump(r,open('pul.pkl','wb'));fotosP([b[4] for b in r[:4]],'/tmp/m/p1.png')
