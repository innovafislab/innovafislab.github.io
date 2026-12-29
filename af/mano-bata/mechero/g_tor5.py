# g_tor5.py : la pasada: la mano gira GM grados con la tuerca y, además, las yemas la hacen rodar entre ellas
from g_tor4 import *
GMA=15.
def rota(T,g,al,A=GMA):
    ax=T.R@np.array([1.,0,0]);Q=RO.from_rotvec(np.radians(A*al)*ax).as_matrix();q=dict(g);q['R']=Q@g['R'];q['o']=Q@(g['o']-T.c)+T.c;return q
def pasa(T,g,al,e=None,it=40,wR=5.,wo=.08,r=5.,**k):
    q=rota(T,g,al);return pon(T,q,al,g['pt']+GMA*al,g['e'] if e is None else e,g['tt'],g['ti'],wR=wR,wo=wo,it=it,r=r,xi=-1.,**k)
def h(a):return pasa(T0,*a)
def b0(a):
    q,pt=a;return pon(T0,q,0,pt,q['e'],q['tt'],q['ti'],r=6.5,it=45)
if __name__=='__main__':
    F=pickle.load(open('tor0f.pkl','rb'))
    with Pool(2) as p:
        K=p.map(b0,[(F[i],pt) for i in(2,5,8) for pt in(4,14)],chunksize=1);K.sort(key=lambda q:q['inf']['cost']);[dice(q) for q in K];K=K[:3];S=p.map(h,[(q,al) for q in K for al in(-1,1)],chunksize=1)
    L=[];print()
    for i,q in enumerate(K):
        for g in(S[2*i],q,S[2*i+1]):dice(g,q);L.append(g)
    pickle.dump(L,open('tor0g.pkl','wb'));I=[]
    for g in L:
        E=Esc(malla(0)+cuerpos(g));I.append(E.foto(CAMS['S'][0],T0.c+[-16,-2,0],7.5,620,460))
    pega(I,3,'/tmp/m/t6.png')
