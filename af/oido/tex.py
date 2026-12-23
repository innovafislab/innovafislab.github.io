# textura: por bandas de octava, variación, asimetría y modulación de la envolvente (McDermott y Simoncelli). tex.py a.wav …  |  tex.py --ref clase
import sys,glob,numpy as np
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from scipy.signal import butter,sosfiltfilt,resample_poly,hilbert
from scipy.io import wavfile
BC=(250,500,1000,2000,4000,8000);MB=((.5,2),(2,8),(8,32),(32,128))
def lee(f):
    sr,x=wavfile.read(f);x=x.astype(np.float64)/(32768 if x.dtype==np.int16 else 1);x=x.mean(1) if x.ndim==2 else x
    k=np.nonzero(abs(x)>1e-4)[0];return sr,x[k[0]:k[-1]] if len(k) else x
def stats(f):
    sr,x=lee(f);o=[]
    for c in BC:
        s=butter(3,[c/2**.5,min(c*2**.5,sr*.49)],'band',fs=sr,output='sos');e=abs(hilbert(sosfiltfilt(s,x)));e=resample_poly(e,1,sr//400) if sr//400>1 else e;fe=sr/(sr//400)
        e=np.maximum(e,0);m=e.mean()+1e-12;v=e.std()/m;sk=((e-m)**3).mean()/(e.std()**3+1e-18)
        E=np.abs(np.fft.rfft((e/m-1)*np.hanning(len(e))))**2;fr=np.fft.rfftfreq(len(e),1/fe);T=E[(fr>.5)&(fr<128)].sum()+1e-12
        o.append([v,sk]+[E[(fr>=a)&(fr<b)].sum()/T for a,b in MB])
    return np.array(o)
def pinta(n,a):
    print(n);print('   var ',' '.join('%5.2f'%v for v in a[:,0]));print('   asim',' '.join('%5.1f'%v for v in a[:,1]))
    for i,(p,q) in enumerate(MB):print('   m%3g-%-3g'%(p,q),' '.join('%5.2f'%v for v in a[:,2+i]))
if __name__=="__main__":
    A=sys.argv[1:]
    if A[0]=='--ref':
        L=[stats(f) for f in sorted(glob.glob(f'/home/claude/w/oido/esc/audio/*-{A[1]}.wav'))];L=[l for l in L if np.isfinite(l).all()];a=np.array(L);print(len(a));pinta('mediana',np.median(a,0));pinta('p25',np.percentile(a,25,0));pinta('p75',np.percentile(a,75,0))
    else:
        for f in A:pinta(f.split('/')[-1],stats(f))
