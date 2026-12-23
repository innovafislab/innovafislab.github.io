# oido.py a.wav [b.wav …] [--t0 s --t1 s]: qué cree YAMNet (AudioSet) que suena, volumen K (LUFS) y espectro por octavas
import sys,csv,numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly,stft
from ai_edge_litert.interpreter import Interpreter
H='/home/claude/w/oido/modelo/'
I=Interpreter(H+'yamnet.tflite');I.allocate_tensors();ie=I.get_input_details()[0];oe=I.get_output_details()
N=[r[2] for r in csv.reader(open(H+'yamnet_class_map.csv'))][1:]
import pyloudnorm as pl
def lee(f):
    sr,x=wavfile.read(f);x=x.astype(np.float32)/(32768 if x.dtype==np.int16 else 1);return sr,(x if x.ndim==2 else np.stack([x,x],1))
def clas(m,sr,k=7):
    from math import gcd
    g=gcd(16000,sr);y=resample_poly(m,16000//g,sr//g).astype(np.float32);n=15600;S=[]
    if len(y)<n:y=np.pad(y,(0,n-len(y)))
    for i in range(0,len(y)-n+1,n//2):
        I.resize_tensor_input(ie['index'],ie['shape']) if False else None
        w=y[i:i+n];pk=abs(w).max()
        if pk<1e-4:continue
        w=w*min(20,.5/pk)
        I.set_tensor(ie['index'],w.reshape(ie['shape']));I.invoke();S.append(I.get_tensor(oe[0]['index'])[0].copy())
    if not S:return []
    s=np.mean(S,0);o=np.argsort(-s)[:k];return [(N[j],float(s[j])) for j in o]
def oct(m,sr):
    f,t,Z=stft(m,sr,nperseg=4096);P=(abs(Z)**2).mean(1);r=[]
    for c in (63,125,250,500,1000,2000,4000,8000):
        s=P[(f>=c/2**.5)&(f<c*2**.5)].sum();r.append(10*np.log10(s+1e-14))
    r=np.array(r);return r-r.max()
if __name__=='__main__':
    A=sys.argv[1:];t0=0;t1=None
    if '--t0' in A:i=A.index('--t0');t0=float(A[i+1]);del A[i:i+2]
    if '--t1' in A:i=A.index('--t1');t1=float(A[i+1]);del A[i:i+2]
    for f in A:
        sr,x=lee(f);x=x[int(t0*sr):None if t1 is None else int(t1*sr)];m=x.mean(1)
        try:L=pl.Meter(sr).integrated_loudness(x)
        except Exception:L=float('nan')
        print(f.split('/')[-1],'%.1f LUFS'%L,'pico %.2f'%abs(x).max(),'| oct',' '.join('%d'%v for v in oct(m,sr)),'|',', '.join('%s %.2f'%q for q in clas(m,sr)))
