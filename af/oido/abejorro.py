"""abejorro.py salida.wav: el zumbido continuo de un abejorro, para la cuerda de Modos normales. De la grabación «humlor i trädgården» (straget, Freesound 401194, CC0; está en FSD50K) se toman los tramos en los que el abejorro vuela más quieto y más cerca, se les iguala la fuerza y se les quita la mitad de las subidas y bajadas de tono, y se empalman en fase, en un trozo que se repite sin costura"""
import sys,numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly,butter,sosfiltfilt,lfilter
from scipy.ndimage import gaussian_filter1d
SR=44100;ORI='/home/claude/w/oido/fsd/wav/401194.wav'
TR=[(16.98,18.44),(13.66,14.38),(2.80,3.66),(19.08,19.68),(23.42,23.94)] # s; sin los chasquidos que hay a 3,70 y a 19,75
def tono(x,lo=108,hi=168,hop=441,win=2205):
    """tono cada 10 ms, por autocorrelación, sin saltos de octava"""
    T=[];C=[];L=np.arange(int(SR/hi),int(SR/lo)+2)
    for i in range(0,len(x)-win-L[-1]-1,hop):
        w=x[i:i+win];r=np.array([(w*x[i+l:i+l+win]).sum()/np.sqrt((w**2).sum()*(x[i+l:i+l+win]**2).sum()+1e-15) for l in L]);j=int(r.argmax());d=0
        if 0<j<len(r)-1:
            a,b,c=r[j-1:j+2];d=.5*(a-c)/(a-2*b+c+1e-12)
        T.append(SR/(L[j]+d));C.append(max(r[j],.02))
    T=np.array(T);C=np.array(C);l=np.log2(T);s=2.2
    return (np.arange(len(T))*hop+win//2+L.mean()/2),2**(gaussian_filter1d(l*C**2,s)/gaussian_filter1d(C**2,s))
def tramo(x,f0=135.,q=.5,k=.8):
    t,T=tono(x);T=np.interp(np.arange(len(x)),t,T);r=(f0/T)**(1-q) # se toca r veces más deprisa: del tono queda la raíz de su subida o bajada
    P=[];v=0.
    while v<len(x)-2:P.append(v);v+=r[int(v)]
    P=np.array(P);y=np.interp(P,np.arange(len(x)),x);Ty=T[P.astype(int)]*r[P.astype(int)]
    e=np.sqrt(gaussian_filter1d(y**2,.022*SR))+1e-9;y=y*(np.median(e)/e)**k
    return y,Ty
def peine(y,T,m=.5):
    """refuerza lo que se repite de un aleteo al siguiente: baja el ruido del jardín"""
    n=np.arange(len(y));P=SR/T;a=np.interp(n-P,n,y);b=np.interp(n+P,n,y);return (1-m)*y+m*.5*(a+b)
def empalma(a,b,f0=135.,c=.050):
    """une b detrás de a con un fundido de c segundos, en fase"""
    n=int(c*SR);P=int(SR/f0)+1;u=a[-n:];best=max(range(P),key=lambda i:(u*b[i:i+n]).sum()/np.sqrt((b[i:i+n]**2).sum()+1e-12));b=b[best:];w=.5-.5*np.cos(np.pi*np.arange(n)/n);return np.concatenate([a[:-n],u*(1-w)+b[:n]*w,b[n:]])
def pico(y,f,g,Q):
    """sube o baja g dB alrededor de f"""
    A=10**(g/40);w=2*np.pi*f/SR;al=np.sin(w)/(2*Q);c=np.cos(w);b=np.array([1+al*A,-2*c,1-al*A]);a=np.array([1+al/A,-2*c,1-al/A]);return lfilter(b/a[0],a/a[0],y)
def hace(q=.85,k=.5,m=.35,hf=5200):
    sr,x=wavfile.read(ORI);x=x.astype(float)/32768;x=x.mean(1) if x.ndim==2 else x
    if sr!=SR:
        from math import gcd;g=gcd(sr,SR);x=resample_poly(x,SR//g,sr//g)
    x=sosfiltfilt(butter(2,95,'high',fs=SR,output='sos'),x);x=sosfiltfilt(butter(3,hf,'low',fs=SR,output='sos'),x);o=None
    for a,b in TR:
        y,T=tramo(x[int(a*SR):int(b*SR)],q=q,k=k);y=peine(y,T,m)[int(.012*SR):-int(.012*SR)];y/=np.sqrt((y**2).mean());o=y if o is None else empalma(o,y)
    # el final con el principio
    n=int(.05*SR);P=int(SR/135)+1;u=o[-n:];i=max(range(P),key=lambda i:(u*o[i:i+n]).sum());w=.5-.5*np.cos(np.pi*np.arange(n)/n);z=o[i:-n].copy();z[:n]=o[i:i+n]*w+u*(1-w)
    # el micrófono y su filtro de viento se comieron el tono más grave del aleteo, y el segundo quedaba 9 dB por encima: sonaba una octava más agudo. Se devuelve cada uno a su sitio, como en las grabaciones hechas de cerca (Freesound 103047 y 117145)
    z=np.concatenate([z,z,z]);L=len(z)//3
    for f,g,Q in((135,6,2.5),(270,-6,3.5),(405,3,4)):z=pico(z,f,g,Q)
    return z[L:2*L]
if __name__=='__main__':
    kw={k:float(v) for k,v in (a.split('=') for a in sys.argv[2:])};z=hace(**kw);z*=.5/abs(z).max();print('%.3f s'%(len(z)/SR),'rms %.3f'%z.std());wavfile.write(sys.argv[1],SR,(z*32767).astype(np.int16))
