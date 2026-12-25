# mira.py redA redB dia h… : opacidad de la red al lado de la buena
import sys
from rasgos import *
W=WEB;LL=mips(cv2.imread(W+'luces.webp',cv2.IMREAD_COLOR)[:,:,:1]);LW=mips(rd(W+'suelo.webp'));LS=mips(rd(W+'suelo-s.webp'))
def red(f):
    q=json.load(open(f));Ws=[np.array(w,np.float32) for w in q['W']];b=[np.array(w,np.float32) for w in q['b']];ac=lambda a:np.maximum(a,.02*a);return lambda X:np.concatenate([(ac(ac(x@Ws[0]+b[0])@Ws[1]+b[1])@Ws[2]+b[2])[:,0] for x in np.array_split(X.reshape(-1,X.shape[-1]),max(1,X.size//4000000))]).reshape(X.shape[:-1]).clip(0,1)
A_,B_=red(sys.argv[1]),red(sys.argv[2]);d=sys.argv[3];Wb=np.array([.93,.94,.95],np.float32);F=np.load(HO+f'F_{d}.npz')
def pinta(b,a):n0=1-(1-a)**1.3;nu=1-(1-a)**(1.3+1.7*ss(a,.10,.55));o=b*(1-nu[...,None])+Wb*nu[...,None];return (o[:,:,::-1]*255).clip(0,255).astype(np.uint8)
def disco(d,h,S,im):
    LO,LA=malla(1216,992,-76,76,-62,62);u=((np.arange(1216)+.5)/1216).astype(np.float32);v=((np.arange(992)+.5)/992).astype(np.float32);U,V=np.meshgrid(u,v);return A_(rasA(prepA(im),LW,LL,U,V,LO,LA,S,8,(LO+180)/360,(90-LA)/180,12)),lee(LW,(LO+180)/360,(90-LA)/180,.58)
def mundo(g,n,S,hay=1):
    LO,LA=malla(2880,1200,-180,180,-75,75);U,V=(LO+180)/360,(75-LA)/150;T1,T2=prepB(g,n);return B_(rasB(T1,T2,LW,U,V,LO,LA,S,(LO+180)/360,(90-LA)/180,12,hay)),lee(LW,(LO+180)/360,(90-LA)/180,.58)
if __name__=='__main__':
    for h in map(int,sys.argv[4:]):
        k=f'{h:02d}';S=sol(d,h);im=rd(TR+f'{d}/disco-{k}.png');a,b=disco(d,h,S,im);f=F[k].astype(np.float32)/255;x=np.hstack([im[:,:,::-1],pinta(b,f),pinta(b,a)]);cv2.imwrite(HO+f'dA_{k}.jpg',cv2.resize(x,None,fx=.62,fy=.62,interpolation=cv2.INTER_AREA),[1,88])
        w,bw=mundo(cv2.imread(TR+f'{d}/irm-{k}.png',0),rd(TR+f'{d}/nat-{k}.jpg'),S);m=np.load(TR+f'{d}/M/m{k}.npy').astype(np.float32)[120:1320];x=np.vstack([pinta(bw,m),pinta(bw,w)]);cv2.imwrite(HO+f'dB_{k}.jpg',cv2.resize(x,(1900,1584),interpolation=cv2.INTER_AREA),[1,88]);print(k,'A rms',round(float(np.sqrt(((a-f)**2).mean())),4))
