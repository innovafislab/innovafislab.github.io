# abre.py : cada agarre, también con los dedos abiertos (la mano, donde está; las yemas, a unos milímetros de lo que cogen)
import pickle
from g_base import *;import g_chi,g_lig,g_rue
B=pickle.load(open('base.pkl','rb'));C=pickle.load(open('chi.pkl','rb'));L=pickle.load(open('lig.pkl','rb'));U=pickle.load(open('rue.pkl','rb'))
def fin(g):return dict(x=g['X'][:21].round(1),R=g['R'],o=g['o'].round(2),e=g['e'].round(3),inf=g['inf'])
def abre(g,cont,sdf_,lib,d=9.,wx=.8):
    e=g['e'];x0=g['x'].copy();c=[(f,t,a,fs,dict(o,d=d,p=None) if 0 else {k:v for k,v in dict(o,d=d).items() if k not in('p','wp')}) for f,t,a,fs,o in cont]
    return ajusta(c,sdf_,e,g['R'],g['o'],x0,libre=(),mu0=(-14,2),wx=wx,wR=60.,wo=.35,it=60,holg=2.5)
GG={}
for n,g,cont,s,d in(('bas',B[1],[(1,.50,0,lado,dict(wd=1.6,wn=2)),(2,.50,0,lado,dict(wd=1.6,wn=2)),(3,.50,0,lado,dict(wd=.8,wn=1))],todo,10),
  ('chi',C[4],[(1,.50,0,g_chi.lado2,dict(wn=2)),(2,.50,0,g_chi.lado2,dict(wn=2)),(3,.50,0,g_chi.lado2,dict(wd=.8,wn=1))],g_chi.todo2,9),
  ('lig',L[5],[(1,.55,0,g_lig.bot,dict(wn=2)),(2,.52,0,g_lig.can,dict(wn=2)),(3,.52,0,g_lig.can,dict(wn=1)),(4,.52,0,g_lig.can,dict(wd=.8,wn=1))],g_lig.todo3,8),
  ('rue',U[0],[(1,.62,0,g_rue.bor,dict(wn=2)),(2,.62,0,g_rue.bor,dict(wn=2))],g_rue.todo4,8)):
    a=abre(g,cont,s,(),d);R=g['R'].T@a['R'];an=np.degrees(np.arccos(np.clip((np.trace(R)-1)/2,-1,1)));print(n,'cerrada',g['x'].round().astype(int).tolist(),'abierta',a['x'].round().astype(int).tolist(),'gira',round(an,1),'mueve',(a['o']-g['o']).round(1),'libre',a['inf']['pen'],'mu',g['inf']['mu'],a['inf']['mu'],'c',[c[1] for c in a['inf']['c']])
    GG[n]=dict(c=g,a=a)
pickle.dump(GG,open('agarres.pkl','wb'))
fotos([GG['bas']['a'],GG['chi']['a'],GG['rue']['a']],'/tmp/m/a1.png')
