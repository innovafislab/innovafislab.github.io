# (el alumno duda ±0,4 mm en cada diámetro) mide sobre las fotografías de cua-dif_fot.js como el alumno: centro de la banda de cada anillo, a la izquierda y a la derecha; saca λ experimental y teórica y, con las rectas, d1 y d2
import json,math,numpy as np
from PIL import Image
J=json.load(open('/tmp/dif/casos.json'))
im=lambda n:np.asarray(Image.open('/tmp/dif/%s.png'%n).convert('RGB')).astype(float)
def bandas(c):
    a=im(c['n']);h,w,_=a.shape;g=c['g'];px=w/g['sx'];L=a@[.25,.65,.10]
    # punto central: lo más claro
    B=a.min(2);yy,xx=np.where(B>B.max()*.93);x0,y0=xx.mean(),yy.mean();f=L[int(y0-1.2*px):int(y0+1.2*px)].mean(0);k=max(1,int(.35*px));f=np.convolve(f,np.ones(k)/k,'same');R=[]
    for D in c['g']['D']:
        q=[]
        for s in(-1,1):
            r=np.arange(int(D*.34*px),int(D*.70*px));v=f[(x0+s*r).astype(int)]
            # el máximo de la banda sobre la recta que une los dos valles de sus lados
            m=int(np.argmin(abs(r-D/2*px)));i=max(0,m-int(5.5*px));j=min(len(r)-1,m+int(5.5*px));a0=i+int(np.argmin(v[i:m+1]));b0=m+int(np.argmin(v[m:j+1]));t=v-np.interp(np.arange(len(v)),[a0,b0],[v[a0],v[b0]]);t[:a0]=0;t[b0:]=0;p=int(np.argmax(t));on=np.where(t>t[p]*.5)[0];q.append((r[on[0]]+r[on[-1]])/2/px);con=t[p]
        R.append((sum(q),con))
    return R,(x0/px-g['sx']/2,g['sy']/2-y0/px)
h,m,e=6.626e-34,9.109e-31,1.602e-19;d=[123.,213.]
for v,L in enumerate(J['LL']):
    print('MONTAJE',{k:round(q,3) for k,q in L.items()});T=[]
    for c in J['C']:
        if c['v']==v and 'U' in c:
            R,o=bandas(c);lt=h/math.sqrt(2*m*e*c['U']*1e3)*1e12;D=[round(q[0],1) for q in R];le=[d[i]/math.sqrt(1+(260/D[i])**2) for i in(0,1)];T.append((c['U'],*D,lt,*le));print('  %.1f kV  D1 %.1f (cuenta %.2f, contraste %.0f)  D2 %.1f (cuenta %.2f, contraste %.0f)  λ1ex %.2f  λ2ex %.2f  λth %.2f pm  punto en (%.1f, %.1f)'%(c['U'],D[0],c['g']['D'][0],R[0][1],D[1],c['g']['D'][1],R[1][1],le[0],le[1],lt,*o))
    T=np.array(T);x=np.r_[T[:,3],T[:,3]];y=np.r_[T[:,4],T[:,5]];s,b=np.polyfit(x,y,1);print('  λex = %.3f·λth %+.2f pm; cociente medio %.3f'%(s,b,(y/x).mean()))
    for i in(1,2):
        X=1/np.sqrt(T[:,0]*1e3);Y=T[:,i]*1e-3;B,A=np.polyfit(X,Y,1);r=Y-np.polyval([B,A],X);sx=((X-X.mean())**2).sum();eB=max(np.sqrt((r@r)/3/sx),.4e-3/math.sqrt(sx));dd=2*.13/B*h/math.sqrt(2*m*e)*1e12;print('  d%d = %.1f ± %.1f pm (tabla %d); ordenada %.2f mm'%(i,dd,dd*math.hypot(eB/B,.2/13),d[i-1],A*1e3))
