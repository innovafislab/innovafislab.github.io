"""vaso.py carpeta/: las dos grabaciones con las que suena un vaso que se llena (SON.vaso, Darcy-Weisbach): vaso1.wav, de vacío a medio, de «pouring glass of water» (simosco, Freesound 235555), y vaso2.wav, de medio a lleno, de «Water To Glass» (Maxyspb, Freesound 414077). Las dos, CC0, tomadas de FSD50K. Se recortan, se igualan de volumen (también los silencios cortos, que al repetirse suenan a corte) y de color, y se apunta el tono con el que resuena el aire que queda en el vaso cada medio segundo, que sube según se llena"""
import sys,json,numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfiltfilt,welch,resample_poly,firwin2,fftconvolve,stft
from scipy.ndimage import gaussian_filter1d
SR=44100;D='/home/claude/w/oido/fsd/wav/';G={'vaso1':('235555',.22,6.10,430,560,.115),'vaso2':('414077',1.98,8.62,960,1240,.112)} # grabación, principio y fin (s), y entre qué dos tonos empieza la resonancia y cuánto sube (por segundo)
def lee(k):
    sr,x=wavfile.read(D+k+'.wav');x=x.astype(float)/32768;x=x.mean(1) if x.ndim==2 else x
    if sr!=SR:
        from math import gcd;g=gcd(sr,SR);x=resample_poly(x,SR//g,sr//g)
    return x
def pista(x,lo,hi,u):
    """la resonancia: la cresta del espectro que sube sin saltos (programación dinámica), cada medio segundo. En la segunda grabación hay además un tono fijo, de 1480 Hz, del propio vaso, que no cuenta"""
    F,T,Z=stft(x,SR,nperseg=4096,noverlap=4096-1024);P=np.log(np.abs(Z)**2+1e-12);P=gaussian_filter1d(P,9,axis=1);g=np.geomspace(lo,hi*np.exp(u*len(x)/SR),160);Q=np.array([np.interp(g,F,P[:,j]) for j in range(P.shape[1])]).T+np.log(g)[:,None];Q-=gaussian_filter1d(Q,28,axis=0);n,m=Q.shape;t=np.arange(m)*1024/SR;Q[(g[:,None]<lo*np.exp(u*t))|(g[:,None]>hi*np.exp(u*t))]-=30;C=np.full((n,m),-1e9);B=np.zeros((n,m),int);C[:,0]=Q[:,0]
    for j in range(1,m):
        for d in(-1,0,1,2):
            v=np.full(n,-1e9);s=np.arange(n)-d;k=(s>=0)&(s<n);v[k]=C[s[k],j-1]-.05*abs(d);w=v>C[:,j];C[w,j]=v[w];B[w,j]=d
        C[:,j]+=Q[:,j]
    i=int(C[:,-1].argmax());R=[i]
    for j in range(m-1,0,-1):i=i-B[i,j];R.append(i)
    f=gaussian_filter1d(np.log(g[np.array(R[::-1])]),12);return [int(round(float(np.exp(np.interp(t,T,f))))) for t in np.arange(0,len(x)/SR+.01,.5)]
def color(x,F0):F,P=welch(x,SR,nperseg=2048);return np.interp(F0,F,gaussian_filter1d(10*np.log10(P+1e-14),3))
if __name__=='__main__':
    O={};F0=np.geomspace(150,12000,60)
    for n,(k,a,b,lo,hi,u) in G.items():
        x=sosfiltfilt(butter(2,170,'high',fs=SR,output='sos'),lee(k))[int(a*SR):int(b*SR)];s=int(.45*SR);e=np.sqrt(gaussian_filter1d(x**2,s,mode='nearest'));x=x*(np.median(e)/e)**.85;e=np.sqrt(gaussian_filter1d(x**2,.030*SR,mode='nearest'));m=np.median(e);x=x*np.where(e<.8*m,(.8*m/e)**.75,1);x/=x.std();O[n]=(x,pista(x,lo,hi,u),color(x,F0))
    # el color: fuera de la resonancia, a medio camino entre las dos
    m=(O['vaso1'][2]+O['vaso2'][2])/2
    for n,(x,f,c) in O.items():
        d=m-c;d=np.where(F0>2400,np.clip(d,-9,9),0);d=gaussian_filter1d(d,2.5);w=np.concatenate([[0],F0,[SR/2]]);h=firwin2(513,w/(SR/2),10**(np.concatenate([[0],d,[d[-1]]])/20));y=fftconvolve(np.pad(x,(256,256),'reflect'),h,'valid')[:len(x)];y/=y.std();O[n]=(y,f)
        print(n,'%.2f s'%(len(y)/SR),'tono cada 0,5 s:',f,'pico/rms %.1f'%abs(y).max())
    for n,(y,f) in O.items():wavfile.write(sys.argv[1]+'/'+n+'.wav',SR,(np.tanh(y*.105/.9)*.9*32767).astype(np.int16))
    json.dump({n:f for n,(y,f) in O.items()},open(sys.argv[1]+'/vaso.json','w'))
