# mide sobre las fotografías de cua-hid_fot.js como el alumno: centro de cada raya frente a las rayas de la regla, d en la regla de madera; saca δ con el mercurio y, con ella, las λ del hidrógeno y R_H
import json,math,re,numpy as np
from PIL import Image
J=json.load(open('/tmp/hid/casos.json'));RY=10967758.3/1e9 # nm⁻¹
def im(n): return np.asarray(Image.open('/tmp/hid/%s.png'%n).convert('RGB')).astype(float)
def rayas(f,p0,x0): # periodo y fase de las rayitas de milímetro: f, perfil oscuro; p0, píxeles por mm
    b=(0,0,0);n=np.arange(len(f))
    for p in np.linspace(p0*.995,p0*1.005,41):
        z=(f*np.exp(-2j*np.pi*n/p)).sum();b=max(b,(abs(z),p,np.angle(z)))
    return b[1],(-b[2]/(2*math.pi)*b[1])%b[1]
def lee(c):
    a=im(c['n']);h,w,_=a.shape;g=c['g'];px=w/g['sx'];Y=lambda y:h/2-(y-g['cy'])*px;yr=g['yr']
    # banda alta de la regla para la raya; banda de los milímetros para la escala
    s=a[int(Y(yr+26)):int(Y(yr+24.7))].mean(0);v=s.max(1);m=int(w/2+(g['x']-g['cx'])*px);k=int(4.6*px);q=v[m-k:m+k];t=(q.max()+np.median(np.r_[v[m-k:m-k+int(px)],v[m+k-int(px):m+k]]))/2;on=np.where(q>t)[0]
    # el tramo seguido que contiene el centro
    on=on[np.abs(on-k)<2.6*px];xc=m-k+on.mean()
    T=a[int(Y(yr+4.2)):int(Y(yr+1.2))].mean(0).mean(1);u=np.convolve(T,np.ones(int(px))/int(px),'same')-T;u[max(0,m-2*k):m+2*k]=0;u=np.clip(u,0,None);p,f=rayas(u,px,0)
    L=J['LL'][c['v']];ap=(xc-w/2)/px+g['cx']+L['xt'];r=(xc+.5-f-.5)/p;return round(ap)+((r-round(ap)+.5)%1-.5) if 0 else (round(ap-((r%1)))+(r%1)),ap,(on[-1]-on[0])/px
for v,L in enumerate(J['LL']):
    print('MONTAJE',{k:round(q,3) for k,q in L.items()});R={}
    for c in J['C']:
        if c['v']==v and 'l' in c:
            x,ap,an=lee(c);R.setdefault((c['k'],c['l']),{})[c['s']]=x;print('  %-14s en la regla %.2f mm  (la cuenta da %.2f) ancho %.1f mm'%(c['n'],x,L['xt']+c['g']['x'],an))
    # d: el canto del disco en la regla de madera
    a=im('d%d'%v);h,w,_=a.shape;b=a[int(h*.42):int(h*.58)].mean(0).mean(1);osc=a[int(h*.65):int(h*.70)].mean(0).mean(1)<105;i=w//2-40;
    while not osc[i:i+20].all(): i+=1
    # rayas de los milímetros del canto de abajo
    px=w/(32*w/h);T=a[int(h*.915):int(h*.94)].mean(0).mean(1);u=np.convolve(T,np.ones(int(px))/int(px),'same')-T;u=np.clip(u,0,None);u[:8]=0;u[-8:]=0;p,f=rayas(u,px,0);cen=L['D'];ap=cen+(i-w/2)/px;r=(i-f)/p;d=round(ap-(r%1))+(r%1);print('  d en la regla de madera %.2f mm (de verdad %.2f)'%(d,L['D']))
    d=round(d);red=lambda x:round(x*1)/1
    D=[];
    for (k,l),q in R.items():
        if k==0: q=(red(q[1])-red(q[-1]))/2;s=q/math.hypot(d,q);D.append((l if l!=546.07 else 546.1)/s)
    de=np.mean(D);print('  δ = %s → %.1f ± %.1f nm (de verdad %.1f)'%(' '.join('%.1f'%x for x in D),de,np.std(D),1e6/L['gk']))
    X=[];Y=[]
    for (k,l),q in R.items():
        if k==1:
            q=(red(q[1])-red(q[-1]))/2;la=de*q/math.hypot(d,q);n={656.28:3,486.13:4,434.05:5}[l];X.append(1/n**2);Y.append(1/la);print('  n=%d λ = %.1f nm (tabla %.1f)'%(n,la,l))
    m,b=np.polyfit(X,Y,1);e=np.std(np.array(Y)-np.polyval([m,b],X))*3**.5/np.sqrt(((np.array(X)-np.mean(X))**2).sum());print('  R_H = %.4f(%.0f)·10⁷ m⁻¹ con la pendiente; 4·b = %.4f; de la tabla 1.0968'%(-m*100,e*1e6,4*b*100))
