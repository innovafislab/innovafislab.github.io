# g_can.py : cómo se coge el volante por el canto para girarlo a mano: el pulgar por delante y el índice y el corazón por detrás. Ejes: el centro del volante (mm); el disco va de z=−2,5 a 2,5. th: por dónde se coge (grados, desde la derecha hacia arriba)
from coge import *;from ver import *;from nube import *;import pickle,sdf,sys
from multiprocessing import Pool
z_=np.load('../posturas.npz',allow_pickle=True);PO=dict(zip(z_['n'],z_['x']))
CV=np.array([-46.,110,181.5]);RV=70.5;_E={}
def esc_(p):
    if p not in _E:
        _,G=carga('S%d.json'%p);P,N=nube(G,('motor','freno') if p==2 else ('motor',),2.2,lambda q:(np.abs(q-CV)<[260,190,300]).all(1));P=P-CV;k=~((np.abs(P[:,2])<3.4)&(np.hypot(P[:,0],P[:,1])<72));_E[p]=dict(G=G,N=Nube(P[k],N[k]))
    return _E[p]
disco=lambda V:sdf.cil(V[:,[0,2,1]],RV,-2.5,2.5)
de=lambda p:(p[2]-2.5,np.array([0,0,1.]));tr=lambda p:(-2.5-p[2],np.array([0,0,-1.]))
pun=lambda th,r,z:np.array([r*np.cos(np.radians(th)),r*np.sin(np.radians(th)),z])
def mallaV(p):
    L=[];G=esc_(p)['G'];co={'motor':(.55,.57,.66),'freno':(.80,.79,.76),'medidor':(.35,.40,.55),'crono':(.9,.6,.2),'otro':(.3,.42,.36)}
    for n,c in co.items():
        if n=='freno' and p==1:continue
        for V,T,i,t in G.get(n,[]):
            V=V-CV;m=V[T].mean(1);k=(np.abs(m)<[330,190,330]).all(1)&~((np.abs(m[:,2])<3.4)&(np.hypot(m[:,0],m[:,1])<72))
            if k.any():L.append((V,T[k],c,.3 if t else 0))
    V,T=cil(RV,RV,-2.5,2.5,96);L.append((V[:,[0,2,1]],T,(.8,.9,.95),.22));V,T=caja((-400,-110.5,-400),(400,-110,400));L.append((V,T,(.38,.52,.66),0));return L
CAMS=dict(S=(np.array([-42,498,1123.])-CV,14),T=(np.array([-4,984,1621.])-[-61,110,276.5],10))
def fotosC(L,sale,W=470,H=400):
    I=[]
    for g in L:
        E=Esc(mallaV(g['p'])+cuerpos(g))
        for e,a,f in((CAMS['S'][0],[0,20,0],15),(CAMS['S'][0],[-20,0,0],28),([-330,170,300],[0,10,0],26),([250,260,-300],[0,30,0],26)):I.append(E.foto(e,a,f,W,H))
    pega(I,4,sale)
def ag(a):
    p,th,e,n,x0,R0,o0,op=a;s=esc_(p)['N'];sd=lambda V:np.minimum(disco(V),s.d(V)-.5);r1,r2=op.get('r',(58,56));cont=[(1,.55,0,de,dict(p=pun(th,r1,2.5),wp=(.35,.35,.1))),(2,.60,0,tr,dict(p=pun(th+op.get('d2',7),r2,-2.5),wp=(.25,.25,.1)))]
    if op.get('c',1):cont.append((3,.60,0,tr,dict(p=pun(th+op.get('d3',-9),r2,-2.5),wp=(.08,.08,.08),wd=1.,wn=2.)))
    g=ajusta(cont,sd,e,R0,o0,x0,libre=((1,0),(2,0),(3,0)),mu0=(-14,2),it=op.get('it',45),we=1.5,wsdf=2.,wR=op.get('wR',0),wo=op.get('wo',0),wx=op.get('wx',.42),holg=1.);g.update(p=p,th=th,n=n);return g
def ini(p,th,e,n,op={}):
    x0=PO[n].copy();c=pun(th,58,0);R0,o0,_=monta(x0,[0,0,-1],-pun(th,1,0)+[0,0,-.25],c);return ag((p,th,e,n,x0,R0,o0,op))
def f(a):return ini(*a)
def dice(g):print(round(float(g['inf']['cost']),1),g['p'],g['th'],g['e'].round(2).tolist(),g['n'],'mu',g['inf']['mu'],g['inf']['x'],g['inf']['pen_libre'],g['inf']['pen'],[(c[0],c[1],c[2]) for c in g['inf']['c']])
if __name__=='__main__':
    L=[(1,th,e,n) for th in(120,) for e in([.50,.42,.72],[.30,.62,.72],[.05,.55,.83],[-.35,.45,.82],[.65,.60,.47]) for n in('cla','dic','res','sue','manA')]
    with Pool(2) as p:r=p.map(f,L,chunksize=1)
    r.sort(key=lambda g:g['inf']['cost'])
    for g in r[:12]:dice(g)
    pickle.dump(r,open('can.pkl','wb'));fotosC(r[:4],'/tmp/m/c1.png')
