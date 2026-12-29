# g_tor6.py : el mismo agarre con el freno inclinado (fi, de 0 a 65°), y las dos puntas de la pasada en cada caso
from g_tor5 import *
FIS=(0,13,26,39,52,65)
def sigue(T1,T0_,g,k=.55):
    # de una inclinación a la siguiente: la mano acompaña a la tuerca y gira parte de lo que gira el freno
    Q=giz((T1.fi-T0_.fi)*k);q=dict(g);q['R']=Q@g['R'];q['o']=Q@(g['o']-T0_.c)+T1.c;return q
def pas(a):
    fi,g,al=a;T=Tor(fi);q=pasa(T,g,al,it=50);q=pon(T,q,al,q['pt'],q['e'],q['tt'],q['ti'],wR=3.,wo=.05,it=60,r=5.,xi=-1.);return q
if __name__=='__main__':
    L=pickle.load(open('tor0g.pkl','rb'));g=L[1];C=[]
    for i,fi in enumerate(FIS):
        T=Tor(fi)
        if i:g=sigue(T,Tor(FIS[i-1]),g)
        g=pon(T,g,0,4,[-.72,.46,.52],.8,.86,r=6.,it=80,wR=2. if i else 0,wo=.03 if i else 0,xi=-1.);dice(g);C.append(g)
    with Pool(2) as p:S=p.map(pas,[(fi,g,al) for fi,g in zip(FIS,C) for al in(-1,1)],chunksize=1)
    TAB=[[S[2*i],C[i],S[2*i+1]] for i in range(len(FIS))];print()
    for r in TAB:
        for q in(r[0],r[2]):dice(q,r[1])
    pickle.dump(TAB,open('tor6.pkl','wb'));I=[]
    for fi,r in zip(FIS,TAB):
        for g in r:
            E=Esc(malla(fi)+cuerpos(g));I.append(E.foto(CAMS['S'][0],giz(fi)@np.array([XT,YT,0])*.6+[-20,6,0],10,460,360))
    pega(I,6,'/tmp/m/t7.png')
