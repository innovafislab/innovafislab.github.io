# g_can6.py : las dos tablas del canto del volante: parte 1, de 128° a 48°; parte 2, de 152° a 122°. Y las mismas con los dedos abiertos
from g_can5 import *
EC_=[.51,.43,.74]
def pule(p,G,vueltas=3):
    # cada postura, parecida a las de al lado
    for v in range(vueltas):
        N=[]
        for i,g in enumerate(G):
            V=[G[j] for j in(i-1,i+1) if 0<=j<len(G)];x=(g['x']+sum(q['x'] for q in V))/(1+len(V))
            def lle(q):
                d=np.radians(g['th']-q['th'])*.45;Q=RO.from_euler('z',d).as_matrix();return Q@q['R'],pun(g['th'],58,0)+Q@(q['o']-pun(q['th'],58,0))
            L=[(g['R'],g['o'])]+[lle(q) for q in V];R0=RO.from_matrix(np.array([l[0] for l in L])).mean().as_matrix();o0=np.mean([l[1] for l in L],0);N.append((p,g['th'],EC_,1,x,R0,o0,dict(e=EC_,it=45,wR=2.,wo=.04,wx=.55)))
        with Pool(2) as P:G=P.map(ag3,N,chunksize=1)
    return G
def abre(a):
    p,g=a;s=esc_(p)['N'];sd=lambda V:np.minimum(disco(V),s.d(V)-.5)
    q=ajusta([(1,.55,0,de,dict(d=8.,wd=2.,wn=.6)),(2,.60,0,tr,dict(d=8.,wd=2.,wn=.6))],sd,EC_,g['R'],g['o'],g['x'],libre=(),mu0=(-14,2),wx=.7,wR=60.,wo=.35,it=50,holg=1.6,wsdf=1.6);q.update(p=p,th=g['th'],tipo=1);return q
if __name__=='__main__':
    R=pickle.load(open('can4.pkl','rb'));Q=pickle.load(open('can5.pkl','rb'));a=[g for g in R[6]+R[7] if g['th']==100][0];b=[g for g in Q[40]+Q[41] if g['th'] in(145,)][0];op=dict(e=EC_,it=50,wR=.3)
    G1=cad((a,1,(108,88,68,48),op));G1=cad((G1[0],1,(128,),op))+G1;G2=cad((b,2,(137,122),op));G2=cad((b,2,(152,),op))+G2
    G1=pule(1,G1);G2=pule(2,G2)
    with Pool(2) as P:A1=P.map(abre,[(1,g) for g in G1]);A2=P.map(abre,[(2,g) for g in G2])
    for G,A in((G1,A1),(G2,A2)):
        print('--')
        for g,q in zip(G,A):dice3(g);print('      abierta',(q['x']-g['x']).round().astype(int).tolist(),(q['o']-g['o']).round(1).tolist(),q['inf']['pen'],[c[1] for c in q['inf']['c']])
    pickle.dump(dict(g1=G1,g2=G2,a1=A1,a2=A2),open('can6.pkl','wb'));I=[]
    for G in(G1,A1,G2,A2):
        for g in (G+G[-1:]*2)[:5]:E=Esc(mallaV(g['p'])+cuerpos(g));I.append(E.foto(CAMS['S'][0],[0,25,0],15,400,340))
    pega(I,5,'/tmp/m/c6.png')
