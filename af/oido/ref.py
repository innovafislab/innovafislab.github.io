# espectros por octavas y etiquetas de las grabaciones de referencia, por clase
import sys,glob,numpy as np
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from oido import *
C={'15':'gotas','17':'verter agua','18':'cisterna','36':'aspirador','35':'lavadora','31':'raton','44':'motor'}
R={}
for f in sorted(glob.glob('/home/claude/w/oido/esc/audio/*.wav')):
    c=f[:-4].split('-')[-1];sr,x=lee(f);m=x.mean(1)
    k=abs(m)>1e-4
    if k.sum()<sr*.5:continue
    m=m[:np.nonzero(k)[0][-1]];R.setdefault(c,[]).append((f.split('/')[-1],oct(m,sr),clas(m,sr,4)))
for c in R:
    a=np.array([r[1] for r in R[c]]);print('==',C[c],len(a),'mediana',' '.join('%d'%v for v in np.median(a,0)),'| p25',' '.join('%d'%v for v in np.percentile(a,25,0)),'| p75',' '.join('%d'%v for v in np.percentile(a,75,0)))
    if c in('17','15'):
        for r in R[c][:14]:print('  ',r[0],' '.join('%d'%v for v in r[1]),', '.join('%s %.2f'%q for q in r[2]))
