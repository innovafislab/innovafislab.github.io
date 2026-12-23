import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from oido import *
import warnings;warnings.filterwarnings('ignore')
for k in sys.argv[1:]:
    sr,x=lee('/tmp/son/l_%s.wav'%k);m=x.mean(1);y=np.zeros(int(sr*3));rg=np.random.default_rng(1)
    for i,t in enumerate((.2,1.0,1.7,2.35)):
        j=int(t*sr);n=min(len(m),len(y)-j);y[j:j+n]+=m[:n]*(.8+.3*rg.random())
    print(k,' '.join('%d'%v for v in oct(y,sr)),'|',', '.join('%s %.2f'%q for q in clas(y,sr,7)))
