import sys,glob,numpy as np
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import oido,tex
R=[]
for f in sorted(glob.glob('/home/claude/w/oido/esc/audio/*-17.wav')+glob.glob('/home/claude/w/oido/esc/audio/*-18.wav')):
    sr,x=oido.lee(f);m=x.mean(1);k=np.nonzero(abs(m)>1e-4)[0];m=m[k[0]:k[-1]];c=dict(oido.clas(m,sr,521));s=tex.stats(f);R.append((c['Water tap, faucet']+c['Sink (filling or washing)'],c['Fill (with liquid)']+c['Pour'],c['Drip'],f.split('/')[-1],oido.oct(m,sr),s))
R.sort(key=lambda r:-r[0])
for r in R[:14]:print('%.2f fill %.2f drip %.2f %s'%r[:4],'oct',' '.join('%d'%v for v in r[4]),'| var',' '.join('%.2f'%v for v in r[5][:,0]),'| as',' '.join('%.1f'%v for v in r[5][:,1]))
np.save('/tmp/son/tap.npy',np.array([np.concatenate([r[4][2:],r[5].ravel()]) for r in R[:10]]))
