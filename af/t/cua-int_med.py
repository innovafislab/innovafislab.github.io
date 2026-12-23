# mide sobre las fotografías de cua-int_fot.js como el alumno: busca los máximos (o los anillos) en el papel, en milímetros, y saca λ, R y d
import json,math,numpy as np
from PIL import Image
J=json.load(open('/tmp/int/casos.json'));L=J['L'];LAM=632.8e-6;K=[(1,'min',.61),(2,'max',.41),(2,'min',.56),(3,'max',.44),(3,'min',.54),(4,'max',.46),(4,'min',.53)]
K2={('min',1):.61,('max',2):.4096,('min',2):.5583,('max',3):.4466,('min',3):.5397,('max',4):.4624,('min',4):.5302}
print('LAB',{k:round(v,4) if isinstance(v,float) else v for k,v in L.items()})
def rojo(n):
    a=np.asarray(Image.open('/tmp/int/%s.png'%n).convert('RGB')).astype(float);return a[:,:,0]-(a[:,:,1]+a[:,:,2])/2
for c in J['C']:
    q=rojo(c['n']);h,w=q.shape;v=c['v'];mm=v['sx']/w;cx=L['cx']+L['al']*c['a'];cy=L['cy']+L['be']*c['a'];X=(cx-v['cx'])/mm+w/2;Y=h/2-(cy-v['cy'])/mm
    if c['k']!=1:
        r=max(2,int(.6/mm));f=q[int(Y)-r:int(Y)+r+1].mean(0);k=max(3,int(.18/mm))|1;g=np.convolve(f,np.hanning(k)/np.hanning(k).sum(),'same')
        P=[]
        d=LAM*c['a']/(({0:.25,1:.25,2:.5,3:1.}[c['i']]) if c['k']==0 else ({2:.25,3:.1}[c['k']]))
        # centro de cada mancha: el centro de gravedad del rojo por encima de la mitad, que es lo que se hace a ojo
        for n in range(-5,6):
            x0=X+n*d/mm;s=max(3,int(.42*d/mm));a,b=int(x0-s),int(x0+s)+1
            if a<0 or b>w:continue
            z=g[a:b]-g[a:b].min();m=z.max()
            if m<5:continue
            t=np.clip(z-.5*m,0,None);P.append((n,(t*np.arange(a,b)).sum()/t.sum(),m))
        c0=[p[1] for p in P if p[0]==0][0];D=[(n,(x-c0)*mm) for n,x,m in P if n]
        s=sum(n*x for n,x in D)/sum(n*n for n,x in D)
        if c['k']==0:
            gg={0:.25,1:.25,2:.5,3:1.}[c['i']];print(c['n'],'a',c['a'],'órdenes',[n for n,x in D],'lambda = %.1f nm'%(s*gg/c['a']*1e6),' ' .join('%d:%.2f'%p for p in D))
        else:
            dd=[n*LAM/math.sin(math.atan(x/c['a'])) for n,x in D];print(c['n'],'a',c['a'],'órdenes',[n for n,x in D],'d = %.4f mm → %.2f líneas/mm'%(np.mean(dd),1/np.mean(dd)),' '.join('%d:%.2f'%p for p in D))
    else:
        yy,xx=np.mgrid[0:h,0:w];R=np.hypot(xx-X,yy-Y)*mm;N=int(R.max()/.02);H=np.bincount((R/.02).astype(int).ravel(),q.ravel())/np.maximum(1,np.bincount((R/.02).astype(int).ravel()));k=9;g=np.convolve(H,np.hanning(k)/np.hanning(k).sum(),'same');R0=L['dia']/2;out=[]
        for (t,n),kn in K2.items():
            r0=kn*n*LAM*c['a']/R0;a,b=int(r0*.9/.02),int(r0*1.1/.02)+1;z=g[a:b];i=a+(z.argmin() if t=='min' else z.argmax());r=(i+.5)*.02;out.append((t,n,r,kn*n*LAM/math.sin(math.atan(r/c['a']))))
        print(c['n'],'a',c['a'],'R = %.4f mm (de verdad %.4f)'%(np.mean([o[3] for o in out]),R0),' '.join('%s%d r=%.2f R=%.3f'%o for o in out))
