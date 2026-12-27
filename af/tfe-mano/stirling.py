# stirling.py [pie|freno] : las dos posturas con las que la mano pone el medidor de par del motor de Stirling -> posturas.pkl
# Las piezas, en sus ejes: x, a la derecha; y, arriba; z, hacia quien mira (mm). pie: origen, a media altura del poste, en el centro de sus costados. freno: origen, el eje del volante, a media pinza
from post2 import *
from caso import cil,esf
import pickle,sys,time,subprocess,cv2,re
mm=1e-3;P0='posturas.pkl'
X,Y,Z=np.eye(3)
def caja(x0,x1,y0,y1,z0,z1):
    c=np.array([x0+x1,y0+y1,z0+z1])/2*mm;h=np.array([x1-x0,y1-y0,z1-z0])/2*mm
    def d(q):
        a=np.abs(q-c)-h;return np.linalg.norm(np.maximum(a,0),axis=1)+np.minimum(a.max(1),0)
    return d
def tubo_(a,b,r):return capsula(np.array(a)*mm,np.array(b)*mm,r*mm)
def discoz(cx,cy,R,z0,z1):
    # disco con el eje z
    def d(q):
        r=np.hypot(q[:,0]-cx*mm,q[:,1]-cy*mm)-R*mm;z=np.abs(q[:,2]-(z0+z1)/2*mm)-(z1-z0)/2*mm;return np.where((r>0)&(z>0),np.hypot(np.maximum(r,0),np.maximum(z,0)),np.maximum(r,z))
    return d
def discoy(cx,cz,R,y0,y1):
    def d(q):
        r=np.hypot(q[:,0]-cx*mm,q[:,2]-cz*mm)-R*mm;y=np.abs(q[:,1]-(y0+y1)/2*mm)-(y1-y0)/2*mm;return np.where((r>0)&(y>0),np.hypot(np.maximum(r,0),np.maximum(y,0)),np.maximum(r,y))
    return d
def arco(cx,cy,R0,R1,z0,z1):
    # la chapa de la escala: un cuarto de corona
    def d(q):
        x,y=q[:,0]-cx*mm,q[:,1]-cy*mm;r=np.hypot(x,y);a=np.maximum(R0*mm-r,r-R1*mm);a=np.where((x>-.037)&(y>-.02),a,.05);z=np.abs(q[:,2]-(z0+z1)/2*mm)-(z1-z0)/2*mm;return np.where((a>0)&(z>0),np.hypot(np.maximum(a,0),np.maximum(z,0)),np.maximum(a,z))
    return d
def prisma(P,z0,z1):
    p=poligono(np.array(P)*mm)
    def d(q):
        a=p(q[:,:2]);z=np.abs(q[:,2]-(z0+z1)/2*mm)-(z1-z0)/2*mm;return np.where((a>0)&(z>0),np.hypot(np.maximum(a,0),np.maximum(z,0)),np.maximum(a,z))
    return d
def marco_inicial(d,p):
    """ejes de la pieza vistos desde la mano, para que las puntas de los dedos vayan hacia d y la palma mire a p (en los ejes de la pieza)"""
    a=N(sum(M.H[k][1]-M.H[k][0] for k in(2,3,4)));b=N(M.pal-a*(M.pal@a));A=np.stack([a,b,np.cross(a,b)],1);d=N(d);p=N(np.asarray(p)-d*(np.asarray(p)@d));B=np.stack([d,p,np.cross(d,p)],1);return A@B.T
def nat(th,ix,co,an,me,w,s=13,sc=12,sa=11,sw=10):
    d={('f1-1',0):(th[0],s),('f1-1',1):(th[1],s),('f1-1',2):(th[2],s+2),('f1-2',0):(th[3],s),('f1-3',0):(th[4],s)}
    for f,q,t in((2,ix,s),(3,co,sc),(4,an,sa),(5,me,sa)):d.update({(f'f{f}-1',0):(q[0],t),(f'f{f}-1',1):(q[1],t*.4),(f'f{f}-2',0):(q[2],t),(f'f{f}-3',0):(q[3],t*.75)})
    d[('w',0)]=(w[0],sw);d[('w',1)]=(w[1],sw*.8);d[('w',2)]=(w[2] if len(w)>2 else 0,8);return d
# para mirar: cajas y cilindros
def vcaja(x0,x1,y0,y1,z0,z1,c):return (np.array([[x,y,z] for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)])*mm,np.array([[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]]),c)
def vcil(a,b,r,c,n=40):
    a,b=np.array(a,float),np.array(b,float);e=N(b-a);u=N(np.cross(e,[0.3,.5,.81]));v=np.cross(e,u);t=np.arange(n)/n*2*np.pi;V=np.vstack([p+r*(np.cos(x)*u+np.sin(x)*v) for p in(a,b) for x in t]);return (V*mm,np.array([[i,(i+1)%n,n+(i+1)%n,n+i] for i in range(n)]),c)
def varco(cx,cy,R0,R1,z,c):
    t=np.linspace(-.35,np.pi/2+.15,40);V=[[cx+R*np.sin(x),cy+R*np.cos(x),z] for x in t for R in(R0,R1)];return (np.array(V)*mm,np.array([[2*i,2*i+1,2*i+3,2*i+2] for i in range(len(t)-1)]),c)
def vpris(P,z0,z1,c):n=len(P);V=[[x,y,z] for z in(z0,z1) for x,y in P];return (np.array(V)*mm,np.array([[i,(i+1)%n,n+(i+1)%n,n+i] for i in range(n)]),c)
def dibuja(k,W,pie,mira,vistas='-.55,.40,.75;0,.35,1;.75,.45,.55;0,1,.05;-1,.10,.15;.35,-.35,1',R=.115,L=440):
    d=dict(v=W,f=M.F,np=len(pie),mira=np.array(mira)*mm)
    for i,(v,f,c) in enumerate(pie):d[f'pv{i}'],d[f'pf{i}'],d[f'pc{i}']=v,f,c
    np.savez('/tmp/c_%s.npz'%k,**d);q=subprocess.run(['../bl/bin/python','foto2.py','/tmp/c_%s.npz'%k,k,vistas,str(L),'10',str(R)],capture_output=True,text=True)
    if 'rror' in q.stderr:print(q.stderr[-900:])
    n=vistas.count(';')+1;I=[cv2.imread('/tmp/%s%d.png'%(k,i)) for i in range(n)];cv2.imwrite('/tmp/x_%s.jpg'%k,np.vstack([np.hstack(I[i:i+3]) for i in range(0,n,3)]))
def abre(o,n,con,sd,R0,op,pasos=(.003,.006,.009),k=1.,gu=3e6):
    q=o
    for x in pasos:
        n1={a:(q['p'].get(a[0],[0,0,0])[a[1]],0 if a[0]=='w' else v[1]*.8) if v[1]>0 else v for a,v in n.items()};c2=[dict(c,mas=x*c.get('ka',1.)) for c in con];z=dict(zip(q['NM'],q['z']));NM=[a for a,v in n1.items() if v[1]>0];z0=np.r_[[z[a] for a in NM],q['z'][-6:]];c0,R1=o['c'],o['R']
        q=resuelve(n1,c2,sd,R0,dict(op,z0=z0,di=0,hueco=min(.0040,x),blandas=[],delta=0.,wnat=.10,mas=[lambda G,R,c,rr,S:gu*np.sum((c-c0)**2)+300*np.sum((R-R1)**2)]))
    return q
def porpasos(n,con,sd,R0,op,ks=((2e3,160),(3e4,160),(2e5,200),(1.2e6,400)),di=1,semillas=3,mide=None):
    # primero casi sin estorbos y luego cada vez más duros; de varias salidas, la mejor
    best=None
    for s in range(semillas):
        rs=np.random.RandomState(s);n0={k:((v[0]+(rs.randn()*v[1]*.6 if s else 0)),v[1]) for k,v in n.items()};z=None
        for j,(k,it) in enumerate(ks):
            q=dict(op,kp=k,it=it,di=0,semillas=1)
            if z is not None:q['z0']=z
            o=resuelve(n0 if j==0 else n,con,sd,R0,q);z=o['z']
        if di:print('   salida',s,'coste %.2f'%o['E'],'antebrazo',np.round(o['Eep'],2),flush=True)
        if best is None or o['E']<best['E']:best=o
    return best
# ---------------------------------------------------------------- el pie de la escala
VX,VY=-89.2,34.7 # el eje del volante, visto desde el origen de esta pieza
sd_pie_f=une(caja(-13.8,13.8,-40,25,-5.4,5.5),caja(-13.9,13.9,24.4,26.2,4,14.4),arco(VX,VY,75.5,103,2.0,3.6),caja(-44,44,-41.8,-39.8,-6.4,16.6),discoy(-32.2,5.1,5.6,-41,-30.9),discoy(32.2,5.1,5.6,-41,-30.9)) # la pieza
sd_pie_e=une(caja(-160,60,-120,-41.8,-60,78.6),discoz(VX,VY,70.9,-14,-7.9),discoy(54.8,-44.9,25.5,-33,46),caja(-120,-42,-41,76,-60,-24.4)) # lo que tiene alrededor cuando está puesta
sd_pie=une(sd_pie_f,lambda q:sd_pie_e(q)-.0010)
PIE_V=[vcaja(-13.8,13.8,-40,25,-5.4,5.5,(.05,.06,.16)),vcaja(-13.9,13.9,24.4,26.2,4,14.4,(.05,.06,.16)),varco(VX,VY,75.5,103,3.6,(.85,.85,.82)),vcaja(-44,44,-41.8,-39.8,-6.4,16.6,(.05,.06,.16)),vcil((-32.2,-41,5.1),(-32.2,-30.9,5.1),5.6,(.02,.02,.02)),vcil((32.2,-41,5.1),(32.2,-30.9,5.1),5.6,(.02,.02,.02)),vcaja(-120,60,-44,-41.8,-60,78.6,(.10,.10,.17)),vcil((VX,VY,-14),(VX,VY,-7.9),70.5,(.55,.65,.7),64),vcil((54.8,-33,-44.9),(54.8,40,-44.9),24.5,(.6,.65,.7))]
def pie(ver=1,di=1,semillas=2,DD=(-.05,-.25,-.95),PP=(-.75,-.55,.1),FA=(.42,.46,.78),wfa=40.):
    n=nat(th=(14,20,-22,8,14),ix=(48,0,34,16),co=(52,0,36,18),an=(56,0,40,20),me=(60,-4,44,24),w=(-8,-4,0));m={}
    der=lambda f,y,w:dict(f=f,t=.62,n=X,s=13.8*mm,w=w,wn=10.,lim=[(Y,(y-4)*mm,(y+4)*mm,3e5),(Z,-2.5*mm,3.0*mm,8e5)],ini=(13.8*mm,y*mm,0))
    con=[der(2,9,1.),der(3,-9,1.),dict(f=1,t=.60,n=-X,s=13.8*mm,w=1.3,wn=14.,lim=[(Y,-5*mm,8*mm,3e5),(Z,-2.5*mm,3.0*mm,8e5)],ini=(-13.8*mm,2*mm,0))]
    R0=marco_inicial(DD,PP);op=dict(fa=(FA,wfa),semillas=semillas,di=di,wnat=.22,hueco=.0014,kp=1.2e6,cede=.0012);t=time.time()
    o=resuelve(n,con,sd_pie,R0,op);W=cuenta(o,sd_pie);print('  s',round(time.time()-t))
    if ver:dibuja('pi',W,PIE_V,(8,2,22))
    return dict(ce=o)
sd_pie_e2=une(caja(-160,60,-120,-41.8,-60,78.6),discoz(VX,VY,70.9,-14,-7.9),discoy(54.8,-44.9,25.5,-33,46),caja(-120,-42,-41,76,-60,-24.4),tubo_((-44,VY,-44.9),(75,VY,-44.9),17.5),discoy(54.8,-44.9,32.5,-42,-30.5),tubo_((66,-20.8,-44.9),(96,-20.8,-44.9),2),discoz(95.8,-20.8,8.5,-53.5,-36))
sd_pieB=une(sd_pie_f,lambda q:sd_pie_e2(q)-.0010)
PIE_W=PIE_V+[vcil((-44,VY,-44.9),(75,VY,-44.9),17,(.7,.75,.8)),vcil((54.8,-41,-44.9),(54.8,-30.5,-44.9),32,(.8,.8,.8)),vcil((94.8,-20.8,-44.9),(96.8,-20.8,-44.9),8,(.8,.8,.8))]
def pieB(ver=1,di=1,semillas=2,DD=(-.97,-.05,-.10),PP=(-.25,-.1,.95),FA=(.80,.34,.50),wfa=45.,yi=14):
    n=nat(th=(8,26,-20,10,14),ix=(34,0,24,12),co=(38,0,26,14),an=(42,0,30,16),me=(48,-4,34,18),w=(-6,-4,0));m={}
    atr=lambda f,y,w,x0=9,x1=16,ka=.45:dict(f=f,t=.62,n=-Z,s=5.4*mm,w=w,wn=9.,ka=ka,lim=[(Y,(y-3)*mm,(y+3)*mm,3e5),(X,x0*mm,x1*mm,1.0e6)],d=((-.90,-.30,.05),4.),ini=(12*mm,y*mm,-5.4*mm))
    con=[atr(2,yi,1.),atr(3,yi-17,1.),atr(4,yi-33,.5,9,18),dict(f=1,t=.60,n=Z,s=5.5*mm,w=1.4,wn=16.,ka=1.25,lim=[(Y,-4*mm,5*mm,1.0e6),(X,2*mm,10*mm,1.0e6)],ini=(6*mm,1*mm,5.5*mm))]
    R0=marco_inicial(DD,PP);op=dict(fa=(FA,wfa),wnat=.22,hueco=.0014,cede=.0012,salto=5);t=time.time()
    o=porpasos(n,con,sd_pieB,R0,op,semillas=semillas);W=cuenta(o,sd_pieB);print('  s',round(time.time()-t))
    q=abre(o,n,con,sd_pieB,R0,dict(op,kp=1.2e6),pasos=(.003,.006,.009));Wa=cuenta(q,sd_pieB)
    if ver:dibuja('pb',W,PIE_W,(18,2,12),L=520);dibuja('pa',Wa,PIE_W,(18,2,12))
    return dict(ce=o,ab=q)
# ---------------------------------------------------------------- el freno
PIN=[[-1.35,22.6],[-9.2,22.6],[-9.9,-12.1],[-3.9,-31.7],[3.9,-31.7],[9.9,-12.1],[9.2,22.6],[1.35,22.6]]
sd_fre_f=une(prisma(PIN,-5,5),tubo_((-33,16.8,0),(-9.3,16.8,0),4.2),tubo_((-44,16.8,0),(-33,16.8,0),1.5),tubo_((-38,16.8,0),(-35.6,16.8,0),5.6),tubo_((9,16.8,0),(33,16.8,0),1.6),tubo_((31.4,16.8,0),(33,16.8,0),5.4),tubo_((0,-40,0),(0,-31,0),3.1),discoy(0,0,14.7,-55.2,-39.5),discoy(0,0,5.1,-56.35,-55),tubo_((-5.5,22,0),(0,91,-4.6),.6),tubo_((5.5,22,0),(0,91,-4.6),.6))
sd_fre_p=une(prisma(PIN,-5,5),tubo_((0,-40,0),(0,-31,0),3.1),discoy(0,0,14.7,-55.2,-39.5)) # sin el piececillo de la pesa, que no llega a verse
sd_fre_e=une(discoz(0,0,6.95,-40,8.7),discoz(0,0,70.5,-23,-17.5),arco(0,0,75.5,103,-7.6,-6.0),caja(75.4,103,-76.5,-11.5,-14.9,-4.1),caja(75.3,103.1,-12,-10.2,-5.6,4.8),caja(45,133,-76.5,-74.5,-16,7),discoy(57,-4.5,5.6,-76.5,-65.6),discoy(121.4,-4.5,5.6,-76.5,-65.6),caja(-100,200,-140,-76.5,-120,75))
sd_fre=une(sd_fre_f,lambda q:sd_fre_e(q)-.0008)
FRE_V=[vpris(PIN,-5,5,(.9,.9,.88)),vcil((-33,16.8,0),(-9.3,16.8,0),4.1,(.03,.03,.03)),vcil((-39,16.8,0),(-35.2,16.8,0),6,(.6,.6,.58)),vcil((9,16.8,0),(33,16.8,0),1.5,(.6,.6,.58)),vcil((30.7,16.8,0),(33.7,16.8,0),6,(.6,.6,.58)),vcil((0,-40,0),(0,-31,0),3.1,(.7,.7,.7)),vcil((0,-55.2,0),(0,-39.5,0),14.6,(.5,.5,.5)),vcil((-5.5,22,0),(0,91,-4.6),.6,(.5,.5,.5),10),vcil((5.5,22,0),(0,91,-4.6),.6,(.5,.5,.5),10),vcil((0,0,-40),(0,0,8.7),6.95,(.5,.5,.48)),vcil((0,0,-23),(0,0,-17.5),70.5,(.6,.7,.75),64),varco(0,0,75.5,103,-6,(.85,.85,.82)),vcaja(75.4,103,-76.5,-11.5,-14.9,-4.1,(.05,.06,.16)),vcaja(75.3,103.1,-12,-10.2,-5.6,4.8,(.05,.06,.16)),vcaja(45,133,-76.5,-74.5,-16,7,(.05,.06,.16)),vcaja(-60,150,-79,-76.5,-120,75,(.10,.10,.17))]
def freno(ver=1,di=1,semillas=3,DD=(-.20,-.10,-.97),PP=(-.95,-.25,.15),FA=(.55,.30,.78),wfa=40.,W0=(-10,-4,0),wn=(10.,8.,14.),dd=(4.,3.),TH=(18,20,-28,12,14),IX=(38,0,26,14),CO=(42,0,28,16),yy=(-5,-21,-17),nom='fr'):
    n=nat(th=TH,ix=IX,co=CO,an=(50,0,40,22),me=(56,-4,44,24),w=W0);t1=N([.956,-.293,0]);t2=N([-.956,-.293,0]);u=N([.293,.956,0]);so=float(t1@np.array([9.9,-12.1,0]))
    con=[dict(f=2,t=.62,n=X,s=9.85*mm,w=1.,wn=wn[0],ka=1.,lim=[(Y,(yy[0]-4)*mm,(yy[0]+3)*mm,4e5),(Z,-3*mm,3.5*mm,8e5)],d=((-.15,-.2,-.95),dd[0]),ini=(9.8*mm,yy[0]*mm,0)),dict(f=3,t=.62,n=t1,s=so*mm,w=.9,wn=wn[1],ka=1.,lim=[(Y,(yy[1]-4)*mm,(yy[1]+4)*mm,3e5),(Z,-3*mm,3.5*mm,8e5)],d=((-.15,-.2,-.95),dd[1]),ini=(7.2*mm,yy[1]*mm,0)),
         dict(f=1,t=.60,n=t2,s=so*mm,w=1.4,wn=wn[2],ka=1.1,lim=[(Y,(yy[2]-4)*mm,(yy[2]+4)*mm,4e5),(Z,-3*mm,3.5*mm,8e5)],ini=(-8.4*mm,yy[2]*mm,0))]
    R0=marco_inicial(DD,PP);op=dict(fa=(FA,wfa),wnat=.22,hueco=.0012,cede=.0011,salto=5);t=time.time()
    o=porpasos(n,con,sd_fre,R0,op,semillas=semillas);W=cuenta(o,sd_fre);print('  s',round(time.time()-t))
    if ver:dibuja(nom,W,FRE_V,(16,-14,20),L=400)
    if ver==2:return dict(ce=o)
    q=abre(o,n,con,sd_fre,R0,dict(op,kp=1.2e6),pasos=(.003,.006,.009));Wa=cuenta(q,sd_fre)
    if ver:dibuja('fa',Wa,FRE_V,(16,-14,20))
    return dict(ce=o,ab=q)
# el freno, cogido por la pesa: el pulgar encima y el índice y el corazón debajo
def pesa(ver=1,semillas=2,DD=(-.15,.05,-.98),PP=(.05,1,-.10),FA=(.34,.30,.89),wfa=45.,W0=(-6,-4,0),TH=(10,26,-20,14,14),IX=(38,0,24,12),CO=(42,0,28,14),AN=(48,0,36,18),ME=(54,-4,40,20),wn=(10.,8.,16.),px=(6,10),pix=(4,6),pco=(-8,5),nom='pe',SG=10,anu=0):
    n=nat(th=TH,ix=IX,co=CO,an=AN,me=ME,w=W0,sw=SG);b=lambda f,x,z,w,k:dict(f=f,t=.62,n=-Y,s=55.2*mm,w=w,wn=k,ka=.55,lim=[(X,(x-3)*mm,(x+3)*mm,6e5),(Z,(z-2)*mm,(z+3)*mm,1.2e6)],ini=(x*mm,-55.2*mm,z*mm))
    con=[b(2,*pix,1.,wn[0]),b(3,*pco,.9,wn[1]),dict(f=1,t=.60,n=Y,s=-39.5*mm,w=1.4,wn=wn[2],ka=1.1,lim=[(X,(px[0]-3)*mm,(px[0]+2)*mm,1.2e6),(Z,(px[1]-2)*mm,(px[1]+1)*mm,1.6e6)],ini=(px[0]*mm,-39.5*mm,px[1]*mm))]
    R0=marco_inicial(DD,PP);op=dict(fa=(FA,wfa),wnat=.22,hueco=.0012,cede=.0011,salto=5,blandas=[1,2,3]);t=time.time()
    o=porpasos(n,con,sd_fre,R0,op,semillas=semillas);W=cuenta(o,sd_fre);print('  s',round(time.time()-t))
    if ver:dibuja(nom,W,FRE_V,(12,-30,28),L=400)
    if ver==2:return dict(ce=o)
    q=abre(o,n,con,sd_fre,R0,dict(op,kp=1.2e6),pasos=(.003,.006,.009));Wa=cuenta(q,sd_fre)
    if ver:dibuja(nom+'a',Wa,FRE_V,(12,-30,28))
    return dict(ce=o,ab=q)
if __name__=='__main__':
    k=sys.argv[1];r=globals()[k](**(eval('dict('+sys.argv[2]+')') if len(sys.argv)>2 else {}));
    if 'ver=2' in ' '.join(sys.argv):pickle.dump({a:{b:v for b,v in q.items() if b!='con'} for a,q in r.items()},open('/tmp/pr_'+re.search(r"nom='(\w+)'",' '.join(sys.argv)+"nom='x'").group(1)+'.pkl','wb'));sys.exit()
    O=pickle.load(open(P0,'rb'));O['st_'+k]={a:{b:v for b,v in q.items() if b!='con'} for a,q in r.items()};pickle.dump(O,open(P0,'wb'))
