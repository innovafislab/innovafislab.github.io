import sys,os,numpy as np
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import oido
from scipy.io import wavfile
SR=44100
def burb(r,a,xi):
    d=.13/r+.0072*r**-1.5;n=int(6.2/d*SR);t=np.arange(n)/SR;f0=3.26/r;ph=2*np.pi*f0*(t+.5*xi*d*t*t);return a*(np.exp(-d*t)-np.exp(-t/min(.0012,.35/d)))*np.sin(ph)
def sec(p,rg,T=8,per=.42):
    r,dl,xi,kc,tc,p2,r2,jt,ja,ir=p;o=np.zeros(int(T*SR)+SR);t=.1
    def put(x,s):
        i=int(s*SR);o[i:i+len(x)]+=x
    while t<T-.3:
        A=np.exp(ja*rg.normal());n=int(tc*6*SR);w=rg.uniform(-1,1,n);h=np.convolve(w,[1,-.85],'same');put(kc*A*h*np.exp(-np.arange(n)/SR/tc),t)
        rr=r*np.exp(jt*rg.normal());put(burb(rr,A,xi*(.5+rg.random())),t+dl*(.7+.6*rg.random()))
        if rg.random()<p2:put(burb(rr*r2*(.7+.6*rg.random()),A*.6,xi),t+dl+.004+.03*rg.random())
        t+=per*(1+ir*rg.normal())
    return o/abs(o).max()*.7
AG=['Drip','Drip','Water','Liquid','Raindrop'];NO=['Music','Percussion','Drum machine','Hands','Wood block','Finger snapping','Sound effect','Drum kit','Tools','Animal','Ping','Musical instrument']
if __name__=='__main__':
    rg=np.random.default_rng(int(sys.argv[1]));N=int(sys.argv[2]);lo=np.array([.0008,.002,0,0,.0004,0,.4,0,.1,0]);hi=np.array([.0028,.03,.4,.6,.004,1,2.0,.35,.8,.03]);B=[]
    if len(sys.argv)>3:hi[9]=float(sys.argv[3])
    for i in range(N):
        if i<N*.4 or not B:p=lo+rg.random(10)*(hi-lo)
        else:q=B[rg.integers(min(6,len(B)))][1];p=np.clip(q+rg.normal(0,1,10)*(hi-lo)*.12,lo,hi)
        s=0
        for k in (1,2):
            c=dict(oido.clas(sec(p,np.random.default_rng(k)),SR,521));s+=sum(c[a] for a in AG)-.5*sum(c[a] for a in NO)
        B.append((s/2,p));B.sort(key=lambda t:-t[0]);B=B[:20]
    for s,p in B[:5]:c=oido.clas(sec(p,np.random.default_rng(77)),SR,6);print('%.2f'%s,' '.join('%.3g'%v for v in p),'|',', '.join('%s %.2f'%q for q in c))
