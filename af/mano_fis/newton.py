# newton.py [carro|disparo] : las dos manos de Leyes de Newton -> posturas.pkl
from post2 import *
from caso import *
import pickle,sys,time,os
from todas import nat,foto,P0
mm=1e-3
# el carrito, visto de punta: [z, y] en mm desde su cara de abajo, con el carril debajo
SEC=[[52.4,39.2],[52.4,26.4],[46.2,26.4],[43.2,23.8],[43.2,17.6],[46.2,15],[52.4,15],[52.4,-18.9],[46.2,-18.9],[43.2,-21.5],[43.2,-27.7],[46.2,-30.3],[52.4,-30.3],[52.4,-62],[-52.4,-62],[-52.4,44.5],[-30.2,44.5],[-22.6,41],[22.6,41],[30.2,44.4],[41.6,44.4],[41.6,39.2]]
_pc=poligono(np.array(SEC)*mm);sd_car=une(lambda q:_pc(q[:,[2,1]]),capsula((.065,.03,0),(.065,.110,0),.0022),capsula((.067,.0432,0),(1.3,.020,0),.0030))
def marco_inicial(f,d,p):
    """ejes de la pieza vistos desde la mano, para que las puntas de los dedos vayan hacia d y la palma mire a p (en el sistema de la pieza)"""
    a=N(sum(M.H[k][1]-M.H[k][0] for k in(2,3,4)));b=N(M.pal-a*(M.pal@a));A=np.stack([a,b,np.cross(a,b)],1);d=N(d);p=N(np.asarray(p)-d*(np.asarray(p)@d));B=np.stack([d,p,np.cross(d,p)],1);return A@B.T
def que_entra(sd,W):d=sd(W);k=np.argsort(d)[:300:30];print('   lo que entra:',[(np.round(W[i]*1000).astype(int).tolist(),round(float(d[i]*1000),1),M.B[int(M.W[i].argmax())]) for i in k])
LIM['f1-3']=((-20,65),);LIM['f1-2']=((-12,55),)
def carro(ver=1,di=1):
    n=nat(th=(4,18,-10,10,22),ix=(42,-2,28,14),co=(44,0,30,14),an=(46,0,30,14),me=(46,-4,30,14),w=(-16,-2),s=13,sc=12,sa=12);n[('w',0)]=(-16,12);n[('w',1)]=(-2,9)
    Y,Z,X=(0,1,0),(0,0,1),(1,0,0);top=lambda f,x,w,z0,z1,ma=0:dict(f=f,t=.82,mas=ma,n=Y,s=41*mm,w=w,wn=7.,lim=[(Z,z0*mm,z1*mm,4e5),(X,(x-5)*mm,(x+5)*mm,6e4)],d=((-.1,-.45,-.9),4.),ini=(x*mm,41*mm,15*mm))
    con=[top(2,62,1.,15,19),top(3,81,1.,14.5,18),top(4,99,.7,15,20),dict(f=1,t=.60,n=Z,s=52.4*mm,w=1.4,wn=26.,lim=[(Y,31*mm,36*mm,6e5),(X,34*mm,60*mm,6e4)],d=((-.93,-.12,-.22),30.),ini=(45*mm,33*mm,52*mm))]
    op=dict(fa=((.42,.42,.80),90.),semillas=1,di=di,wnat=.22,hueco=.0020,kp=1.5e6,cede=.0012);o=resuelve(n,con,sd_car,marco_inicial(0,(-.15,-.35,-.9),(0,-1,.2)),op)
    W=cuenta(o,sd_car);r=dict(ce=o);que_entra(sd_car,W)
    # abierta: los mismos sitios, con las yemas a 9 mm del carrito
    R0=marco_inicial(0,(-.15,-.35,-.9),(0,-1,.2));q=o
    for x in(.003,.006,.009):
        n1={k:(q['p'].get(k[0],[0,0,0])[k[1]],0 if k[0]=='w' else v[1]*.8) if v[1]>0 else v for k,v in n.items()};k1=[i for i,(k,v) in enumerate(n.items())]
        c2=[dict(c,mas=x) for c in con];z=dict(zip(q['NM'],q['z']));NM=[k for k,v in n1.items() if v[1]>0];z0=np.r_[[z[k] for k in NM],q['z'][-6:]]
        c0,R1=o['c'],o['R'];q=resuelve(n1,c2,sd_car,R0,dict(op,z0=z0,di=0,hueco=min(.0085,x),blandas=[],delta=0.,wnat=.10,mas=[lambda G,R,c,rr,S:3e6*np.sum((c-c0)**2)+300*np.sum((R-R1)**2)]))
    r['ab']=q;Wa=cuenta(q,sd_car)
    if ver:dibuja('ce',q,Wa,(1,0,0))
    if ver:dibuja('ca',o,W,(1,0,0))
    return r
sd_cap=une(lambda q:(lambda p,x:np.where((p>0)&(x>0),np.hypot(np.maximum(p,0),np.maximum(x,0)),np.maximum(p,x)))(_pc(q[:,[2,1]]*np.array([1/1.005,1/1.01])),q[:,0]-.130),lambda q:np.where(q[:,0]>.05,_pr(q[:,[2,1]]),1.),capsula((.065,.03,0),(.065,.110,0),.0022),capsula((.067,.0432,0),(1.3,.020,0),.0016),capsula((.130,.027,0),(.180,.027,0),.0062))
RAI=[[41.6,-1],[41.6,-6.1],[52.4,-6.1],[52.4,-18.9],[46.2,-18.9],[43.2,-21.5],[43.2,-27.7],[46.2,-30.3],[52.4,-30.3],[52.4,-62],[-52.4,-62],[-52.4,-1],[-30.2,-1],[-22.6,-4.3],[22.6,-4.3],[30.2,-1]]
_pr=poligono(np.array(RAI)*mm)
def empuja(ver=1,di=1):
    n=nat(th=(4,18,-10,10,18),ix=(38,0,30,16),co=(42,0,34,18),an=(50,0,48,26),me=(56,-4,50,26),w=(-12,-2),s=13,sc=12,sa=12);n[('w',0)]=(-12,10);n[('w',1)]=(-2,9);n[('w',2)]=(0,8)
    Y,Z,X=(0,1,0),(0,0,1),(1,0,0);ca=lambda f,y,w:dict(f=f,t=.66,n=X,s=130*mm,w=w,wn=8.,lim=[(Z,13*mm,24*mm,4e5),(Y,(y-3)*mm,(y+3)*mm,2e5)],d=((.1,-.25,-1),3.),ini=(130*mm,y*mm,19*mm))
    con=[ca(2,33,1.),ca(3,18,1.),dict(f=1,t=.60,n=Z,s=52.8*mm,w=.8,wn=6.,lim=[(Y,29*mm,38*mm,3e5),(X,108*mm,126*mm,1e5)],ini=(118*mm,34*mm,53*mm))]
    o=resuelve(n,con,sd_cap,marco_inicial(0,(-.2,-.2,-.95),(-1,-.6,0)),dict(fa=((.55,.42,.72),40.),semillas=3,di=di,wnat=.22,blandas=[1,2,3]))
    W=cuenta(o,sd_cap);r=dict(ce=o)
    if ver:dibuja('em',o,W,(1,0,0),mira=(.128,.03,.04))
    return r
def dibuja(k,o,W,eje,vistas='-.7,.45,.7;0,.5,1;.8,.6,.6;0,1,.05;-1,.1,.15;.3,-.2,1',mira=(.072,.05,.045)):
    """W, los puntos de la mano en el sistema de la pieza"""
    P=np.array(SEC)*mm;n=len(P);X=[0,.130];V=np.array([[x,y,z] for x in X for z,y in P]);F=[[i,(i+1)%n,n+(i+1)%n,n+i] for i in range(n)]
    P2=np.array(RAI)*mm;n2=len(P2);V2=np.array([[x,y,z] for x in(-.05,.4) for z,y in P2]);F2=[[i,(i+1)%n2,n2+(i+1)%n2,n2+i] for i in range(n2)]
    pie=[(V,np.array(F),(.25,.33,.62)),(V2,np.array(F2),(.62,.64,.66)),(cil(.0056,.025)[0]+[.155,.027,0],cil(.0056,.025)[1],(.5,.4,.3)),(cil(.0019,.035)[0][:,[1,0,2]]+[.065,.075,0],cil(.0019,.035)[1],(.6,.6,.6))]
    d=dict(v=W,f=M.F,uv=M.UV,np=len(pie),mira=np.array(mira))
    for i,(v,f,c) in enumerate(pie):d[f'pv{i}'],d[f'pf{i}'],d[f'pc{i}']=v,f,c
    np.savez('/tmp/c_%s.npz'%k,**d);import subprocess,cv2
    q=subprocess.run(['../bl/bin/python','foto.py','/tmp/c_%s.npz'%k,k,vistas,'460','12','.11'],capture_output=True,text=True)
    if 'rror' in q.stderr:print(q.stderr[-900:])
    nv=vistas.count(';')+1;I=[cv2.imread('/tmp/%s%d.png'%(k,i)) for i in range(nv)];cv2.imwrite('/tmp/x_%s.png'%k,np.vstack([np.hstack(I[:3]),np.hstack(I[3:6])]))
# el émbolo del cable de disparo: Y, del cable al botón (en la escena cuelga: Y va hacia abajo); X, cambiado de signo, porque lo aprieta la mano izquierda, que es la derecha en un espejo; Z, hacia quien mira
CAB=[(0,-4,0),(-.4,-8.4,0),(-.9,-16.8,-.1),(-.8,-25.2,-.1),(.7,-33.5,.1),(2.9,-41.6,.4),(5.9,-49.5,.8),(9.9,-56.9,1.3),(15.5,-63.1,1.8),(22.6,-67.6,2.6),(30.4,-70.6,3.3),(38.6,-72.4,4)]
def sd_emb(ap):
    b=(.0296-.008*ap);cb=[capsula(np.array(p)*mm,np.array(q)*mm,.0023) for p,q in zip(CAB[:-1],CAB[1:])]
    return une(disco(.0024,-.004,.0065),disco(.0066,.0060,.0106),disco(.0036,.0106,.0150),disco(.0012,.010,b),disco(.0050,b,b+.0030),*cb)
bri=disco(.0066,.0060,.0106)
def disparo(ver=1,di=1,DD=(.15,.40,-.90),FA=(-.42,.22,.88),wd=9.):
    n=nat(th=(26,22,-42,8,6),ix=(40,4,16,8),co=(43,-4,18,8),an=(56,0,50,28),me=(60,-3,52,30),w=(-26,-2),s=13,sc=12,sa=11);n[('w',0)]=(-26,9);n[('w',1)]=(-2,9);n[('w',2)]=(0,6)
    Y,Z,X=(0,1,0),(0,0,1),(1,0,0);U=(0,-1,0)
    # el índice y el corazón, uno a cada lado del cable, apoyados en la brida; el pulgar, por debajo, en el botón
    def con(ap,ma,sep):return [dict(f=2,t=.55,fi=0,n=U,s=-6.4*mm,mas=.3*sep*mm,w=.8,wn=12.,lim=[(Z,-5*mm,4*mm,1.2e6),(X,(7.6+sep)*mm,(11+sep)*mm,1.2e6)],d=(DD,wd),ini=(9*mm,3*mm,0)),dict(f=3,t=.55,n=U,s=-6.4*mm,mas=.3*sep*mm,w=.8,wn=12.,lim=[(Z,-5*mm,4*mm,1.2e6),(X,(-12-sep)*mm,(-8.6-sep)*mm,1.2e6)],d=(DD,wd),ini=(-9*mm,3*mm,0)),
        dict(f=1,t=.60,n=Y,s=(32.6-8*ap)*mm,mas=ma,w=1.3,wn=14.,lim=[(X,-2.*mm,2.*mm,3e5),(Z,-3*mm,2*mm,8e5)],ini=(0,28*mm,0))]
    roce=lambda d:[(2,3,d,1.5,bri),(3,3,d,1.5,bri)]
    R0=marco_inicial(0,DD,(0,1,.1));op=dict(fa=(FA,45.),semillas=3,di=di,wnat=.22,hueco=.0016,kp=2e6,cede=.0010,roce=roce(-.0006))
    o=resuelve(n,con(1,0,0),sd_emb(1),R0,op);W=cuenta(o,sd_emb(1));r=dict(ce=o);que_entra(sd_emb(1),W)
    q=o
    for x,s in((.25,.0006),(.6,.0012),(1.,.0020)):
        n1={k:(q['p'].get(k[0],[0,0,0])[k[1]],0 if k[0]=='w' else v[1]*.8) if v[1]>0 else v for k,v in n.items()};z=dict(zip(q['NM'],q['z']));NM=[k for k,v in n1.items() if v[1]>0];z0=np.r_[[z[k] for k in NM],q['z'][-6:]]
        c0,R1=o['c'],o['R'];q=resuelve(n1,con(1-x,.0055*x,1.2*x),sd_emb(1-x),R0,dict(op,z0=z0,di=0,hueco=.0014+.0010*x,roce=roce(s),blandas=[],delta=0.,wnat=.10,mas=[lambda G,R,c,rr,S:3e6*np.sum((c-c0)**2)+300*np.sum((R-R1)**2)]))
    r['ab']=q;Wa=cuenta(q,sd_emb(0))
    if ver:dib_emb('di',W,1);dib_emb('de',Wa,0)
    return r
def dib_emb(k,W,ap,vistas='.7,.45,.7;0,.5,1;-.8,.5,.6;0,1,.05;-1,.05,.1;.3,-.7,.8'):
    f=np.array([-1,-1,1.]);cy=lambda R,a,b:((lambda c:(c[0][:,[1,0,2]]*np.array([1,1,-1])+[0,(a+b)/2,0])*f)(cil(R,(b-a)/2)),cil(R,(b-a)/2)[1]);b=.0296-.008*ap;P=np.array(CAB)*mm;t=np.linspace(0,2*np.pi,14,endpoint=False);V=np.array([[p[0]+.0021*np.cos(x),p[1],p[2]+.0021*np.sin(x)] if i<7 else [p[0],p[1]+.0021*np.cos(x),p[2]+.0021*np.sin(x)] for i,p in enumerate(P) for x in t])*f;F=np.array([[i*14+j,i*14+(j+1)%14,(i+1)*14+(j+1)%14,(i+1)*14+j] for i in range(len(P)-1) for j in range(14)])
    pie=[(*cy(.0066,.006,.0106),(.6,.6,.6)),(*cy(.0024,-.004,.0065),(.6,.6,.6)),(*cy(.0036,.0106,.015),(.6,.6,.6)),(*cy(.0011,.010,b),(.6,.6,.6)),(*cy(.005,b,b+.003),(.7,.7,.7)),(V,F,(.35,.30,.15))]
    d=dict(v=W*f,f=M.F,uv=M.UV,np=len(pie),mira=np.array([.0,.0,.03]))
    for i,(v,q,c) in enumerate(pie):d[f'pv{i}'],d[f'pf{i}'],d[f'pc{i}']=v,q,c
    np.savez('/tmp/c_%s.npz'%k,**d);import subprocess,cv2
    q=subprocess.run(['../bl/bin/python','foto.py','/tmp/c_%s.npz'%k,k,vistas,'460','12','.085'],capture_output=True,text=True)
    if 'rror' in q.stderr:print(q.stderr[-900:])
    I=[cv2.imread('/tmp/%s%d.png'%(k,i)) for i in range(6)];cv2.imwrite('/tmp/x_%s.png'%k,np.vstack([np.hstack(I[:3]),np.hstack(I[3:6])]))
if __name__=='__main__':
    for k in sys.argv[1:]:t=time.time();r=globals()[k]();O=pickle.load(open(P0,'rb'));O[k]={a:{b:v for b,v in q.items() if b!='con'} for a,q in r.items()};pickle.dump(O,open(P0,'wb'));print(k,round(time.time()-t),'s')
