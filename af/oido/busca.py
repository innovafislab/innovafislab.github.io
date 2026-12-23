# búsqueda al azar de los parámetros del ladrillo de agua: compara octavas y textura con las grabaciones de grifo
import sys,subprocess,numpy as np
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
import tex,oido
from scipy.io import wavfile
R=np.load('/tmp/son/tap.npy');M=np.median(R,0);S=np.maximum(np.percentile(R,75,0)-np.percentile(R,25,0),1e-3)/1.35
nb=6;W=np.concatenate([np.full(nb,1.0),np.tile([1.6,.8,.5,.7,.9,.9],nb)]);S[:nb]=np.maximum(S[:nb],3);
def ev(p,seed=7,T=5,out='/tmp/son/x%s'%(sys.argv[1] if len(sys.argv)>1 else '')):
    subprocess.run([__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/agua']+['%g'%v for v in p[:11]]+[str(seed),str(T),out+'.f32']+['%g'%v for v in p[11:]],check=True);x=np.fromfile(out+'.f32',np.float32);x=x/(abs(x).max()+1e-9)*.9
    wavfile.write(out+'.wav',44100,(x*32767).astype(np.int16));o=oido.oct(x,44100);s=tex.stats(out+'.wav');v=np.concatenate([o[2:],s.ravel()]);d=(v-M)/S;return float((W*np.minimum(d*d,16)).sum()/W.sum()),v,x
AG=['Water','Water tap, faucet','Sink (filling or washing)','Liquid','Bathtub (filling or washing)','Pour','Fill (with liquid)','Trickle, dribble','Stream','Splash, splatter'];NO=['Music','Sound effect','Animal','Synthesizer','Rain','Frying (food)','Fire','Crackle','Turkey','Gobble','Vehicle','Speech','Coin (dropping)','White noise','Static','Rustle']
def puntos(x):
    c=dict(oido.clas(x,44100,521));return -sum(c[a] for a in AG)+.5*sum(c.get(a,0) for a in NO)
if __name__=='__main__':
    rg=np.random.default_rng(int(sys.argv[1]));n=int(sys.argv[2]);B=[]
    lo=np.array([300,8,.2,.2,2,0,-.2,0,0,.18,2.5,0,1500,0]);hi=np.array([9000,220,1.4,1.4,40,1,1.4,.6,3,.45,8,1.6,6000,1.5]);lg=np.array([1,1,0,0,1,0,0,0,0,1,1,0,1,0],bool)
    import os
    m=os.environ.get('MODO','')
    if m=='hilo':lo[0],hi[0]=250,1800;lo[1],hi[1]=5,18;hi[11]=.25;AG[:]=['Water','Trickle, dribble','Liquid','Drip','Gurgling','Pour','Fill (with liquid)'];NO.append('Raindrop')
    if m=='grifo':lo[0],hi[0]=5000,14000;lo[1],hi[1]=45,200;lo[11],hi[11]=.4,2;AG[:]=['Water','Water tap, faucet','Sink (filling or washing)','Liquid','Bathtub (filling or washing)','Toilet flush'];NO.append('Raindrop')
    def az():
        u=rg.random(14);return np.where(lg,np.exp(np.log(np.maximum(lo,1e-6))+u*(np.log(hi)-np.log(np.maximum(lo,1e-6)))),lo+u*(hi-lo))
    for i in range(n):
        if i<n*.35 or not B:p=az()
        else:
            q=B[rg.integers(min(6,len(B)))][1];st=.18*(1-.6*i/n);p=np.where(lg,q*np.exp(rg.normal(0,1,14)*st*1.6),q+rg.normal(0,1,14)*st*(hi-lo)*.7);p=np.clip(p,lo,hi)
        try:
            d,v,x=ev(p);d=puntos(x)+.12*d
        except Exception as ex:continue
        B.append((d,p));B.sort(key=lambda t:t[0]);B=B[:20]
    for d,p in B[:4]:
        d2,v,x=ev(p,seed=99);c=oido.clas(x,44100,6);print('%.2f %.2f'%(d,d2),' '.join('%.3g'%q for q in p),'|',' '.join('%d'%q for q in v[:6]),'| var',' '.join('%.2f'%q for q in v[6::6]),'| as',' '.join('%.1f'%q for q in v[7::6]),'|',', '.join('%s %.2f'%q for q in c))
