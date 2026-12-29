# g_tor7.py : la tabla de agarres de la tuerca: por inclinación del freno (FIS) y por dónde va la pasada (al: −1, 0, 1). Se repasa varias veces, cada uno pareciéndose a los de al lado, para que al pasar de uno a otro la mano se mueva seguida
from g_tor4 import *
FIS=(0,13,26,39,52,65);ALS=(-1,0,1);GMA=13.;PTF=lambda fi:5-11*fi/65.;E0=[-.72,.46,.52]
TS={fi:Tor(fi) for fi in FIS}
rx=lambda a:RO.from_euler('x',a,degrees=True).as_matrix()
# a los ejes de la tuerca, inclinados con el freno
rel=lambda T,g:(T.R.T@g['R'],T.R.T@(g['o']-T.c))
def uno(a):
    fi,al,x,Rr,oo,k=a;T=TS[fi];q=dict(R=T.R@Rr,o=T.R@oo+T.c,x=x);return fi,al,pon(T,q,al,PTF(fi)+GMA*al,E0,.8,.86,we=k.get('we',1.6),it=k.get('it',40),wR=k['wR'],wo=k['wo'],wx=k['wx'],r=k.get('r',6.2),ws=2.4,xi=-1.)
def media(L):
    w=np.array([l[0] for l in L]);w=w/w.sum();x=sum(v*l[1] for v,l in zip(w,L));R=RO.from_matrix(np.array([l[2] for l in L])).mean(w).as_matrix();o=sum(v*l[3] for v,l in zip(w,L));return x,R,o
if __name__=='__main__':
    TAB=pickle.load(open('tor6.pkl','rb'));P={}
    # de partida: la fila de en medio, y las puntas, la misma mano girada
    c=[r[1] for r in TAB]
    for i,fi in enumerate(FIS):
        R_,o=rel(TS[fi],c[i])
        for al in ALS:P[i,al]=dict(x=c[i]['x'],Rr=rx(GMA*al)@R_,oo=rx(GMA*al)@o,g=None)
    with Pool(2) as p:
        for v in range(5):
            J=[]
            for i,fi in enumerate(FIS):
                for al in ALS:
                    L=[(1.,P[i,al]['x'],P[i,al]['Rr'],P[i,al]['oo'])]
                    for di,w in((-1,.8),(1,.8)):
                        if (i+di,al) in P:q=P[i+di,al];s=1;L.append((w,q['x'],q['Rr'],q['oo']))
                    for da,w in((-1,.6),(1,.6)):
                        if (i,al+da) in P:q=P[i,al+da];L.append((w,q['x'],rx(-GMA*da)@q['Rr'],rx(-GMA*da)@q['oo']))
                    x,R_,o=media(L);J.append((fi,al,x,R_,o,dict(wR=2.5,wo=.05,wx=.42+.15*v,it=30 if v else 45)))
            for fi,al,g in p.imap(uno,J,chunksize=1):
                i=FIS.index(fi);R_,o=rel(TS[fi],g);P[i,al]=dict(x=g['x'],Rr=R_,oo=o,g=g)
            print('vuelta',v,'coste',[round(float(P[i,al]['g']['inf']['cost']),1) for i in range(len(FIS)) for al in ALS],flush=True)
    TAB=[[P[i,al]['g'] for al in ALS] for i in range(len(FIS))];pickle.dump(TAB,open('tor7.pkl','wb'))
    for r in TAB:
        for q in r:dice(q,r[1])
    I=[]
    for fi,r in zip(FIS,TAB):
        for g in r:
            E=Esc(malla(fi)+cuerpos(g));I.append(E.foto(CAMS['S'][0],giz(fi)@np.array([XT,YT,0])*.6+[-20,6,0],10,460,360))
    pega(I,6,'/tmp/m/t8.png')
