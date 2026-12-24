# mide sobre las fotografías de cua-zee_fot.js como el alumno: centra el círculo, mide los cuatro primeros tríos completos (anillo central y su vecino de fuera), saca ΔE con cada campo y, con la recta, el magnetón de Bohr
import json,math,numpy as np
from PIL import Image
J=json.load(open('/tmp/zee/casos.json'));CAL=np.array(J['LL'][0]['cal'])
def perfil(L,c,px,rm):
    h,w=L.shape;y,x=np.mgrid[0:h,0:w];r=np.hypot(x-c[0],y-c[1])/px;n=int(rm/.01);k=(r/.01).astype(int).ravel();m=k<n;s=np.bincount(k[m],L.ravel()[m],n);q=np.bincount(k[m],minlength=n);return s/np.maximum(q,1)
CEN={}
def anillos(c):
    a=np.asarray(Image.open('/tmp/zee/%s.png'%c['n']).convert('RGB')).astype(float);g=c['g'];h,w,_=a.shape;px=w/g['sx'];L=a.sum(2);x0,y0=w/2-g['cx']*px,h/2+g['cy']*px
    # solo cuenta la imagen de la cámara, sin el marco
    def nit(q):p=perfil(L,q,px,8.)[40:];return ((p[1:]-p[:-1])**2).sum() # sin lo de más adentro, donde hay casillas sin ningún punto
    if c['v'] in CEN:best=(w/2+(CEN[c['v']][0]-g['cx'])*px,h/2-(CEN[c['v']][1]-g['cy'])*px);paso=.04*px
    else:
        # primero, a ojo, por toda la zona del centro; después, afinando
        Z=[(x0+i*.1*px,y0+j*.1*px) for i in range(-8,9) for j in range(-7,8)];best=Z[int(np.argmax([nit(q) for q in Z]))];paso=.05*px
    while paso>.03*px:
        T=[(best[0]+i*paso,best[1]+j*paso) for i in(-1,0,1) for j in(-1,0,1)];v=[nit(q) for q in T];k=int(np.argmax(v))
        if T[k]==best:paso/=2
        else:best=T[k]
    CEN[c['v']]=((best[0]-w/2)/px+g['cx'],(h/2-best[1])/px+g['cy']);p=perfil(L,best,px,11.8);f=np.convolve(p,np.ones(5)/5,'same');R=[]
    for i in range(8,len(f)-8):
        if f[i]==f[i-7:i+8].max() and f[i]-min(f[max(0,i-40):i+40])>25:
            t=f[i-3:i+4];u=np.arange(-3,4);A,B,_=np.polyfit(u,t,2);R.append(((i+(-B/2/A if A<0 else 0)+.5)*.01,f[i]))
    return R,((best[0]-w/2)/px+g['cx'],(h/2-best[1])/px+g['cy'])
h,cl,t,mu=6.626e-34,2.998e8,3e-3,1.456;M=[]
for v,L in enumerate(J['LL']):
    print('MONTAJE',{k:round(L[k],3) for k in('eps','cx','cy','kB')});X=[];Y=[];EY=[]
    for c in J['C']:
        if c['v']!=v:continue
        R,o=anillos(c);x=round(c['g']['x'],1);B=float(np.interp(x,CAL[:,0],CAL[:,1]))
        # el alumno redondea cada radio a la centésima y duda un poco al centrar el círculo en el anillo
        r=np.array([round(q[0]+np.random.normal(0,.012),2) for q in R]);I=np.array([q[1] for q in R]);r2=r**2
        # tríos: el central es más brillante; se toman por la separación en r², igual en todos
        D0=300**2*mu*643.847e-9/t;S=9.274e-24*B/h*2*mu*t/cl*D0 # separaciones esperadas en r², solo para agrupar
        best=None
        for i0 in range(6):
            cen=[r2[i0]+k*D0 for k in range(4)];T=[]
            for q in cen:
                a=np.argmin(abs(r2-q));b=np.argmin(abs(r2-(q+S)));e=np.argmin(abs(r2-(q-S)));T.append((a,b,e))
            err=sum(abs(r2[a]-q)+abs(r2[b]-q-S)+abs(r2[e]-q+S) for (a,b,e),q in zip(T,cen));lu=sum(I[a]-(I[b]+I[e])/2 for a,b,e in T)
            if len(set(sum(T,())))==12 and lu>0 and (best is None or err<best[0]):best=(err,T)
        if not best:print('  %.1f mm: no se distinguen los tríos'%x,[round(float(q),2) for q in r]);continue
        a=np.array([r[q[0]] for q in best[1]]);b=np.array([r[q[1]] for q in best[1]]);De=np.r_[np.diff(a**2),np.diff(b**2)].mean();de=abs(a**2-b**2).mean();dn=cl/2/mu/t*de/De;E=h*dn;X.append(B);Y.append(E);EY.append(E*.02)
        print('  %.1f mm  B %.0f mT  r_a %s  r_b %s  Δ %.2f  δ %.2f mm²  Δν %.2f GHz  ΔE %.3e J  (centro %.2f, %.2f)'%(x,B*1e3,a,b,De,de,dn/1e9,E,*o))
    X=np.array(X);Y=np.array(Y);a,b=np.polyfit(X,Y,1);res=Y-a*X-b;ea=math.sqrt((res@res)/max(1,len(X)-2)/((X-X.mean())**2).sum());M.append(a);print('  μB = (%.2f ± %.2f)·10⁻²⁴ J/T   ordenada %.1e J   (tabla 9,27)'%(a*1e24,ea*1e24,b))
print('media %.2f'%(np.mean(M)*1e24))
