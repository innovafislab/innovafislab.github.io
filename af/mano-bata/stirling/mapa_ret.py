from camino import *
from corta import *
import time
QA=z['Q'];JQ=j['Q'];FH=np.r_[JQ[:,[0,1,2]],JQ[:,[0,2,3]]];EH=np.unique(np.sort(np.r_[JQ[:,[0,1]],JQ[:,[1,2]],JQ[:,[2,3]],JQ[:,[3,0]]],1),axis=0);PJ,WJ=PA[:nv],WA[:nv];ES=Escena()
def manoV(x,R,o,mu=(0,0,0)):return piel(fk(arma(x),mu),PJ,WJ)@R.T+o
if __name__=='__main__':
    q=O['pieA'];V0=manoV(q['x'],q['R'],q['o'],q['mu']);t=time.time();print(ES.choca(V0,FH,EH,dict(fijo=ID3,GSO=ID3,T0=ID3,T1=ID3)),'%.0f ms'%((time.time()-t)*1e3));print('cerrada',ES.choca(manoV(O['pie']['x'],q['R'],q['o'],q['mu']),FH,EH,dict(fijo=ID3,GSO=ID3,T0=ID3,T1=ID3)))
    for k,m in(('torD',dict(fijo=ID3,GSO=ID3,T0=ID3)),('torI',dict(fijo=ID3,GSO=ID3,T1=ID3)),('pes',dict(fijo=ID3,GSO=ID3,T0=ID3,T1=ID3,GFR=ID3))):
        for s in([k+'-1',k+'+0',k+'+1',k+'A'] if k!='pes' else ['pes','pesA']):q1=O[s];print(s,ES.choca(manoV(q1['x'],q1['R'],q1['o'],q1['mu']),FH,EH,m))
    for dy in(0,8,18):
        print('dy',dy,'  dz →',list(range(-8,41,6)))
        for dx in range(0,73,6):print('%4d'%dx,' '.join('%5s'%(lambda r:'.' if not r else ''.join(a[0][0]+a[0][-1] for a in r))(ES.choca(V0+np.array([dx,dy,dz]),FH,EH,dict(fijo=ID3,GSO=ID3,T0=ID3,T1=ID3))) for dz in range(-8,41,6)))
