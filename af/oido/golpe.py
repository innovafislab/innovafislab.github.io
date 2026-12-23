import sys,numpy as np
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import oido
SR=44100
def modal(p,rg,T=.3):
    f1,sp,nm,d1,pd,am,ch,td,fc,do,g2=p;n=int(T*SR);t=np.arange(n)/SR;o=np.zeros(n)
    for i in range(int(round(nm))):
        f=f1*sp**i*(1+.06*np.sin(7.3*i+1));
        if f>15000:break
        o+=am**i*np.sin(2*np.pi*f*t+rg.random())*np.exp(-t/(d1*(f/f1)**-pd))*(1-np.exp(-t/.00025))
    w=rg.uniform(-1,1,n);q=1-np.exp(-2*np.pi*fc/SR)
    from scipy.signal import lfilter
    l=lfilter([q],[1,-(1-q)],w);h=l-lfilter([.02],[1,-.98],l);o+=ch*h*2.2*np.exp(-t/td)*(1-np.exp(-t/.0002))
    if do>.004:
        k=int(do*SR);e=np.zeros(n);e[k:]=o[:n-k]*g2;o=o+e
    return o/abs(o).max()*.8
def sec(p,seed):
    rg=np.random.default_rng(seed);y=np.zeros(int(3*SR));m=modal(p,rg)
    for t in(.2,1.0,1.7,2.35):
        j=int(t*SR);n=min(len(m),len(y)-j);y[j:j+n]+=m[:n]*(.8+.3*rg.random())
    # un poco de sala
    k=int(.25*SR);e=np.exp(-np.arange(k)/SR/.05)*rg.normal(size=k);e/=np.sqrt((e**2).sum());return y+.12*np.convolve(y,e)[:len(y)]
Q={'madera':(['Knock','Tap','Wood','Thump, thud','Wood block'],[250,1.3,2,.004,.3,.5,.1,.0008,1500,0,0],[900,2.3,6,.03,1.2,1,1.5,.006,8000,.001,0]),
 'mesa':(['Thump, thud','Knock','Thunk','Tap','Door'],[90,1.3,2,.005,.3,.4,.1,.001,800,0,0],[300,2.3,6,.04,1.2,1,1.5,.008,5000,.001,0]),
 'clic':(['Clicking','Tick','Mechanisms','Camera','Computer keyboard','Typing','Single-lens reflex camera','Mouse'],[600,1.3,2,.001,.2,.4,.3,.0003,4000,.03,.3],[3500,2.2,6,.008,1.2,1.1,3,.004,16000,.11,1]),
 'metal':(['Clang','Chink, clink','Ding','Keys jangling','Coin (dropping)','Tick','Cutlery, silverware'],[1200,1.2,3,.004,.2,.6,.1,.0004,4000,0,0],[4500,1.8,7,.03,.9,1.2,2,.003,16000,.001,0]),
 'goma':(['Thump, thud','Bouncing','Thunk','Tap'],[100,1.4,1,.006,.3,.2,.05,.001,500,0,0],[420,2.4,4,.03,1.2,.8,1.2,.01,3000,.001,0])}
NO=['Music','Sound effect','Plop','Synthesizer','Animal','Beep, bleep','Boing','Drum machine','Heart sounds, heartbeat','Gunshot, gunfire','Explosion','Cap gun','Slap, smack','Percussion','Speech']
if __name__=='__main__':
    k=sys.argv[1];AG=[a for a in Q[k][0] if a in oido.N];lo=np.array(Q[k][1]);hi=np.array(Q[k][2]);rg=np.random.default_rng(3);B=[];N=int(sys.argv[2])
    for i in range(N):
        if i<N*.4 or not B:p=lo+rg.random(len(lo))*(hi-lo)
        else:q=B[rg.integers(min(6,len(B)))][1];p=np.clip(q+rg.normal(0,1,len(lo))*(hi-lo)*.12,lo,hi)
        s=0
        for sd in(1,2):c=dict(oido.clas(sec(p,sd),SR,521));s+=sum(c[a] for a in AG)-.5*sum(c.get(a,0) for a in NO)
        B.append((s/2,p));B.sort(key=lambda t:-t[0]);B=B[:20]
    print('##',k,AG)
    for s,p in B[:2]:print('%.2f'%s,' '.join('%.3g'%v for v in p),'|',', '.join('%s %.2f'%q for q in oido.clas(sec(p,9),SR,6)),'|',' '.join('%d'%v for v in oido.oct(sec(p,9),SR)))
