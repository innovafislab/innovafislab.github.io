# abre2.py : los agarres nuevos de la base (bas2.pkl) y del encendedor (lig.pkl, 28), también con los dedos abiertos; y los deja en agarres.pkl
import pickle
from g_base import *;import g_lig;from bas2 import todoB;from coge import ajusta2
A=pickle.load(open('agarres.pkl','rb'));b=pickle.load(open('bas2.pkl','rb'))[0];l=pickle.load(open('lig.pkl','rb'))[28]
n=lambda o,d:{k:v for k,v in dict(o,d=d).items() if k not in('p','wp')}
def dif(g,a):R=g['R'].T@a['R'];return round(np.degrees(np.arccos(np.clip((np.trace(R)-1)/2,-1,1))),1),(a['o']-g['o']).round(1).tolist()
a=ajusta2([(f,t,s,fs,n(o,10)) for f,t,s,fs,o in [(1,.50,0,lado,dict(wd=1.6,wn=2)),(2,.50,0,lado,dict(wd=1.6,wn=2)),(3,.50,0,lado,dict(wd=.8,wn=1))]],todoB,b['e'],b['R'],b['o'],b['x'],libre=(),mu0=(-14,2),wx=.8,wR=60.,wo=.35,it=60,holg=2.2,rm0=b['rm'],sr=(10,14,8))
print('bas',b['inf']['x'],a['inf'],dif(b,a))
c=ajusta([(f,t,s,fs,n(o,8)) for f,t,s,fs,o in [(1,.55,0,g_lig.bot,dict(wn=2)),(2,.52,0,g_lig.can,dict(wn=2)),(3,.52,0,g_lig.can,dict(wn=1)),(4,.52,0,g_lig.can,dict(wd=.8,wn=1))]],g_lig.todo3,l['e'],l['R'],l['o'],l['x'].copy(),libre=(),mu0=(-14,2),wx=.8,wR=60.,wo=.35,it=60,holg=2.0)
print('lig',l['inf']['x'],c['inf'],dif(l,c))
A['bas']=dict(c=b,a=a);A['lig']=dict(c=l,a=c);pickle.dump(A,open('agarres.pkl','wb'))
