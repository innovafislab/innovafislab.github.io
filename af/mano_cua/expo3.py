# expo2.py: de las posturas de coge.py a common/cua_manoh_d.js. Todas van en el marco de la palma (el hueso de la mano), y así se pasa de una a otra moviendo solo los dedos. De cua_manoz_d.js salen las caras, la piel y la manga
import json,base64,sys
from coge import *
from atlas import M1,M2,F1,F2
import prt
from scipy.spatial.transform import Rotation as Ro
M=(M2@M1).tocsr();MT=M.T.tocsr()
pR={'w':[-14,-3,0],'f2-1':[27,3,0],'f2-2':[30,0,0],'f2-3':[13,0,0],'f3-1':[33,1,0],'f3-2':[33,0,0],'f3-3':[15,0,0],'f4-1':[37,-1,0],'f4-2':[34,0,0],'f4-3':[16,0,0],'f5-1':[38,1,0],'f5-2':[32,0,0],'f5-3':[15,0,0],'f1-1':[-20,6,-18],'f1-2':[-8,0,0],'f1-3':[-10,0,0]}
def palma(p):return huesos(p)[0][0]
def grad(f,P,e=1e-5):
    g=np.zeros_like(P)
    for k in range(3):
        a=P.copy();b=P.copy();a[:,k]+=e;b[:,k]-=e;g[:,k]=(f(a)-f(b))/(2*e)
    return g/np.maximum(np.linalg.norm(g,axis=1),1e-12)[:,None]
def aplasta(V,sdf,it=60,hol=-.00012):
    V=V.copy();V0=V.copy()
    for k in range(it):
        X=M@V;d=sdf(X);mal=d<hol
        if not mal.any():break
        g=grad(sdf,X[mal]);D=np.zeros_like(X);D[mal]=(hol-d[mal])[:,None]*g;c=MT@D;w=MT@(mal*1.);V+=np.where(w[:,None]>.02,c/np.maximum(w,.25)[:,None],0)*.9
    X=M@V;print('  aplastada: queda metido %.2f mm; lo más movido %.2f mm'%(sdf(X).min()*1000,np.linalg.norm(V-V0,axis=1).max()*1000));return V
ST={};XG={}
V=pon(pR)*ESC;Rg=palma(pR);ST['R']=dict(V=V@Rg,p=pR,Rg=Rg,oc=None)
from mira3 import cil,tri
def hidrogeno():
    global ST
    for k in 'TPK':
        x=np.load('coge_'+k+'.npy');z=PZ[k];p=ang(x[6:]);V=aplasta(coloca(x,True),lambda P:sdfC(P,z['R'],z['eje'],*z['h']));A=Ro.from_rotvec(x[:3]).as_matrix();t=x[3:6]*.01;Rg=palma(p);X=A@Rg;ST[k]=dict(V=(V-t)@X,p=p,Rg=Rg);XG[k]=(X,t)
        C,Q=cil(z['R'],*z['h'],eje='y' if z['eje']==1 else 'z');ST[k]['oc']=((C-t)@X,Q)
    # A: la de K, con los dedos abiertos y la muñeca igual
    AB={'f2-1':[-17,2,0],'f2-2':[2,0,0],'f3-1':[-17,1,0],'f3-2':[2,0,0],'f4-1':[-16,0,0],'f4-2':[3,0,0],'f5-1':[-6,0,0],'f1-1':[9,-6,-13],'f1-2':[-6,0,0]};pA={k:[a+b for a,b in zip(v,AB.get(k,[0,0,0]))] for k,v in ST['K']['p'].items()}
    V=pon(pA,fino=True)*ESC;Rg=palma(pA);ST['A']=dict(V=V@Rg,p=pA,Rg=Rg,oc=None);X,t=XG['K'];z=PZ['K'];W_=(M@ST['A']['V'])@X.T+t;print('A: lo más cerca del mando, %.1f mm'%(sdfC(W_,z['R'],z['eje'],*z['h']).min()*1000),'y del panel, %.1f mm'%(W_[:,2].min()*1000));Oa=puntos(pA);Ok=puntos(ST['K']['p']);print('  se abren (mm):',{f:round(float(np.linalg.norm(Oa[f][3]-Ok[f][3])*ESC*1000)) for f in Oa});
    # B: la de T, abierta, para llegar a la funda sin tocarla
    AB={'f2-1':[-26,3,0],'f2-2':[-9,0,0],'f2-3':[-4,0,0],'f3-1':[-25,1,0],'f3-2':[-20,0,0],'f3-3':[-8,0,0],'f4-1':[-25,-1,0],'f4-2':[-18,0,0],'f4-3':[-7,0,0],'f5-1':[-24,-3,0],'f5-2':[-3,0,0],'f5-3':[-2,0,0],'f1-1':[2,16,0],'f1-2':[-3,0,0],'f1-3':[-6,0,0]};pB={k:[a+b for a,b in zip(v,AB.get(k,[0,0,0]))] for k,v in ST['T']['p'].items()}
    V=pon(pB,fino=True)*ESC;Rg=palma(pB);ST['B']=dict(V=V@Rg,p=pB,Rg=Rg,oc=None);ST={k:ST[k] for k in 'RTPAKB'}
    return ST,dict(T=[5,1],P=[0,2],A=[0,3],K=[3,4])

# ---- Efecto Zeeman: V, el polarizador cogido por el vástago (coge_v.py); W, la misma con el pulgar y el índice abiertos
def zeeman():
    import coge_v as CV
    from scipy.optimize import least_squares
    x=np.load('coge_V.npy');p=ang(x[6:]);V=aplasta(coloca(x,True),CV.todo);A=Ro.from_rotvec(x[:3]).as_matrix();t=x[3:6]*.01;Rg=palma(p);X=A@Rg;ST['V']=dict(V=(V-t)@X,p=p,Rg=Rg);XG['V']=(X,t)
    a=np.linspace(0,2*np.pi,48,endpoint=False);P=np.concatenate([[[h,r*np.cos(q),r*np.sin(q)] for q in a] for h,r in((-.0045,.030),(-.0045,.075),(.0045,.075),(.0045,.030))]);Q=np.array([[k*48+i,k*48+(i+1)%48,((k+1)%4)*48+(i+1)%48,((k+1)%4)*48+i] for k in range(4) for i in range(48)]);ST['V']['oc']=((P-t)@X,Q)
    JT=[('f1-1',0),('f1-1',1),('f1-1',2),('f1-2',0),('f1-3',0),('f2-1',0),('f2-1',1),('f2-2',0),('f2-3',0)];en=lambda q:(pon(q,fino=False)*ESC)@A.T+t;V0=en(p);c1=V0[PADK[1]].mean(0);c2=V0[PADK[2]].mean(0)
    def q_(d):
        q={a:list(b) for a,b in p.items()}
        for (n,k),v in zip(JT,d):q[n][k]+=float(v)
        return q
    # con el polarizador puesto del todo, el pulgar y el índice quedan a los dos lados de la columna, debajo del canto
    def col0(P):
        r_=np.hypot(P[:,0],P[:,2])-.0120;h=P[:,1]+.0766;return np.where((r_>0)|(h>0),np.hypot(np.maximum(r_,0),np.maximum(h,0)),np.maximum(r_,h))
    def f(d):V=en(q_(d));r=list((V[PADK[1]].mean(0)-c1-np.array([.003,.001,.020]))/.002)+list((V[PADK[2]].mean(0)-c2-np.array([.003,.001,-.018]))/.002)+list(np.array(d)/np.array([14,14,16,9,8,12,7,12,6]));r+=list(np.minimum(V[TODO][:,0]+.0116,0)/.0006);r+=list(np.minimum(col0(V[TODO])-.0015,0)/.0006);r+=list(np.minimum(CV.todo(V[TODO])-.0006,0)/.0005);return np.array(r)
    o=least_squares(f,np.zeros(9));pW=q_(o.x);print('W: cambios',o.x.round(0),'coste %.1f'%o.cost);Rg=palma(pW);ST['W']=dict(V=(pon(pW,fino=True)*ESC)@Rg,p=pW,Rg=Rg,oc=None)
    W_=(M@ST['W']['V'])@X.T+t;print('W: lo más cerca del polarizador, %.1f mm; de la mesa, %.1f; de la columna, %.1f; yemas'%(CV.todo(W_).min()*1000,(W_[:,0].min()+.0124)*1000,col0(W_).min()*1000),(en(pW)[PADK[1]].mean(0)*1000).round(0),(en(pW)[PADK[2]].mean(0)*1000).round(0));return {k:ST[k] for k in 'WV'},dict(V=[0,1])
ST,PAR=(zeeman if 'zee' in sys.argv else hidrogeno)()
D=json.loads(open('/home/claude/w/mano/base_d.js').read().split('const CUMD=')[1].rstrip().rstrip(';'));B=base64.b64decode(D['b']);T_={'h':np.int16,'H':np.uint16,'b':np.int8,'B':np.uint8}
bl=[];ix={}
def mete(k,a):ix[k]=[sum(len(x) for x in bl),a.size,{'int16':'h','uint16':'H','int8':'b','uint8':'B'}[a.dtype.name]];r=np.ascontiguousarray(a).tobytes();r+=b'\0'*(-len(r)%4);bl.append(r)
na=D['m']['na'];o,n,t=D['ix']['sp'];zs=np.frombuffer(B,T_[t],n,o).reshape(-1,na,3)[:,:,2].mean(1)/2.9e4;nr=int(np.max(np.where(zs<.262)[0]))+2;print('manga:',nr,'filas de',len(zs));D['m']['nr']=nr;D['m']['l']=D['m']['l'][:nr]
for k,(o,n,t) in D['ix'].items():
    if k[0] in 'pt' and k[1:] in('R','O','G'):continue
    a=np.frombuffer(B,T_[t],n,o)
    if k in('sp','st'):a=a[:nr*na*(3 if k=='sp' else 9)]
    mete(k,a)
fr={}
from scipy.sparse import identity
for k,s in ST.items():
    V=M@s['V'];N=normales(V,F2);oc=[(V,F2)]
    if s['oc']:oc.append(s['oc'])
    e=s['Rg'].T@EJ;a=np.cross(e,[0,1,0]);a/=np.linalg.norm(a);b=np.cross(e,a);n=40;P=[];Q=[]
    for q in(.043,.10,.20,.34):
        for i in range(n):w=2*np.pi*i/n;P.append(e*q+a*.038*np.cos(w)+b*.038*np.sin(w))
    for j in range(3):
        for i in range(n):Q.append([j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i])
    oc.append((np.array(P),np.array(Q)));TT=prt.transfer(V,N,oc,n=480);C=prt.ajusta(TT);print(k,'luz: error medio %.3f'%np.abs(M@C-TT).mean(),flush=True)
    assert np.abs(s['V']).max()<.327;mete('p'+k,np.round(s['V']*1e5).astype(np.int16));mete('t'+k,np.clip(np.round(C/1.15*127),-127,127).astype(np.int8))
    G=huesos(s['p']);J=[]
    for f in range(1,6):
        for m in(1,2,3):i=NOM.index(f'f{f}-{m}');A_,a_=G[i];J.append(A_@np.array(BO[i]['h'])+a_)
        J.append(A_@P0[TIP[f]]+a_)
    fr[k]=dict(m=[round(float(v),5) for v in s['Rg'].ravel()],j=[round(float(v),4) for v in (np.array(J)*ESC@s['Rg']).ravel()]) # m, por columnas: del antebrazo a la palma
    if k in XG:fr[k]['x']=[round(float(v),5) for v in XG[k][0].T.ravel()];fr[k]['t']=[round(float(v),5) for v in XG[k][1]] # de la palma a la pieza
blob=b''.join(bl);O={k:v for k,v in D.items() if k not in('ix','fr','b')};O.update(ix=ix,fr=fr,po=list(ST),par=PAR,b=base64.b64encode(blob).decode());QUE={'hid':'R, suelta; B, abierta, y T, cogiendo la funda de un tubo espectral; P, un tubo desnudo por un extremo; A, a punto de coger el mando de una fuente, y K, cogiéndolo','zee':'W, a punto de coger el polarizador por el vástago, y V, cogiéndolo'}['zee' if 'zee' in sys.argv else 'hid'];t='// Hecho con af/mano_cua/ (expo2.py). La malla, los pesos y el tono de la piel de partida son de MakeHuman, de dominio público (CC0). Posturas, en el marco de la palma: '+QUE+'\nconst CUMH='+json.dumps(O,separators=(',',':'),ensure_ascii=False)+';\n'
open(sys.argv[1],'w').write(t);print('archivo',len(t)//1024,'kB')
