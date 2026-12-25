# todas.py [casos] : resuelve las posturas cerradas (y las abiertas, y las que ruedan) -> posturas.pkl
from post import *
from caso import *
import pickle,os,subprocess,cv2
P0='posturas.pkl';O=pickle.load(open(P0,'rb')) if os.path.exists(P0) else {}
def nat(th=(8,24,-14,15,15),ix=(45,0,48,20),co=(52,0,55,26),an=(58,-1,58,30),me=(60,-3,54,28),w=(-18,-6),s=14,sc=10,sa=0):
    d={('f1-1',0):(th[0],s),('f1-1',1):(th[1],s),('f1-1',2):(th[2],s+2),('f1-2',0):(th[3],s),('f1-3',0):(th[4],s)}
    for f,q,t in((2,ix,s),(3,co,sc),(4,an,sa),(5,me,sa)):d.update({(f'f{f}-1',0):(q[0],t),(f'f{f}-1',1):(q[1],t*.4),(f'f{f}-2',0):(q[2],t),(f'f{f}-3',0):(q[3],t*.75)})
    d[('w',0)]=(w[0],0);d[('w',1)]=(w[1],0);return d
def base(e,Ee,a,b):return marco(e,Ee,a,b)
def foto(k,V,o,a,b,piezas,mira,vistas,L=520,ns=16,R=.075):
    guarda('/tmp/c_%s.npz'%k,V,o,a,b,piezas,mira=mira);q=subprocess.run(['../bl/bin/python','foto.py','/tmp/c_%s.npz'%k,k,vistas,str(L),str(ns),str(R)],capture_output=True,text=True)
    if 'rror' in q.stderr:print(q.stderr[-900:])
    n=vistas.count(';')+1;I=[cv2.imread('/tmp/%s%d.png'%(k,i)) for i in range(n)];m=(n+1)//2 if n>3 else n;cv2.imwrite('/tmp/x_%s.png'%k,np.vstack([np.hstack(I[i:i+m]) for i in range(0,n,m)]))
# de la postura cerrada: los mismos sitios, algo más separados de la pieza
def abre(pz,o,n0,con,opc,mas):
    n1={k:(o['p'].get(k[0],[0,0,0])[k[1]],0 if k[0]=='w' else v[1]*.8) if v[1]>0 else v for k,v in n0.items()};c2={f:dict(q,mas=mas) for f,q in con.items()};return solve(pz,n1,c2,dict(opc,c=o['c'],e=o['e'],semillas=1,wnat=opc.get('wnat',.3)*.6,delta=0.))
VI={}
def rueda(r,o,pz,n,C,op,a=.0068,gi=14):
    # al enrollar (s de -1 a 1, giro positivo alrededor de e), el pulgar baja y el índice sube, o al revés: el tope rueda entre las dos yemas. El sitio por el que tocan apenas gira (gi grados a cada lado); en cada dedo va de la articulación a la punta, a metros a cada lado del centro
    d1,d2=a/LON[1]*1000,a/LON[2]*1000;n1={k:(o['p'].get(k[0],[0,0,0])[k[1]],v[1]*1.7) if v[1]>0 else v for k,v in n.items()};G0=M.fk(o['p'])
    def di(f):y=yema(f,.60);x=piel(G0,y['p'][None],y['w'][None])[0]-o['c'];return N(x-(x@o['e'])*o['e'])
    v0={f:di(f) for f in(1,2)};CC=lambda a,b:{1:dict(t=a,per=.5,wn=3),2:dict(t=b,per=1.5,wn=6)}
    for q,s in(('ga',-1),('gb',1)):
        ob={f:rot(o['e'],gi*s)@v0[f] for f in v0};r[q]=solve(pz,n1,CC(.65+s*d1,.63+s*d2),dict(op,c=o['c'],e=o['e'],semillas=1,op=[(1,2,-1.,20.)],wn=6,wnat=.08,mas=[lambda G,c,e,rr,Ee:sum(120*np.sum((rr[f]['v']-ob[f])**2) for f in ob)]));informe(r[q],pz)
    return r
def maxwell(solo=False):
    pz=Pieza(.0096,.0059);n=nat(th=(8,24,-14,15,15),ix=(45,0,48,20),co=(55,0,58,28),an=(62,-1,62,32),me=(64,-3,56,28));zona=lambda S,c,e:2e5*np.sum(np.clip(-.013-(S-c)@e,0,None)**2)
    C=lambda a,b:{1:dict(t=a,per=.5),2:dict(t=b,per=3.)};op=dict(op=[(1,2,-1.,60.)],wn=16,wnat=.30,eE=.28,weE=12,zona=zona,semillas=3,hueco=.0018,di=1)
    if solo:
        r=pickle.load(open(P0,'rb'))['maxwell'];o=r['ce'];op['di']=0;return rueda(r,o,pz,n,C,op)
    o=solve(pz,n,C(.60,.60),op);op['di']=0;V=informe(o,pz);r=dict(ce=o,pz=pz)
    g=np.sin(np.radians(35));foto('cm',V,o,(1,0,0),(0,-g,.82),[(*cil(.0096,.0059),(.42,.02,.02)),(cil(.003,.030)[0]+[-.035,0,0],cil(.003,.03)[1],(.5,.5,.5))],(.02,-.02,.03),'0,.35,1;.2,.25,-1;1,.2,.15;-1,.1,.3;0,1,.05;0,-1,.3')
    r['ab']=abre(pz,o,n,C(.60,.60),op,.0085);informe(r['ab'],pz)
    return rueda(r,o,pz,n,C,op)
# la bola del péndulo, de 25 mm: el pulgar a la izquierda; el índice y el corazón, a la derecha; los tres, apuntando hacia el péndulo, para que al abrirlos la bola se vaya entre ellos. e, la vertical
# en la escena: x, del pulgar a los otros dedos; z, hacia quien mira. En reposo, la bola está entre las dos torres de la puerta (|x| > 34 mm, |z| < 12,5 mm, hasta 12 mm por encima de su centro): la mano cabe entre ellas
def pinza_x(c,e,r,Ee):
    u=(r[2]['x']+r[3]['x'])/2-r[1]['x'];xs=N(u-e*(u@e));return xs,np.cross(xs,e),N(Ee-e*(Ee@e))
def pendulo(PAL=-.35,AZ=30,ver=1,EL=.10):
    pz=Pieza(.0125);n=nat(th=(8,26,-20,12,8),ix=(42,0,32,12),co=(46,2,36,16),an=(66,0,66,32),me=(70,-3,64,32),w=(-22,-4),sc=13,sa=12);n[('w',0)]=(-22,7);n[('w',1)]=(-4,8)
    def mas(G,c,e,r,Ee,R=.0112):
        xs,zs,fh=pinza_x(c,e,r,Ee);S=piel(G,M.V[::4],M.W[::4]);P=S-c;X,Y,Z=P@xs,P@e,P@zs;cl=lambda v:np.sum(np.clip(v,0,None)**2)
        E=20*(fh@xs-np.sin(np.radians(AZ)))**2+(30*(fh@zs)**2 if fh@zs<0 else 0)
        for f,w in((1,18),(2,18),(3,10)):E+=w*(r[f]['v']@zs)**2
        E+=4e5*cl(np.minimum(np.minimum(np.abs(X)-.0322,.0145-np.abs(Z)),.0140-Y))                       # las torres
        w=lambda v,a,b:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1));cw=lambda v,k:np.sum(k*np.clip(v,0,None)**2)
        E+=4e5*cw(.0048-np.abs(X),w(Y,.008,.013)*w(-Z,-.008,.002))+4e5*cw(.0048-np.hypot(X,Z),w(Y,.008,.013))   # el hilo, y por donde sale
        E+=4e5*cw(R-np.hypot(X,Y),w(-Z,.0,.005))                                                             # por donde se va la bola
        for f,z in((1,-.001),(2,.004),(3,-.0065)):E+=5e4*((r[f]['x']-c)@e-z)**2
        return E+7*(e@M.pal-PAL)**2
    con={1:dict(t=.62,wn=14),2:dict(t=.62),3:dict(t=.62,w=.9,wn=6)};op=dict(op=[(1,2,-.95,10.),(1,3,-.85,8.)],wn=9,wnat=.25,semillas=3,hueco=.0010,mas=[mas],di=1,eje=1,e0=N(M.H[2][0]-M.H[5][0]-M.pal*.03),eE=EL,weE=25)
    o=solve(pz,n,con,op);op['di']=0
    if ver<0:return o
    V=informe(o,pz);xs,zs,fh=pinza_x(o['c'],o['e'],o['r'],o['Ee']);P=V-o['c'];X,Y,Z=P@xs,P@o['e'],P@zs;t=(np.abs(Z)<.0125)&(Y<.012);print('  acimut del antebrazo %.0f · entre las torres, |x| hasta %.1f mm · hilo a %.1f mm'%(np.degrees(np.arctan2(fh@xs,fh@zs)),np.abs(X[t]).max()*1000,np.hypot(X,Z)[Y>.012].min()*1000))
    r=dict(pz=pz,ce=o,az=float(np.degrees(np.arctan2(fh@xs,fh@zs))))
    b_=o
    for x in(.0010,.0020,.0032):op['mas']=[lambda *q:mas(*q,R=.0125+x*.45)];b_=abre(pz,dict(b_,c=o['c'],e=o['e']),n,con,op,x)
    r['ab']=b_;informe(b_,pz)
    if ver:
        b=(np.sin(np.radians(r['az'])),0,np.cos(np.radians(r['az'])));box=lambda x0,x1,y0,y1,z0,z1:(np.array([[x,y,z] for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)]),np.array([[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]]),(.03,.03,.035))
        foto('pe',V,o,(0,1,0),b,[(*esf(.0125),(.55,.55,.56)),(cil(.0004,.05)[0][:,[1,0,2]]+[0,.0625,0],cil(.0004,.05)[1],(.8,.8,.8)),box(-.085,-.034,-.095,.012,-.0125,.0125),box(.034,.085,-.095,.012,-.0125,.0125),box(-.034,.034,-.095,-.059,-.0125,.0125)],(.01,-.005,.03),'0,.35,1;.9,.3,.5;-.8,.35,.7;.1,.4,-1;0,1,.05;0,-.8,.9',R=.085)
    return r
# las pesas de Hooke, de 24 mm: se cogen por abajo, con el antebrazo desde arriba y por la derecha (con todas puestas, el portapesas queda a 2 cm de la mesa). e, la vertical: por encima de las pesas pasan la varilla, el gancho y el tubo del muelle
def pesas(eE=.48,ver=1,PAL=-.55,AZ=25,BAJO=.0180,sem=3):
    # el cilindro llega de 6 mm por debajo de donde tocan las yemas a 60 mm por encima
    pz=Pieza(.0120,.0330);d0=pz.d;pz.d=lambda x,c,e:d0(x,c+e*.0270,e)
    n=nat(th=(8,26,-20,12,10),ix=(44,0,38,16),co=(50,2,42,20),an=(72,0,72,36),me=(74,-3,72,36),w=(-18,-2),sc=13,sa=12);n[('w',0)]=(-18,8);n[('w',1)]=(-2,9)
    sw=lambda v,a,b:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1));cw=lambda v,k:np.sum(k*np.clip(v,0,None)**2)
    def mas(G,c,e,r,Ee,R=.0105,m=0.):
        xs,zs,fh=pinza_x(c,e,r,Ee);S=piel(G,M.V[::4],M.W[::4]);P=S-c;X,Y,Z=P@xs,P@e,P@zs
        E=20*(fh@xs-np.sin(np.radians(AZ)))**2+(30*(fh@zs)**2 if fh@zs<0 else 0)+3e5*cw(-BAJO-Y,1.)+7*(e@M.pal-PAL)**2
        for f,w in((1,18),(2,18),(3,9)):E+=w*(r[f]['v']@zs)**2
        de=sw(-Z,-.004,.004)                                                # delante de las pesas: por donde salen al irse la mano
        E+=4e5*cw(.0085-np.hypot(X,Z),sw(Y,.050,.056))+4e5*cw(.0165-np.hypot(X,Z),sw(Y,.108,.114))   # la varilla y el gancho; más arriba, el tubo
        E+=4e5*cw(R-np.abs(X),sw(-Z,.0,.006)*sw(Y,-.012,-.007)*(1-sw(Y,.058,.064)))+4e5*cw(.0062+m-np.abs(X),de*sw(Y,.050,.056))
        return E
    con={1:dict(t=.62,wn=14,a=-.0005,wa=1e5),2:dict(t=.62,a=.003,wa=7e4),3:dict(t=.62,a=-.0055,w=.9,wa=5e4,wn=7)};op=dict(op=[(1,2,-.95,10.),(1,3,-.85,8.)],wn=9,wnat=.25,semillas=sem,hueco=.0012,mas=[mas],di=1,e0=N(M.H[2][0]-M.H[5][0]-M.pal*.04+M.e*.03),eE=eE,weE=25)
    o=solve(pz,n,con,op);op['di']=0
    if ver<0:return o
    V=informe(o,pz);xs,zs,fh=pinza_x(o['c'],o['e'],o['r'],o['Ee']);az=float(np.degrees(np.arctan2(fh@xs,fh@zs)));P=V-o['c'];X,Y,Z=P@xs,P@o['e'],P@zs;print('  lo más bajo %.1f mm · acimut %.0f · varilla a %.1f mm'%(Y.min()*1000,az,np.hypot(X,Z)[(Y>.055)&(Y<.11)].min()*1000));r=dict(ce=o,az=az)
    b_=o
    for x in(.0015,.0030,.0045):op['mas']=[lambda *q:mas(*q,R=.0120+x*.5,m=.0010)];b_=abre(pz,dict(b_,c=o['c'],e=o['e']),n,con,op,x)
    r['ab']=b_;informe(b_,pz)
    if ver:
        q=np.sqrt(1-eE**2);g=np.radians(az);foto('ho',V,o,(0,1,0),(np.sin(g)*q,eE,np.cos(g)*q),[(cil(.012,.0245)[0][:,[1,0,2]]+[0,.0185,0],cil(.012,.0245)[1],(.55,.42,.2)),(cil(.0013,.03)[0][:,[1,0,2]]+[0,.070,0],cil(.0013,.03)[1],(.6,.6,.6)),(cil(.0131,.06)[0][:,[1,0,2]]+[0,.178,0],cil(.0131,.06)[1],(.6,.6,.7)),(np.array([[-.2,-.0250,-.2],[.2,-.0250,-.2],[.2,-.0250,.2],[-.2,-.0250,.2]]),np.array([[0,1,2,3]]),(.3,.42,.5))],(.012,.03,.012),'0,.2,1;.9,.2,.5;-.9,.2,.5;.1,.2,-1;0,1,.1;-.6,.5,.7',R=.085)
    r['pz']=None;return r
# el tubo del dinamómetro de 5 N, de 17,6 mm: el pulgar por un lado; el índice y el corazón, por el otro, uno más arriba que el otro. El antebrazo, perpendicular al tubo
def tubo(ver=1):
    def gancho(G,c,e,r,Ee):
        S=piel(G,M.V[::4],M.W[::4]);q=S-c;h=q@e;d=np.linalg.norm(q-h[:,None]*e,axis=1);k=(h>.026)&(h<.078);return 4e5*np.sum(np.clip(.0142-d[k],0,None)**2)
    pz=Pieza(.0088,.120);n=nat(th=(8,24,-14,15,12),ix=(42,-2,44,20),co=(48,1,48,24),an=(55,-1,52,28),me=(60,-4,48,26),w=(-14,-6),sc=12)
    con={1:dict(t=.62,wn=16,a=-.001,wa=4e4),2:dict(t=.62,a=.009,wa=6e4),3:dict(t=.62,a=-.010,w=.9,wa=6e4)};op=dict(op=[(1,2,-.95,14.),(1,3,-.95,12.)],wn=10,wnat=.25,semillas=3,hueco=.0015,di=1,e0=N(M.H[2][0]-M.H[5][0]),eE=.05,weE=25,mas=[gancho])
    o=solve(pz,n,con,op);op['di']=0;V=informe(o,pz);r=dict(ce=o,b=np.array([.59,0,.81]))
    if ver:foto('tu',V,o,(0,1,0),(.59,0,.81),[(cil(.0088,.10)[0][:,[1,0,2]]+[0,-.075,0],cil(.0088,.10)[1],(.7,.72,.75))],(.012,-.01,.03),'0,.2,1;.9,.2,.5;-.9,.2,.5;.1,.2,-1;0,1,.1;0,-1,.3',R=.08)
    r['pz']=None;return r
if __name__=='__main__':
    for k in sys.argv[1:]:
        t=time.time();O[k]=globals()[k]();print(k,round(time.time()-t),'s');q=pickle.load(open(P0,'rb')) if os.path.exists(P0) else {};q[k]={a:({b:c for b,c in v.items() if b!='r'} if isinstance(v,dict) else v) for a,v in O[k].items()};pickle.dump(q,open(P0,'wb'))
