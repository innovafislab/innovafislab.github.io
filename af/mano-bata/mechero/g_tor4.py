# g_tor4.py : el agarre de la tuerca, de modo que la mano no la tape desde la cámara de partida (apaisado y móvil)
import pickle;from vis_tor import *
from multiprocessing import Pool
SY=5.0
def pla(T,psi,s):
    a=np.radians(psi);n=T.R@np.array([0,np.cos(a),np.sin(a)]);t=T.R@np.array([0,-np.sin(a),np.cos(a)]);h=RT-1.0*(s/5.)**2;p=T.R@np.array([XT,YT,0])+n*h+t*s
    return (lambda q:((q-p)@n,n)),p
# lo que se ve: ningún punto de la mano a menos de r mm de la línea que va de la tuerca a la cámara
def rayo(T,V,r):
    d=np.full(len(V),20.)
    for k in 'ST':
        c=T.c+T.R@np.array([-1.,0,0]);v=u(CAMS[k][0]-c);q=V-c;s=q@v;l=np.linalg.norm(q-s[:,None]*v,axis=1);d=np.minimum(d,np.where(s>2.5,l-r,20.))
    return d
def pon(T,g0,al,pt,e,tt=.8,ti=.86,we=2.,it=45,wR=0.,wo=0.,wx=.42,holg=.8,r=7.,ws=2.4,xi=0.):
    fa,A=pla(T,pt,al*SY);fb,B=pla(T,pt+180,al*SY);B=B+T.R@np.array([xi,0,0]);s=lambda V:np.minimum(T.sdf(V),rayo(T,V,r)) if r else T.sdf(V)
    g=ajusta([(1,tt,0,fa,dict(p=A,wp=(.6,.6,.6),wn=4.)),(2,ti,0,fb,dict(p=B,wp=(.6,.6,.6),wn=4.))],s,e,g0['R'],g0['o'],g0['x'],libre=((1,0),(2,0)),mu0=(-14,2),it=it,we=we,wR=wR,wo=wo,wx=wx,holg=holg,wsdf=ws);g.update(fi=T.fi,al=al,pt=pt,tt=tt,ti=ti);return g
def dice(q,g=None):
    s=[round(float(q['inf']['cost']),1),q['fi'],q['al'],q['pt'],q['e'].round(2).tolist(),'mu',q['inf']['mu'],q['inf']['x'],q['inf']['pen_libre'],q['inf']['pen'],[(c[0],c[1],c[2]) for c in q['inf']['c']],vis(q,q['fi'])]
    if g is not None:s+=['mano',(q['o']-g['o']).round(1).tolist(),round(float(np.degrees(np.arccos(np.clip((np.trace(q['R']@g['R'].T)-1)/2,-1,1)))),1)]
    print(*s)
T0=Tor(0)
def f(a):
    k,pt,e,tt,ti=a;return pon(T0,k,0,pt,e,tt,ti)
if __name__=='__main__':
    r=pickle.load(open('tor0b.pkl','rb'));c=pickle.load(open('tor0c.pkl','rb'));c=sorted(c,key=lambda q:q[0]-20*vis(q[6])[0]-14*vis(q[6])[1]);K=[r[0][-1],r[2][-1],c[0][-1],c[1][-1]]
    L=[(k,pt,e,tt,ti) for k in K for pt in(-40,-20,0) for e in([-.80,.40,.45],[-.72,.46,.52]) for tt,ti in((.8,.86),)]
    with Pool(2) as p:R=p.map(f,L,chunksize=1)
    R.sort(key=lambda q:q['inf']['cost'])
    for q in R[:16]:dice(q)
    pickle.dump(R,open('tor0e.pkl','wb'));fotosT(R[:4],'/tmp/m/t4.png',W=470,H=400,fov=8)
