import sys,numpy as np
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import oido
from scipy.io import wavfile
from scipy.signal import lfilter,butter,resample
SR=44100
P=['ns','jt','ja','r1','r2','r3','q','kn','am','g2','g3','vf','nlo','nhi']
lo=np.array([6,.02,.05,180,700,1800,3,.1,0,.1,.05,0,200,1500]);hi=np.array([6.01,.12,.6,700,1800,3400,30,2.5,.6,1.2,.7,.02,1200,6000])
def res(x,f,q,g):
    w=2*np.pi*f/SR;r=np.exp(-w/(2*q));return lfilter([g*(1-r)],[1,-2*r*np.cos(w),r*r],x)
def motor(p,rg,fs=28.,T=5):
    ns,jt,ja,r1,r2,r3,q,kn,am,g2,g3,vf,nlo,nhi=p;kr=kt=0;ns=int(round(ns));n=int(T*SR);t=np.arange(n)/SR
    # velocidad con pequeñas irregularidades
    v=lfilter([1-.9997],[1,-.9997],rg.normal(size=n));v/=v.std();ph=np.cumsum(fs*(1+vf*v))/SR
    k=np.floor(ph*ns).astype(int);i=np.nonzero(np.diff(k))[0]+1;seg=k[i]%ns;As=1+ja*rg.uniform(-1,1,ns);x=np.zeros(n);a=As[seg]*(1+.35*ja*rg.normal(size=len(i)))
    j=np.clip(i+(jt*SR/(fs*ns)*rg.normal(size=len(i))).astype(int),0,n-1);np.add.at(x,j,a)
    y=res(x,r1,q,1)+g2*res(x,r2,q,1)+g3*res(x,r3,q,1);y/=y.std()
    tono=sum(np.sin(2*np.pi*ph*ns*h+h*h)/h for h in(1,2,3,4));tono/=tono.std()
    b,a_=butter(1,[nlo/SR*2,min(.98,nhi/SR*2)],'band');z=lfilter(b,a_,rg.normal(size=n));z/=z.std();z*=1+am*(np.cos(2*np.pi*ph)*.7+.3*np.cos(4*np.pi*ph+1))
    b,a_=butter(2,[60/SR*2,260/SR*2],'band');u=lfilter(b,a_,rg.normal(size=n));u/=u.std();u*=1+.6*np.cos(2*np.pi*ph+.4)
    o=y+kn*z+kr*u+kt*tono;return o/abs(o).max()*.8
AG=['Whir','Mechanical fan','Mechanisms','Sewing machine','Electric shaver, electric razor','Light engine (high frequency)','Electric toothbrush','Gears','Pulleys','Hair dryer','Vacuum cleaner','Air conditioning','Drill','Pump (liquid)'];NO=['Music','Synthesizer','Sine wave','Musical instrument','Sound effect','Animal','Insect','Speech','Rain','Helicopter','Aircraft','Boat, Water vehicle','Vehicle','Jackhammer','Heavy engine (low frequency)','Machine gun','White noise','Static','Noise']
AG=[a for a in AG if a in oido.N];NO=[a for a in NO if a in oido.N]
def pts(p,sem=(1,2),F=(20.,36.,60.)):
    s=0
    for k in sem:
        for f in F:
            c=dict(oido.clas(motor(p,np.random.default_rng(k),f,3),SR,521));s+=sum(c[a] for a in AG)-.5*sum(c[a] for a in NO)
    return s/len(sem)/len(F)
if __name__=='__main__':
    rg=np.random.default_rng(int(sys.argv[1]));N=int(sys.argv[2]);B=[];print(AG)
    for i in range(N):
        if i<N*.4 or not B:p=lo+rg.random(len(lo))*(hi-lo)
        else:q=B[rg.integers(min(6,len(B)))][1];p=np.clip(q+rg.normal(0,1,len(lo))*(hi-lo)*.12,lo,hi)
        B.append((pts(p,(1,)),p));B.sort(key=lambda t:-t[0]);B=B[:20]
    for s,p in B[:4]:
        print('%.2f'%pts(p,(5,6)),' '.join('%s=%.3g'%q for q in zip(P,p)))
        for f in(12.,20.,36.,60.):print('   ',f,', '.join('%s %.2f'%q for q in oido.clas(motor(p,np.random.default_rng(9),f),SR,6)))
