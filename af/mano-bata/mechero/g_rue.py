# g_rue.py : cómo se coge la ruedecilla de la mecha, con el mechero en su hueco de la placa: el pulgar por delante y el índice por detrás
from g_base import *
YR=37.4;XR=39.8
def bor(p): # el canto de la ruedecilla
    q=np.array([p[1]-YR,p[2]]);r=np.hypot(*q);return np.hypot(max(r-8.,0),max(abs(p[0]-XR)-1.4,0)) if r>8 or abs(p[0]-XR)>1.4 else r-8.,np.array([0,q[0]/r,q[1]/r])
def todo4(V):
    d=np.minimum.reduce([sdf.mechero(V),sdf.placa(V),sdf.tubo(V)]);return np.where(V[:,0]>62,np.minimum(d,V[:,1]+17),d)
if __name__=='__main__':
    best=[]
    for n in('cla','dic','res','claA'):
        for e in([.62,.34,.70],[.50,.34,.80],[.78,.36,.50]):
            for f in([-.7,-.7,0],[-.9,-.4,0],[-.5,-.85,0]):
                x0=PO[n].copy();x0[9:13]=(50,-2,70,34);R0,o0,g0=monta(x0,[0,0,-1],f,[XR,YR,0])
                g=ajusta([(1,.62,0,bor,dict(p=[XR,YR+1,8],wp=(.6,.3,.1))),(2,.62,0,bor,dict(p=[XR,YR+1,-8],wp=(.6,.3,.1)))],todo4,e,R0,o0,x0,libre=((1,0),(2,0)),mu0=(-14,2),it=60)
                best.append((float(g['inf']['cost']),n,e,f,g))
    best.sort(key=lambda q:q[0])
    for b in best[:8]:print(round(b[0],1),*b[1:4],b[4]['inf'])
    pickle.dump([b[4] for b in best],open('rue.pkl','wb'));fotos([b[4] for b in best[:3]],'/tmp/m/r1.png')
