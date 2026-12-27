# ruta.py: los puntos del camino y su comprobación, fotograma a fotograma → camino.pkl
from camino import *
def Ry(g):a=np.radians(g);return np.array([[np.cos(a),0,np.sin(a)],[0,1,0],[-np.sin(a),0,np.cos(a)]])
def Rx_(g):a=np.radians(g);return np.array([[1,0,0],[0,np.cos(a),-np.sin(a)],[0,np.sin(a),np.cos(a)]])
def Rz_(g):a=np.radians(g);return np.array([[np.cos(a),-np.sin(a),0],[np.sin(a),np.cos(a),0],[0,0,1]])
CD,CI=np.array([74.3,41.6,222.7]),np.array([12.1,41.6,222.7]);YAW=12.
mez=lambda a,b,k:a*(1-k)+b*k
def rmez(A,B_,k):a,b=quat(A),quat(B_);b=b if a@b>0 else -b;return mat3(a*(1-k)+b*k)
LIB=np.array([22.,3,26,10, 12,-2,-4,12,10, 27,0,30,12, 32,-1,34,14, 37,-5,34,14]) # suelta
for k_ in O:
    if k_[:3]=='tor':O[k_]=dict(O[k_],o=O[k_]['o']+np.array([0,1.,0]))
P_,PA_,S1,SA_=O['pie'],O['pieA'],O['pes'],O['pesA']
def torn(q,c,yaw,d=(0,0,0)):R=Ry(yaw);return dict(R=R@q['R'],o=c+R@(q['o']-c)+np.array(d,float))
K=[]
# ---- la escala: desde la derecha, por encima de los tornillos y por detrás de ellos; abajo, y hacia nosotros
gira=lambda q,G,c:dict(R=G@q['R'],o=c+G@(q['o']-c)) # q, girada con lo que lleva alrededor de c
CS=np.array([43.,76.,192.]);eP=edir(P_)
for t,d,g,mu,pa in((0.,(440,112,300),Rz_(-14)@Ry(-14)@Rx_(-15),(-33,0,-5),1),(0,(100,52,96),Rz_(-6)@Ry(-6)@Rx_(-9),(-39,0,-5),0),(0,(14,25,26),Rz_(-1)@Ry(-1.5)@Rx_(-1.5),None,0),(1.30,(0,12.6,-9.4),np.eye(3),None,1),(1.52,(0,.0,-10.5),np.eye(3),None,1),(1.84,(0,0,0),np.eye(3),None,1)):
    k=gira(P_,g,CS);K.append(key(t,P_,d,pa,R=k['R'],o=k['o'],mu=mu))
# ---- la suelta y va al tornillo de la derecha
K.append(key(1.90,P_,para=True));D0,D1,DA_=O['torD-1'],O['torD+1'],O['torDA'];eD=edir(O['torD']);Y0,Y1=-.5,-18.
K+=[key(0,PA_,(4,0,3)),key(0,PA_,(26,12,20),x=mez(PA_['x'],DA_['x'],.4),R=rmez(P_['R'],DA_['R'],.35),e=mez(eP,eD,.35),tw=mez(P_['mu'][2],DA_['mu'][2],.35)),key(0,DA_,(9,26,14),e=eD),key(0,DA_,**torn(DA_,CD,Y0,(0,4,1)),e=eD)]
def vueltas(t,q0,q1,qm,qa,c,e,n=3,ds=.25,dr=.16):
    L=[key(t,q0,para=True,**torn(q0,c,Y0),e=e)];M=[]
    for i in range(n):
        a=ds+(.04 if i==n-1 else 0);L.append(key(t+a/2,qm,**torn(qm,c,(Y0+Y1)/2),e=e));L.append(key(t+a,q1,para=True,**torn(q1,c,Y1),e=e));M.append((t,t+a));t+=a
        if i<n-1:L.append(key(t+dr/2,qa,**torn(qa,c,(Y0+Y1)/2,(0,.8,0)),e=e));L.append(key(t+dr,q0,para=True,**torn(q0,c,Y0),e=e));t+=dr
    return L,M,t
L,MD,t=vueltas(2.86,D0,D1,O['torD+0'],DA_,CD,eD);K+=L
# ---- al de la izquierda, por delante del poste
I0,I1,IA_=O['torI-1'],O['torI+1'],O['torIA'];eI=edir(O['torI']);K.append(key(t+.05,D1,para=True,**torn(D1,CD,Y1),e=eD));t+=.05
K+=[key(0,DA_,**torn(DA_,CD,Y1*.8,(2,6,4)),e=eD),key(0,DA_,x=mez(DA_['x'],IA_['x'],.5),R=rmez(DA_['R'],IA_['R'],.5),o=mez(DA_['o'],IA_['o'],.5)+np.array([4,26,30]),e=mez(eD,eI,.5),tw=mez(DA_['mu'][2],IA_['mu'][2],.5)),key(0,IA_,(4,18,14),e=eI),key(0,IA_,**torn(IA_,CI,Y0,(0,4,2)),e=eI)]
L,MI,t=vueltas(t+.78,I0,I1,O['torI+0'],IA_,CI,eI);K+=L;K.append(key(t+.05,I1,para=True,**torn(I1,CI,Y1),e=eI));t+=.05
# ---- se va
K+=[key(0,IA_,**torn(IA_,CI,Y1*.8,(3,7,6)),e=eI),key(0,IA_,(40,34,50),x=mez(IA_['x'],LIB,.6),R=Ry(-8)@IA_['R'],mu=(-24,4,-3)),key(0,IA_,(180,48,150),x=LIB,R=Ry(-14)@IA_['R'],mu=(-22,0,-2)),key(t+.92,IA_,(470,55,330),para=True,x=LIB,R=Ry(-20)@IA_['R'],mu=(-20,0,0))];t+=.92;TV=t # TV: la mano, fuera, vacía
# ---- el freno: por delante de la escala y, de frente, al buje
CF=np.array([-46.,100.,201.]);eS=edir(S1);t+=.02;TF=t
for dt,d,g,mu,pa in((0.,(440,66,300),Rz_(10)@Ry(-14),(-30,4,-4),1),(0,(104,28,100),Rz_(4)@Ry(-6),(-42,8,-8),0),(0,(10,4,46),Rz_(.6),None,0),(0,(0,0,30),np.eye(3),None,0),(0,(0,0,23),np.eye(3),None,0),(1.48,(0,0,0),np.eye(3),None,1)):k=gira(S1,g,CF);K.append(key(t+dt if dt else (t if pa else 0),S1,d,pa,R=k['R'],o=k['o'],mu=mu));K[-1]['mas']=22 if d==(0,0,0) else 0
t+=1.48;TP=t;K.append(key(t+.05,S1,para=True));t+=.05;TS=t
K+=[key(0,SA_,(2.5,0,2)),key(0,SA_,(13,2.6,12)),key(0,SA_,(22,8,22)),key(0,SA_,(36,18,36)),key(0,SA_,(150,36,120),x=mez(SA_['x'],LIB,.6),mu=(-36,4,-6)),key(t+1.06,SA_,(470,50,310),para=True,x=LIB,R=Ry(-14)@SA_['R'],mu=(-26,0,-3))]
C=Camino(K)
INST=dict(puesta=1.84,suelta=1.90,D=MD,I=MI,fuera=TV,freno=TF,pone=TP,suelta2=TS,T=C.T)
def tornillo(M,t,n=3):
    # 0, flojo; 1, apretado
    a=0.
    for i,(p,q) in enumerate(M):
        if t>=q:a=(i+1)/n
        elif t>p:s=(t-p)/(q-p);a=(i+s*s*s*(10-15*s+6*s*s))/n;break
        else:break
    return a
if __name__=='__main__':
    from mapa_ret import *
    t,X,Q,Oo,Ee,tw=C.muestra();MU=np.array([muneca(mat3(Q[i]),Ee[i],tw[i]) for i in range(len(t))]);AD=np.array([tornillo(MD,s) for s in t]);AI=np.array([tornillo(MI,s) for s in t]);print({k:(v if not isinstance(v,float) else round(v,2)) for k,v in INST.items()},len(t),'fotogramas')
    pickle.dump(dict(t=t,X=X,Q=Q,O=Oo,E=Ee,MU=MU,AD=AD,AI=AI,I=INST),open(S_+'camino.pkl','wb'))
    v=np.linalg.norm(np.diff(Oo,axis=0),axis=1)*FPS/1000;v[int(TV*FPS)-1:int(TF*FPS)+2]=0;print('velocidad máxima de la muñeca %.2f m/s'%v.max(),'muñeca: doblar %.0f a %.0f, ladear %.0f a %.0f'%(MU[:,0].min(),MU[:,0].max(),MU[:,1].min(),MU[:,1].max()));print('ángulos fuera de rango:',[(int(k),round(float(X[:,k].min()-LO[k]),1),round(float(HI[k]-X[:,k].max()),1)) for k in range(21) if X[:,k].min()<LO[k]-2 or X[:,k].max()>HI[k]+2])
    import sys
    if len(sys.argv)>1:
        ult=None
        for i in range(0,len(t),int(sys.argv[1])):
            s=t[i];R=mat3(Q[i]);V=manoV(X[i],R,Oo[i],MU[i]);h1=s<=INST['suelta']+1e-6;h2=INST['freno']-1e-6<=s<=INST['suelta2']+1e-6;f=(np.eye(3),np.array([0,.6,0]));m=dict(fijo=ID3,T0=(np.eye(3),np.array([0,.6*(1-AI[i]),0])),T1=(np.eye(3),np.array([0,.6*(1-AD[i]),0])))
            if not h1:m['GSO']=ID3
            if s>INST['suelta2']:m['GFR']=ID3
            tor=(MD[0][0]-.10<s<MD[-1][1]+.12,MI[0][0]-.10<s<MI[-1][1]+.12)
            if tor[0]:m['T1']=None
            if tor[1]:m['T0']=None
            r=ES.choca(V,FH,EH,m);r2=[]
            if h1 or h2:
                g='GSO' if h1 else 'GFR';q=P_ if h1 else S1;A=ES.G[g][0];Rr=R@q['R'].T;W=(A.V-q['o'])@Rr.T+Oo[i];m2=dict(fijo=ID3,T0=m['T0'],T1=m['T1']);
                if h2:m2['GSO']=ID3
                r2=ES.choca(W+np.array([0,.03,0]),A.F,A.E,m2)
            # la manga: un tubo de 47 mm de radio
            sv=np.linspace(34,330,24);ce=Oo[i]+sv[:,None]*Ee[i];d=[];
            for k in('fijo',)+(('GSO',) if not h1 else ()):p=nube[k][0];g_=np.linalg.norm(p-Oo[i],axis=1)<420;d.append(cKDTree(p[g_]).query(ce)[0].min() if g_.any() else 999)
            y=(ce[:,1]).min();msg=(('mano '+str([(a[0],a[1],[str(b)[:12] for b in a[2]],a[3]) for a in r]) if r else '')+(' pieza '+str([(a[0],a[1],[str(b)[:12] for b in a[2]],a[3]) for a in r2]) if r2 else '')+(' manga %.0f mm'%min(d) if min(d)<49 else '')+(' mesa %.0f'%y if y<52 else '')+(' piel en la mesa' if V[:,1].min()<1 else ''))
            if msg:print('t %.2f'%s,msg,flush=True)
