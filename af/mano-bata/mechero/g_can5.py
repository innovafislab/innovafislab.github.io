# g_can5.py : lo mismo con el medidor de par puesto: la mano solo cabe entre la placa de la escala y la izquierda del volante
from g_can4 import *
if __name__=='__main__':
    R=pickle.load(open('can4.pkl','rb'));P=[g for l in R for g in l if g['th'] in(135,150)];J=[]
    P=[g for g in P if g['inf']['cost']<25];P.sort(key=lambda g:g['inf']['cost']);K=[];s=set()
    for g in P:
        k=(g['th'],g['n'],tuple(np.round(g['x'][:4]/8)))
        if k not in s:s.add(k);K.append(g)
    for g in K[:5]:
        for e in([.51,.43,.74],[.30,.60,.74],[.05,.55,.83],[-.15,.62,.77],[.25,.35,.90]):
            J.append((g,2,(145,132,122),dict(e=e,it=40,wR=.2)));J.append((g,2,(150,163,176),dict(e=e,it=40,wR=.2)))
    with Pool(2) as p:Q=p.map(cad,J,chunksize=1)
    pickle.dump(Q,open('can5.pkl','wb'));T=[]
    for i in range(0,len(Q),2):
        S=sorted(Q[i]+Q[i+1],key=lambda g:-g['th']);T.append((np.mean(sorted(g['inf']['cost'] for g in S)[:4]),i,S))
    T.sort(key=lambda q:q[0])
    for m,i,S in T[:5]:
        print('--',i,round(float(m),1))
        for g in S:dice3(g)
    I=[]
    for m,i,S in T[:3]:
        for g in S[1:]:E=Esc(mallaV(2)+cuerpos(g));I.append(E.foto(CAMS['S'][0],[0,25,0],15,400,340))
    pega(I,5,'/tmp/m/c5.png')
