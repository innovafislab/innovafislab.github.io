# expo.py : de las posturas (posturas.pkl) y la textura (/tmp/at.npz, atlas.py) a los archivos que lleva la página: fis_mano2_d.js (malla, piel y relieve) y fis_mano2_<caso>.js (los puntos de cada postura)
import bpy,numpy as np,json,base64,cv2,pickle,sys
from scipy import sparse
from mathutils.bvhtree import BVHTree
from mathutils import Vector
import post,unas
from post import N,M,Pieza,piel,KB
from mv import Mano,D,rot
from atlas import coloca,W as AW,H as AH
DEST='/home/claude/w/taller/af/common/'
b64=lambda a:base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
CORTE=.046
G=Mano(corte=.10);C=Mano(corte=CORTE)                     # G: con más antebrazo, para medir la muñeca; C: la que se dibuja
def rigida(m):
    # la piel que rodea la uña, rígida con la última falange
    for f in range(1,6):
        u=unas.UN[f];M_=unas.marco(m,f);q=m.V-(M_['c']-M_['n']*u['r0']*1e-3);a,n=q@M_['a']*1e3,q@M_['n']*1e3;y=q@M_['d']*1e3;p=np.degrees(np.abs(np.arctan2(a,n)));s=unas.sst(u['yp']-2.5,u['yp']+.6,y)*(1-unas.sst(85,125,p))*(np.hypot(a,n)<u['r0']*2.)*(y<u['ye']+4);w=m.W[:,3*f].copy();w2=w+(1-w)*s;k=(1-w2)/np.maximum(1-w,1e-9);o=w<1-1e-9
        m.W[o]*=k[o][:,None];m.W[:,3*f]=np.where(o,w2,w);m.ms*=(1-s)[:,None]
    m.W/=m.W.sum(1,keepdims=True);m.dt=m.V-m.alisa(m.V)
rigida(G);iC=np.searchsorted(G.ori,C.ori);assert (G.ori[iC]==C.ori).all() and np.abs(G.V[iC]-C.V).max()<1e-12
def subdiv(F,n):
    # un paso de Catmull-Clark, como matriz: puntos de los vértices, de las caras y de las aristas
    nf=len(F);H=np.vstack([F[:,[j,(j+1)%4]] for j in range(4)]);K=np.sort(H,1);E,inv=np.unique(K,axis=0,return_inverse=True);inv=inv.ravel();ne=len(E);fa=np.tile(np.arange(nf),4);cu=np.bincount(inv,minlength=ne)
    r=np.arange;A=sparse.coo_matrix;Fp=A((np.full(4*nf,.25),(np.repeat(r(nf),4),F.ravel())),(nf,n)).tocsr();Me=A((np.full(2*ne,.5),(np.repeat(r(ne),2),E.ravel())),(ne,n)).tocsr()
    Ef=A((np.ones(4*nf),(inv,fa)),(ne,nf)).tocsr();bo=cu==1;Dg=lambda v:sparse.diags(v)
    Ep=Dg(np.where(bo,1.,.5))@Me+Dg(np.where(bo,0.,.25))@Ef@Fp
    vf=A((np.ones(4*nf),(F.ravel(),np.repeat(r(nf),4))),(n,nf)).tocsr();ve=A((np.ones(2*ne),(E.ravel(),np.repeat(r(ne),2))),(n,ne)).tocsr();cf=np.asarray(vf.sum(1)).ravel();ce=np.asarray(ve.sum(1)).ravel();vb=np.asarray(ve@bo.astype(float)).ravel()>0
    I=sparse.identity(n);inn=Dg(1/cf)@(Dg(1/cf)@vf@Fp+2*Dg(1/ce)@ve@Me+Dg(cf-3)@I);vb2=A((np.ones(2*bo.sum()),(E[bo].ravel(),E[bo][:,::-1].ravel())),(n,n)).tocsr();brd=.75*I+.125*vb2
    Vp=Dg((~vb).astype(float))@inn+Dg(vb.astype(float))@brd;return sparse.vstack([Vp,Fp,Ep]).tocsr(),nf,ne
S,nf,ne=subdiv(C.F,len(C.V))
UV0,_=coloca(C);UU=[unas.Una(C,S,f,UV0) for f in range(1,6)] if __name__=='__main__' else []
HU=[u.hunde(C.V) for u in UU]                              # por dedo, lo que baja la malla para dejar sitio a la uña nueva
def aplasta(V,d,it=60):
    # la yema cede donde toca: ningún punto de la superficie que se dibuja queda dentro de la pieza
    V=V.copy();St=S.T.tocsr();h=1e-6
    for _ in range(it):
        X=S@V;q=d(X);k=np.where(q<.00004)[0]
        if not len(k):break
        g=np.stack([(d(X[k]+h*np.eye(3)[a])-q[k])/h for a in range(3)],1);dl=np.zeros_like(X);dl[k]=(.00006-q[k])[:,None]*g;m=np.zeros(len(X));m[k]=1;w=St@m;V+=(St@dl)/np.maximum(w,1e-9)[:,None]*(w>1e-6)[:,None]
    q=d(S@V);return V,q.min()*1000,int((q<0).sum())
def seccion(V,F,o,e,a,b,t,n=48):
    # radio del antebrazo a la distancia t de la muñeca, en n direcciones alrededor de e
    T=np.vstack([F[:,[0,1,2]],F[:,[0,2,3]]]);q=V-o;h=q@e-t;P=np.c_[q@a,q@b];R=np.zeros(n);an=np.arange(n)/n*2*np.pi
    for f in T:
        s=h[f];
        if s.min()>0 or s.max()<0:continue
        p=[P[f[i]]+(P[f[j]]-P[f[i]])*(s[i]/(s[i]-s[j])) for i,j in((0,1),(1,2),(2,0)) if s[i]*s[j]<0]
        if len(p)<2:continue
        x,y=p[0],p[1];A=np.arctan2(x[1],x[0]);B=np.arctan2(y[1],y[0]);dA=(B-A+np.pi)%(2*np.pi)-np.pi
        for k in range(n):
            u=((an[k]-A+np.pi)%(2*np.pi)-np.pi)
            if abs(dA)>1e-9 and 0<=u/dA<=1:
                c,s_=np.cos(an[k]),np.sin(an[k]);D_=y-x;den=c*D_[1]-s_*D_[0]
                if abs(den)>1e-12:r=(x[0]*D_[1]-x[1]*D_[0])/den;R[k]=max(R[k],r) if 0<r<.09 else R[k]
    if (R==0).any():
        k=np.where(R>0)[0];R=np.interp(np.arange(n),np.r_[k-n,k,k+n],np.tile(R[k],3))
    return R
def marcoN(e,Ee):X=N(e);Z=N(np.cross(X,Ee));return np.stack([X,np.cross(Z,X),Z],1)
def caso(k,r,pieza,sale):
    ce=r['ce'];B=ce['R'] if 'R' in ce else marcoN(ce['e'],ce['Ee']);c=ce['c'];o={};inf=[]                # con R, la mano va en los ejes de la propia pieza
    if 'az' in r:o['az']=round(float(np.radians(r['az'])),4)                # acimut del antebrazo, desde la perpendicular a la línea que va del pulgar a los otros dedos
    dn=lambda X:pieza(X)                      # distancia a la pieza, ya en su sistema (x, su eje)
    P={}
    for a in('ce','ab','ga','gb'):
        if a not in r:continue
        q=r[a];V=G.pon(q['p'],G=G.fk(q['p']));V=(V-c)@B;v=V[iC];Gk=G.fk(q['p'])
        for f in range(5):v=v+HU[f]@Gk[3*f+3][:3,:3].T@B
        o.setdefault('u',{})[a]=[[round(float(x),5) for x in np.r_[(Gk[3*f+3][:3,:3]@UU[f].M['c']+Gk[3*f+3][:3,3]-c)@B,*[(Gk[3*f+3][:3,:3]@UU[f].M[k_])@B for k_ in 'adn']]] for f in range(5)]
        v0=v
        v,mi,nd=aplasta(v,dn);P[a]=v;inf.append('%s: hasta %.2f mm, %d dentro (cede %.2f mm)'%(a,mi,nd,np.linalg.norm(v-v0,axis=1).max()*1000))
        if a=='ce':
            Gk=G.fk(q['p']);Rw=Gk[16][:3,:3];tr=lambda x:(Rw@x)@B;e,n=tr(G.e),tr(G.wn);la=np.cross(n,e);w0=(G.H['w']-c)@B;ST=[.012,.020,.030,.045,.060,.078];sc=np.array([seccion(V,G.F,w0,e,la,n,t) for t in ST])
            o['w']=[round(float(x),5) for x in w0];o['e']=[round(float(x),5) for x in e];o['n']=[round(float(x),5) for x in n];o['t']=ST;o['s']=b64(np.clip(np.round(sc*4000),0,255).astype(np.uint8));inf.append('muñeca: radios %s mm'%(np.round(sc.mean(1)*1000,1)))
    if k=='pendulo':P['ab']=P['ce']+.80*(P['ab']-P['ce'])                                      # abierta del todo, el índice rozaba la torre
    # lo que queda dentro del puño, algo más estrecho: no asoma
    e,n=np.array(o['e']),np.array(o['n']);w0=np.array(o['w'])
    for a in P:
        q=P[a]-w0;h=q@e;rd=q-h[:,None]*e;t=np.clip((h-.020)/.022,0,1);t=t*t*(3-2*t)*(np.linalg.norm(rd,axis=1)<.05);P[a]=P[a]-rd*(.20*t)[:,None]
    Q=lambda v:np.round(v*1e5).astype(np.int16)
    assert max(np.abs(v).max() for v in P.values())<.32
    o['ce']=b64(Q(P['ce']));rest=[a for a in P if a!='ce']
    if rest:
        mv=np.where(np.max([np.linalg.norm(P[a]-P['ce'],axis=1) for a in rest],axis=0)>3e-5)[0];o['mv']=b64(mv.astype(np.uint16));inf.append('se mueven %d de %d'%(len(mv),len(P['ce'])))
        for a in rest:o[a]=b64(Q(P[a])[mv])
    t='/* la mano sobre %s: los puntos de cada postura, calculados con af/mano_fis (post.py, todas.py, expo.py) */\nconst %s=%s;\n'%(sale[2],sale[1],json.dumps(o,separators=(',',':')))
    open(DEST+sale[0],'w').write(t);print(k,len(t),'·',' · '.join(inf));return P,o
def base():
    m=C;o,_=coloca(m);o=o.copy();o[m.isl>0]=[1040.,760.]                          # la uña de antes queda debajo de la nueva: del color de la piel
    uv=np.round(o*16).astype(np.int64);key=np.c_[m.F.ravel(),uv.reshape(-1,2)];u,inv=np.unique(key,axis=0,return_inverse=True);inv=inv.ravel()
    nC=len(u);cv=u[:,0];cu=np.clip(np.round(u[:,1:]/16/np.array([unas.AW2,AH])*65535),0,65535).astype(np.uint16)
    # datos de cada rincón: uña; rugosidad; cuánta luz deja pasar (fino); a qué distancia de la muñeca
    at=np.load('/tmp/at.npz');rg=cv2.GaussianBlur(at['rug'].astype(np.float32),(0,0),7);px=np.clip(np.round(u[:,1:]/16).astype(int),0,[AW-1,AH-1]);ru=rg[px[:,1],px[:,0]]
    un=np.zeros(nC)
    T=np.vstack([m.F[:,[0,1,2]],m.F[:,[0,2,3]]]);bv=BVHTree.FromPolygons([Vector(x) for x in m.V],T.tolist());fn=np.cross(m.V[m.F[:,2]]-m.V[m.F[:,0]],m.V[m.F[:,3]]-m.V[m.F[:,1]]);vn=np.zeros_like(m.V);[np.add.at(vn,m.F[:,j],fn) for j in range(4)];vn/=np.linalg.norm(vn,axis=1)[:,None]+1e-15
    th=np.zeros(len(m.V));rs=np.random.RandomState(1);di=rs.randn(40,3);di/=np.linalg.norm(di,axis=1)[:,None]
    for i,(p,n) in enumerate(zip(m.V,vn)):
        s=[]
        for d in di:
            d=N(-n*1.3+d);h=bv.ray_cast(Vector(p-n*2e-4),Vector(d),.05);s.append(h[3] if h[0] is not None else .05)
        th[i]=np.mean(np.exp(-np.array(s)/.0085))
    print('fino: p5 %.2f mediana %.2f p95 %.2f'%tuple(np.percentile(th,[5,50,95])))
    f=np.c_[un,np.clip((ru-.2)/.5,0,1),np.clip(th/.6,0,1)[cv],np.clip(((m.V-m.H['w'])@m.e)[cv]/.06+.3,0,1)];f=np.round(f*255).astype(np.uint8)
    # las uñas nuevas y la piel que las rodea, en su sitio de la imagen; donde estaban las de antes, piel lisa
    AW2=unas.AW2;c8=np.zeros((AH,AW2,3),np.float32);c8[:,:AW]=at['c8'];c8[:,1826:]=np.median(at['c8'][600:900,300:700].reshape(-1,3),0);g8=np.full((AH,AW2),127.5,np.float32);g8[:,:1826]=at['g8'][:,:1826];gr,cr=unas.grano(at);s1=unas.Sup(C,S,C.V+sum(HU),UV0);PZ=[]
    for u in UU:
        x,z=unas.pinta(u,unas.base(u,at['c8'],at['g8']),gr,cr);X0,Y0=unas.SIT[u.f];h,w=z.shape;assert X0+w<AW2-4 and Y0+h<AH-2
        # alrededor, sus propios bordes, para que al reducir la imagen no entre lo de al lado
        t=8;A=cv2.copyMakeBorder((x[...,::-1]*255).astype(np.float32),t,t,t,t,cv2.BORDER_REPLICATE);B=cv2.copyMakeBorder(((z/unas.GUN+.5)*255).clip(0,255).astype(np.float32),t,t,t,t,cv2.BORDER_REPLICATE);y0=max(0,Y0-t);y1=min(AH,Y0+h+t);x1=min(AW2,X0+w+t);c8[y0:y1,X0-t:x1]=A[y0-Y0+t:y1-Y0+t,:x1-X0+t];g8[y0:y1,X0-t:x1]=B[y0-Y0+t:y1-Y0+t,:x1-X0+t];PZ.append(unas.piezas(u,s1,S@np.c_[np.bincount(cv,f[:,1]/255.,len(m.V))/np.maximum(np.bincount(cv,minlength=len(m.V)),1),np.bincount(cv,f[:,2]/255.,len(m.V))/np.maximum(np.bincount(cv,minlength=len(m.V)),1)]))
    c8,g8=c8.round().astype(np.uint8),g8.round().astype(np.uint8);cv2.imwrite('/tmp/at_c2.png',c8);cv2.imwrite('/tmp/at_h2.png',g8);c2=cv2.resize(c8,(AW2//2,AH//2),interpolation=cv2.INTER_AREA);e=lambda im,q:'data:image/webp;base64,'+base64.b64encode(cv2.imencode('.webp',im,[cv2.IMWRITE_WEBP_QUALITY,q])[1].tobytes()).decode()
    q=inv.reshape(-1,4)
    # el sentido de las caras: hacia fuera
    ce=m.V.mean(0);out=((m.V[m.F].mean(1)-ce)*fn).sum();q=q if out>0 else q[:,::-1];print('sentido',out>0,'rincones',nC,'puntos',len(m.V),'caras',len(q))
    o=dict(cv=b64(cv.astype(np.uint16)),cu=b64(cu),q=b64(q.astype(np.uint16)),f=b64(f),im=e(c8,84),al=e(g8,58))
    ci=np.cumsum([0]+[len(p['P']) for p in PZ]);J=lambda k:np.concatenate([p[k] for p in PZ]);o.update(uc=[int(x) for x in ci],up=b64(np.round(J('P')*100).astype(np.int16)),un=b64(np.round(J('N')*127).astype(np.int8)),uu=b64(np.clip(np.round(J('U')/np.array([AW2,AH])*65535),0,65535).astype(np.uint16)),uf=b64(np.round(J('F')*255).astype(np.uint8)),ui=b64(np.concatenate([p['T']+c for p,c in zip(PZ,ci)]).astype(np.uint16)));print('uñas:',ci[-1],'puntos',len(np.concatenate([p['T'] for p in PZ])),'triángulos')
    t='/* la mano: malla, piel y relieve de «Vitruvian», de Sean Buckley y Olaf Delgado-Friedrichs (dominio público, CC0). Se hace con af/mano_fis (atlas.py, expo.py) */\nconst MANO_D=%s;\n'%json.dumps(o,separators=(',',':'));open(DEST+'fis_mano2_d.js','w').write(t);print('fis_mano2_d.js',len(t),{k:len(v) for k,v in o.items()})
def cilx(R,a,b):
    # cilindro a lo largo de x, de a a b
    def d(X):
        r=np.hypot(X[:,1],X[:,2])-R;x=np.abs(X[:,0]-(a+b)/2)-(b-a)/2;return np.where((r>0)&(x>0),np.hypot(np.maximum(r,0),np.maximum(x,0)),np.maximum(r,x))
    return d
CASOS=dict(maxwell=(cilx(.0096,-.0059,.0059),('fis_mano2_max.js','MANO_MAX','el tope de la rueda de Maxwell')),pendulo=(lambda X:np.linalg.norm(X,axis=1)-.0125,('fis_mano2_pen.js','MANO_PEN','la bola del péndulo')),
 pesas=(cilx(.0120,-.0060,.0600),('fis_mano2_hoo.js','MANO_HOO','las pesas de Hooke')),tubo=(cilx(.0088,-.120,.027),('fis_mano2_pla.js','MANO_PLA','el tubo del dinamómetro de 5 N')))
def newton():
    import newton as n;return dict(carro=(n.sd_car,('fis_mano2_car.js','MANO_CAR','el carrito de Newton')),disparo=(n.sd_emb(1),('fis_mano2_dis.js','MANO_DIS','el émbolo del cable de disparo')))
if __name__=='__main__':
    if {'carro','disparo'}&set(sys.argv[1:]):CASOS.update(newton())
    O=pickle.load(open('posturas.pkl','rb'));a=sys.argv[1:] or ['base',*CASOS]
    if 'base' in a:base()
    for k in a:
        if k in CASOS:caso(k,O[k],*CASOS[k])
