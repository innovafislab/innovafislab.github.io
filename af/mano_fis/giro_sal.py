# de giro_run.py a la forma de fis_mano.js: ce (cerrada, en medio), ga y gb (los dedos girados a un lado y al otro), ab (abierta)
from giro import *
import pickle
q=pickle.load(open(sys.argv[1],'rb'));mu=tuple(float(v) for v in sys.argv[2].split(','));nat,c,e=q['nat'],q['c'],q['e'];W=fk({'wrist.R':mu})['wrist.R'];RW=W[:3,:3]
P={k:resto(pose(v),nat) for k,v in q['r'].items()};G=fk(P['k0']);p1=yema(G,1)[0];p2=yema(G,2)[0]
o=dict(c=[round(float(x),5) for x in (ap(W,c)-wr)*.1],u=[round(float(x),4) for x in RW@N(p2-p1)],e=[round(float(x),4) for x in RW@e],ce=sal(P['k0'],mu),ga=sal(P['a'],mu),gb=sal(P['b'],mu),ab=sal(P['ab'],mu))
print('e·antebrazo',round(float((RW@e)@Ee),3),'u·antebrazo',round(float((RW@N(p2-p1))@Ee),3),file=sys.stderr);print(json.dumps(o,separators=(',',':')))
