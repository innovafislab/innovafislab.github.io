# pulgar.py : la tabla de la tuerca (tor7.pkl), con el pulgar apoyado de verdad: la piel de la malla, y no solo el punto de la yema, 1 mm por dentro del borde. Mira también entre posturas, con la misma cuenta que hace la página (tuer, en mano.js)
from g_tor7 import *
NB={v:k for k,v in IB.items()};nom=lambda i:NB.get(int(BO[i][W[i].argmax()]),'c');PU=np.array([nom(i)[:2]=='f1' for i in range(nb)]);IN=np.array([nom(i)[:2]=='f2' for i in range(nb)])
TAB=pickle.load(open('tor7.pkl','rb'));P=[[[np.array(g['X'][:21],float),*rel(TS[fi],g)] for g in TAB[i]] for i,fi in enumerate(FIS)]
def dd(T,x,Rr,oo,m):
    X=np.zeros(24);X[:21]=x[:21];V,M=coloca(X,T.R@Rr,T.R@oo+T.c);L=V[m]@T.R-[XT,YT,0];return float(sdf.cilx(L,RT,-2,3.4,(0,0)).min())
def en(fi,al):
    i=min(len(FIS)-2,max(0,int(np.searchsorted(FIS,fi,side='right')-1)));t=(fi-FIS[i])/(FIS[i+1]-FIS[i]);k=[al*(al-1)/2,1-al*al,al*(al+1)/2];x=0;o=0;Q=[]
    for j in range(3):
        a,b=P[i][j],P[i+1][j];qa,qb=[RO.from_matrix(z[1]).as_quat() for z in(a,b)];qb=qb if qa@qb>0 else -qb
        w=np.arccos(np.clip(qa@qb,-1,1));q=qa if w<1e-6 else (np.sin((1-t)*w)*qa+np.sin(t*w)*qb)/np.sin(w);Q.append(q);x=x+k[j]*(a[0]*(1-t)+b[0]*t);o=o+k[j]*(a[2]*(1-t)+b[2]*t)
    Q=[q if q@Q[1]>0 else -q for q in Q];q=sum(a*b for a,b in zip(k,Q));return x,RO.from_quat(q/np.linalg.norm(q)).as_matrix(),o
def mapa():
    M=np.zeros((23,9))
    for a,fi in enumerate(np.linspace(0,65,23)):
        T=Tor(fi)
        for b,al in enumerate(np.linspace(-1,1,9)):x,R,o=en(fi,al);M[a,b]=dd(T,x,R,o,PU)
    return M
if __name__=='__main__':
    print('antes, en las posturas',[[round(dd(TS[fi],*P[i][j],PU),1) for j in range(3)] for i,fi in enumerate(FIS)])
    T=TS[0];x,R,o=P[0][1];print('lo que acerca cada ángulo, mm por grado',{k:round((dd(T,x+np.eye(21)[k]*2,R,o,PU)-dd(T,x-np.eye(21)[k]*2,R,o,PU))/4,3) for k in range(4,9)})
    M=mapa();print('antes, entre posturas: de %.1f a %.1f'%(M.min(),M.max()));np.set_printoptions(precision=1,suppress=True,linewidth=160);print(M)
    # se acerca el pulgar entero, desde su base (ángulos 4 y 5), hasta que la piel aprieta un poco: así la punta no cae sobre la goma
    from scipy.optimize import brentq
    G=np.zeros((6,3))
    for i,fi in enumerate(FIS):
        for j in range(3):
            x,R,o=P[i][j];e=np.zeros(21);e[4]=.7;e[5]=-.7;f=lambda a:dd(TS[fi],x+a*e,R,o,PU)+.8;a=brentq(f,-2,6,xtol=.01);G[i,j]=a;P[i][j][0]=x+a*e
    print('grados que se cierra',G)
    M=mapa();print('después, entre posturas: de %.1f a %.1f'%(M.min(),M.max()));print(M)
    # lo demás: que el pulgar no toque otra cosa
    w=[]
    for fi in np.linspace(0,65,12):
        T=Tor(fi)
        for al in np.linspace(-1,1,5):
            x,R,o=en(fi,al);X=np.zeros(24);X[:21]=x;V,_=coloca(X,T.R@R,T.R@o+T.c);L=V@T.R;c=L-[XT,YT,0];di=V-[0,0,-20];D=dict(goma=sdf.cilx(c,4.2,3.4,28,(0,0)),tornillo=sdf.cilx(c,1.5,-7.3,-2,(0,0)),disco=sdf.cil(di[:,[0,2,1]],70.5,-2.5,2.5),motor=MOTN.d(V),freno=FRN.d(L,8.));w.append((round(float(fi)),al,{k:round(float(v[PU].min()),1) for k,v in D.items()},{k:round(float(v[IN].min()),1) for k,v in D.items()}))
    for k in('goma','tornillo','disco','motor','freno'):print(k,'pulgar',min(q[2][k] for q in w),'índice',min(q[3][k] for q in w))
    for i in range(6):
        for j in range(3):TAB[i][j]['X']=np.concatenate([P[i][j][0],np.array(TAB[i][j]['X'])[21:]])
    pickle.dump(TAB,open('tor9.pkl','wb'))
