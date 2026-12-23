# tramos.py seg a.wav …: por tramos de seg segundos, volumen y etiquetas
import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from oido import *
import warnings;warnings.filterwarnings('ignore')
d=float(sys.argv[1])
for f in sys.argv[2:]:
    sr,x=lee(f);print('==',f.split('/')[-1])
    for i in range(int(len(x)/sr/d)):
        y=x[int((i*d+.25)*sr):int((i+1)*d*sr)];m=y.mean(1)
        print('  %4.0f s  %6.1f LUFS pico %.2f | %s | %s'%(i*d,pl.Meter(sr).integrated_loudness(y),abs(y).max(),' '.join('%d'%v for v in oct(m,sr)),', '.join('%s %.2f'%q for q in clas(m,sr,5))))
