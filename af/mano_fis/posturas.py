# posturas.py: las posturas de cada práctica. Cada una: c, el centro de la pieza (m, desde la muñeca); u, del pulgar al índice; e, el eje de la pieza, si lo tiene; ce, dedos cerrados; ab, abiertos
from pose2 import *
import sys,time
wr=B['wrist.R']['h'];nm=lambda b:b.replace('.R','').replace('metacarpal','m').replace('finger','f').replace('wrist','w')
NT=dict(th=[4,4,10,14,22],ix=[36,-2,48,28],mi=[42,-2,50,28],ri=[52,-2,58,30],li=[56,-6,58,30])
def eje0():
    G=fk(pose(np.array(NT['th']+NT['ix']+NT['mi'],float)));p=[yema(G,f)[0] for f in(1,2,3)];return N(p[1]-p[2])
def sal(P,mu=(0,0,0)):
    o={nm(b):[round(float(x),1) for x in v] for b,v in P.items() if any(abs(x)>.05 for x in v)}
    if any(mu):o['w']=[round(float(x),1) for x in mu]
    return o
def postura(ce,ab,nat=NT,mu=(0,0,0),u0=None,**k):
    t=time.time();P,c,e,b=pinza2(ce,nat,u0=u0,**k);k2=dict(k);k2['wn']=k.get('wn',.6)*1.0;A,ca,ea,ba=pinza2(ab,nat,u0=u0,cf=c,ef=e,**k2)
    G=fk(P);p1=yema(G,1)[0];p2=yema(G,2)[0];W=fk({'wrist.R':mu})['wrist.R'];R=W[:3,:3];print('coste',round(b.fun,2),round(ba.fun,2),'s',round(time.time()-t,1),np.round(b.x[:13],0),file=sys.stderr)
    o=dict(c=[round(float(x),5) for x in (ap(W,c)-wr)*.1],u=[round(float(x),4) for x in R@N(p2-p1)],ce=sal(P,mu),ab=sal(A,mu))
    if e is not None:o['e']=[round(float(x),4) for x in R@e]
    return o
if __name__=='__main__':
    O=json.load(open('posturas.json')) if len(sys.argv)>1 else {}
    T={'pendulo':lambda:postura(esfera(.127),esfera(.200),mu=(-20,-15,0)),
    # las pesas de Hooke: un cilindro de 24 mm, con el índice y el corazón uno al lado del otro
    'pesas':lambda:postura(cilindro(.123,.30),cilindro(.200,.30),mu=(-18,-12,0),u0=eje0())}
    for k in(sys.argv[1:] or T):O[k]=T[k]()
    json.dump(O,open('posturas.json','w'));print(json.dumps(O,separators=(',',':')))
