# g_can3.py : el canto del volante, con el antebrazo girado como puede girarlo una persona. tipo 1: el pulgar por delante; −1: el pulgar por detrás y el índice por delante
from g_can import *;from anat import giro
SH=np.array([120.,520,620])-CV
def ag3(a):
    p,th,e,tipo,x0,R0,o0,op=a;s=esc_(p)['N'];sd=lambda V:np.minimum(disco(V),s.d(V)-.5);r1,r2=op.get('r',(58,56));z=2.5*tipo;c1,c2=(de,tr) if tipo>0 else (tr,de)
    cont=[(1,op.get('t1',.55),0,c1,dict(p=pun(th,r1,z),wp=(.3,.3,.1))),(2,op.get('t2',.60),op.get('a2',0),c2,dict(p=pun(th+op.get('d2',0),r2,-z),wp=(.22,.22,.1)))]
    mas=lambda R,o:[op.get('wg',1.3)*max(0,abs(giro(R,o,e,SH)[0])-60)/10]
    g=ajusta(cont,sd,e,R0,o0,x0,libre=((1,0),(2,0),(3,0)),mu0=(-14,2),it=op.get('it',35),we=1.5,wsdf=2.,wR=op.get('wR',0),wo=op.get('wo',0),wx=op.get('wx',.42),holg=1.,mas=mas);g.update(p=p,th=th,tipo=tipo,op=op,giro=giro(g['R'],g['o'],e,SH)[0]);return g
def ini3(a):
    p,th,e,tipo,n,be=a;x0=PO[n].copy();R0,o0,_=monta(x0,[0,0,-tipo],[np.cos(np.radians(be)),np.sin(np.radians(be)),-.25],pun(th,58,0));g=ag3((p,th,e,tipo,x0,R0,o0,{}));g['be']=be;g['n']=n;return g
def dice3(g):print(round(float(g['inf']['cost']),1),g['p'],g['th'],'tipo',g['tipo'],g['e'].round(2).tolist(),g.get('n'),g.get('be'),'giro',g['giro'],'mu',g['inf']['mu'],g['inf']['x'],g['inf']['pen_libre'],g['inf']['pen'],[(c[0],c[1],c[2]) for c in g['inf']['c']])
if __name__=='__main__':
    L=[(2,150,e,t,n,be) for t in(1,-1) for be in range(0,360,45) for e in([.50,.42,.72],[.20,.50,.84],[-.10,.50,.86],[-.35,.45,.82],[-.62,.40,.68],[.30,.20,.93],[-.15,.22,.96]) for n in('dic',)]
    with Pool(2) as p:r=p.map(ini3,L,chunksize=2)
    r.sort(key=lambda g:g['inf']['cost'])
    for g in r[:22]:dice3(g)
    pickle.dump(r,open('can3.pkl','wb'));v=[];s=[]
    for g in r:
        k=(g['tipo'],tuple(np.round(g['e'],1)))
        if k not in s:s.append(k);v.append(g)
    fotosC(v[:5],'/tmp/m/c3.png')
