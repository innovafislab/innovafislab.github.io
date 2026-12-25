# Movimiento de los mapas entre dos horas: hacia dónde se han ido la presión, el agua y la temperatura
import numpy as np,cv2
ss=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
W,H,P=720,360,80   # malla de 0,5°, con las orillas repetidas para que dé la vuelta
env=lambda a:np.concatenate([a[:,-P:],a,a[:,:P]],1)
def malla05(a):   # de 1440×721 a 720×360 (centros a 0,25°, 0,75°…)
    x,y=np.meshgrid((np.arange(W)*2+.5).astype(np.float32),(np.arange(H)*2+.5).astype(np.float32));a=np.hstack([a,a[:,:2]]).astype(np.float32);return cv2.remap(a,x,y,cv2.INTER_LINEAR)
gb=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
def capa(a,s,e):a=env(malla05(a));return a,((a-gb(a,s))/e)
def dis(a,b,ps=16):
    q=lambda v:((.5+.5*np.tanh(v))*255).astype(np.uint8);d=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);d.setFinestScale(1);d.setPatchSize(ps);d.setPatchStride(4);d.setGradientDescentIterations(60);d.setVariationalRefinementIterations(6);d.setVariationalRefinementAlpha(40.);d.setVariationalRefinementGamma(6.);d.setVariationalRefinementDelta(3.);return d.calc(q(a),q(b),None)
def uno(a,b,tx):   # flujo y peso: vale donde hay dibujo y la ida y la vuelta coinciden
    F=dis(a,b);R=dis(b,a);h,w=a.shape;x,y=np.meshgrid(np.arange(w,dtype=np.float32),np.arange(h,dtype=np.float32));r=cv2.remap(R,x+F[...,0],y+F[...,1],cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)+F;e=np.hypot(r[...,0],r[...,1]);c=np.sqrt(np.maximum(gb(a*a,5)-gb(a,5)**2,0));return F,(np.exp(-(e/1.5)**2)+.01)*(ss(c,tx,tx*4)+.01)
def centros(P):   # mínimos de presión bien marcados: (y, x, presión) en puntos de 0,5°; P, en hPa, con las orillas repetidas
    s=gb(P,1.);h,w=s.shape;m=cv2.erode(s,np.ones((9,9)));o=[]
    for j,i in np.argwhere((s<=m)&(np.arange(h)[:,None]>16)&(np.arange(h)[:,None]<h-16)):
        c=np.cos((90-(j+.5)/2)*np.pi/180);a=np.arange(0,2*np.pi,.26);r=9;y=np.clip((j+r*np.sin(a)).astype(int),0,h-1);x=np.clip((i+r*np.cos(a)/max(c,.3)).astype(int),0,w-1);k=np.median(P[y,x])-P[j,i]
        if k>4:
            f=lambda q,p,n:0 if q-2*p+n<=0 else np.clip(.5*(q-n)/(q-2*p+n),-.5,.5);j0,i0=min(max(j,1),h-2),min(max(i,1),w-2);o.append((j+f(s[j0-1,i],s[j0,i],s[j0+1,i]),i+f(s[j,i0-1],s[j,i0],s[j,i0+1]),P[j,i],k))
    return o
def sigue(a,b,F):   # empareja cada centro con el suyo tres horas después, con lo que dice el flujo como primera idea
    R=[];us=set()
    for y,x,p,k in sorted(a,key=lambda q:-q[3]):
        d=F[int(np.clip(round(y),0,F.shape[0]-1)),int(np.clip(round(x),0,F.shape[1]-1))];c=np.cos((90-(y+.5)/2)*np.pi/180);best=None
        for n,(v,u,q,kk) in enumerate(b):
            if n in us:continue
            e=min(np.hypot((u-x-d[0])*c,v-y-d[1]),np.hypot((u-x)*c,v-y)*1.1)+.12*abs(q-p)
            if np.hypot((u-x)*c,v-y)<13 and e<9 and (best is None or e<best[0]):best=(e,n,u-x,v-y)
        if best:us.add(best[1]);R.append((y,x,best[2],best[3],k))
    return R
def movimiento(A,B,sg=5.,cap=(('mslp',14,8.,.10,3.),('water',12,10.,.15,1.),('t850',12,6.,.15,1.))):
    S=0;N=0
    for k,s,e,tx,pe in cap:
        a=capa(A[k]/(100 if k=='mslp' else 1),s,e)[1];b=capa(B[k]/(100 if k=='mslp' else 1),s,e)[1];F,w=uno(a,b,tx);S=S+F*(w*pe)[...,None];N=N+w*pe
    f=lambda z:gb(S,z)/np.maximum(gb(N,z),1e-6)[...,None];F0=f(sg);h,w=N.shape;yy,xx=np.mgrid[0:h,0:w].astype(np.float32);Pa,Pb=[env(malla05(Z['mslp']/100)) for Z in(A,B)];R=sigue(centros(Pa),centros(Pb),F0)
    for y,x,dx,dy,k in R:   # la borrasca entera se va con su centro
        c=np.cos((90-(y+.5)/2)*np.pi/180);q=40*np.exp(-(((xx-x-dx/2)*c)**2+(yy-y-dy/2)**2)/(2*5.5**2));S=S+np.dstack([q*dx,q*dy]);N=N+q
    c=np.clip(gb(N,sg)*3,0,1)[...,None];F=f(sg)*c+f(sg*3)*(1-c)*.7;la=90-(np.arange(H)+.5)/2;F=F*np.clip((80-abs(la))/8,0,1)[:,None,None];return F[:,P:-P].astype(np.float32)   # en puntos de 0,5°
def entre(a,b,F,t):   # campos de 1440×721
    h,w=a.shape;x,y=np.meshgrid(np.arange(w,dtype=np.float32),np.arange(h,dtype=np.float32));G=np.dstack([cv2.remap(np.hstack([F[...,i][:,-1:],F[...,i],F[...,i][:,:1]]),x/2+.75,np.clip(y/2-.25,0,H-1),cv2.INTER_LINEAR)*2 for i in(0,1)]);q=lambda a,k:cv2.remap(np.hstack([a[:,-160:],a,a[:,:160]]).astype(np.float32),x+160-k*G[...,0],np.clip(y-k*G[...,1],0,h-1),cv2.INTER_LINEAR);return q(a,t)*(1-t)+q(b,t-1)*t
if __name__=='__main__':
    U={'mslp':.01,'rate':3600}
    for d,c in(('20260128',0),('20260128',6),('20250817',12),('20241029',12)):
        Z={f:dict(np.load(f'gfs/pr_{d}_{c:02d}_{f:03d}.npz')) for f in(3,4,5,6)};F=movimiento(Z[3],Z[6]);print(d,c,'mayor desplazamiento',round(float(np.hypot(F[...,0],F[...,1]).max()/2),1),'°')
        for k in('mslp','t850','water','u0','rate','t0','z500','u250'):
            r=[]
            for zona in(np.s_[40:-40,:],np.s_[160:260,np.r_[1340:1440,0:60]]):
                el=[];ef=[]
                for f in(4,5):
                    t=(f-3)/3;l=Z[3][k]*(1-t)+Z[6][k]*t;q=entre(Z[3][k],Z[6][k],F,t);v=Z[f][k];el.append(((l-v)[zona]**2).mean());ef.append(((q-v)[zona]**2).mean())
                r+=[f'{np.sqrt(np.mean(el))*U.get(k,1):.3f}→{np.sqrt(np.mean(ef))*U.get(k,1):.3f}']
            print('  ',k.ljust(6),'mundo',r[0],' Iberia',r[1])
