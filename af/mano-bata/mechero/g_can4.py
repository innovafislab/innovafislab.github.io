# g_can4.py : el canto del volante, cogido desde arriba, con la palma hacia abajo: el pulgar por delante y el índice por detrás
from g_can3 import *
def cad(a):
    g,p,ths,op=a;L=[]
    for th in ths:
        d=np.radians(th-g['th'])*op.get('k',.45);Q=RO.from_euler('z',d).as_matrix();R0=Q@g['R'];o0=pun(th,58,0)+Q@(g['o']-pun(g['th'],58,0));n=g.get('n');g=ag3((p,th,op['e'],1,g['x'],R0,o0,op));g['n']=n;L.append(g)
    return L
if __name__=='__main__':
    r=pickle.load(open('can3.pkl','rb'));c=pickle.load(open('can.pkl','rb'));K=[dict(q,op={}) for q in r if q['tipo']==1 and q['giro']<0 and q['e'][0]>.4][:1]+[c[0],c[1],c[5]];J=[]
    for g in K:
        for e in([.50,.42,.72],[.62,.32,.70],[.40,.30,.86]):
            J.append((g,1,(120,100,80,60,45),dict(e=e,it=45,wR=.3)))
            J.append((g,1,(120,135,150),dict(e=e,it=45,wR=.3)))
    with Pool(2) as p:R=p.map(cad,J,chunksize=1)
    pickle.dump(R,open('can4.pkl','wb'));T=[]
    for i in range(0,len(R),2):
        S=sorted(R[i][1:]+R[i+1],key=lambda g:-g['th']);T.append((np.mean([g['inf']['cost'] for g in S]),i,S))
    T.sort(key=lambda q:q[0])
    for m,i,S in T[:6]:
        print('--',i,round(float(m),1))
        for g in S:dice3(g)
    I=[]
    for m,i,S in T[:3]:
        for g in S:
            if g['th'] in(150,120,100,80,45):E=Esc(mallaV(1)+cuerpos(g));I.append(E.foto(CAMS['S'][0],[0,25,0],15,400,340))
    pega(I,5,'/tmp/m/c4.png')
