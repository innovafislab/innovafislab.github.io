# coge2.py: pinza de pulgar e índice (el corazón acompaña al índice) para algo de w mm de grueso, con los dedos apuntando a fi grados del dorso hacia la palma (0: seguido de la mano; 90: hacia la palma)
from pose import *
import sys
# x: índice (doblar, separar, 2, 3), pulgar (base: doblar, separar, girar; 2; 3), corazón (doblar, separar, 2, 3)
def arma(x):
    A={nm(2,1):(x[0],x[1],0),nm(2,2):(x[2],0,0),nm(2,3):(x[3],0,0),nm(1,1):(x[4],x[5],x[6]),nm(1,2):(x[7],0,0),nm(1,3):(x[8],0,0),nm(3,1):(x[9],x[10],0),nm(3,2):(x[11],0,0),nm(3,3):(x[12],0,0)}
    a,b,c=x[9],x[11],x[12];q=np.clip((72-b)/40,0,1);A[nm(4,1)]=(a+5*q+1,-3*q,0);A[nm(4,2)]=(b+13*q+2,0,0);A[nm(4,3)]=(c+4*q+1,0,0);A[nm(5,1)]=(a+6*q+2,-7*q,0);A[nm(5,2)]=(b+17*q+3,0,0);A[nm(5,3)]=(c+5*q+2,0,0);A[IM[4]]=(3,0,0);A[IM[5]]=(6,0,0);return A
P0=np.array([34.,2,34,12, 16,6,0,14,10, 38,-2,38,14]);SG=np.array([20.,6,16,9, 16,14,18,12,14, 14,5,12,8])
LO=np.array([-25.,-9,-6,0,-30,-30,-45,-12,-22,-20,-9,-4,0]);HI=np.array([52.,14,70,32,46,45,55,34,45,58,8,75,32])
def yem(T,f,t=.52,a=0.):
    k=(f,t,a)
    if k not in CY:CY[k]=yema(f,t,a)
    p,n=CY[k];M=T[nm(f,3)];return ap(M,p),M[:3,:3]@n
CY={};eje3=lambda T,f:T[nm(f,3)][:3,:3]@u(E[nm(f,3)]-H[nm(f,3)])
def info(x,ta=0.,tt=.50,ti=.50):
    T=fk(arma(x));a,na=yem(T,1,tt,ta);b,nb=yem(T,2,ti);m,nmm=yem(T,3,.55);p=u(b-a);e1,e2=eje3(T,1),eje3(T,2);f=u(e1+e2);f=u(f-(f@p)*p);return dict(T=T,a=a,b=b,m=m,na=na,nb=nb,nm=nmm,p=p,e1=e1,e2=e2,f=f,c=(a+b)/2,gap=np.linalg.norm(b-a))
def pinza(w,fi,x0=P0,sep=17.,wm=1.):
    F=np.radians(fi);q=np.array([.10,np.cos(F),-np.sin(F)]);q=u(q)
    def r(x):
        i=info(x);p,e1,e2=i['p'],i['e1'],i['e2'];l=np.cross(p,i['f']) # l: a lo ancho de los dedos
        dm=i['m']-i['b'] # el corazón, pegado al índice, con la yema a la misma altura
        return np.r_[(i['gap']-w)*2.,6*(1-i['na']@p),6*(1+i['nb']@p),4*(l@e1),4*(l@e2),5*np.clip(.30-e1@e2,0,None),7*(i['f']-q),wm*.10*(abs(dm@l)-sep),wm*.10*(dm@p),wm*.05*(dm@i['f']+2),(x-x0)/SG*.42]
    s=least_squares(r,np.clip(x0,LO+.1,HI-.1),bounds=(LO,HI));return s.x,info(s.x)
if __name__=='__main__':
    for w in(9.6,24.):
        for fi in(25,35,45,55,65,75):
            x,i=pinza(w,fi);f=i['f'];print(w,fi,np.round(x).astype(int).tolist(),'gap %.1f nt %.2f ni %.2f ee %.2f fi %.0f'%(i['gap'],i['na']@i['p'],-i['nb']@i['p'],i['e1']@i['e2'],np.degrees(np.arctan2(-f[2],f[1]))),'p',np.round(i['p'],2).tolist(),'c',np.round(i['c']).tolist())
            np.save('/tmp/res/pz_%d_%d.npy'%(w,fi),piel(i['T'],PA,WA));np.savez('/tmp/res/tc_%d_%d.npz'%(w,fi),c=i['c'],p=i['p'],f=i['f'],w=w)
