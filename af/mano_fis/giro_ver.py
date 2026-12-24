# ¿caben las manos entre la rueda y las varillas? Para cada postura y cada inclinación del antebrazo (fi: cuánto baja el codo), lo que falta o sobra (mm) hasta la varilla de la izquierda, a la rueda y al hilo
from giro import *
import pickle
def malla(q,x):
    P=resto(pose(x),q['nat']);G=fk(P);return skinV(G,np.arange(len(V0)))
def mide(f,mu=(-14,-10,0),dx=.0464,ZV=-.0237,ver=True):
    q=pickle.load(open(f,'rb'));W=fk({'wrist.R':mu})['wrist.R'];RW=W[:3,:3];wr=B['wrist.R']['h'];c=ap(W,q['c']);e=RW@q['e'];o=[]
    z1=N(Ee-(Ee@e)*e);y1=np.cross(z1,e)
    for k in('k0','a','b','ab'):
        S=(RW@malla(q,q['r'][k]).T).T+W[:3,3]-c;o.append(np.stack([S@e,S@y1,S@z1],1)*.1)
    S=np.concatenate(o[:3]);r=[]
    for s in(1,-1): # y1 puede salir hacia abajo
        pass
    # el pulgar, abajo o delante; el índice, arriba: y1 tiene que apuntar hacia el índice
    G=fk(resto(pose(q['r']['k0']),q['nat']));pi=((RW@(yema(G,2)[0]))+W[:3,3]-c)
    sg=1 if (pi@y1)>0 else -1
    for fi in range(-50,81,10):
        t=np.radians(fi);y=S[:,1]*sg;z=S[:,2];Y=y*np.cos(t)-z*np.sin(t);Z=z*np.cos(t)+y*np.sin(t);X=S[:,0]
        d=np.hypot(X-dx,Z-ZV)-.006;d2=np.hypot(X-.0926,Z-ZV)-.006
        # la rueda: x < -(.0695-.0158), radio .066; el hilo: x=-.0245, vertical, hacia arriba
        rw=np.where(X<-.0537,.066-np.hypot(Y,Z),-1).max();hi=np.hypot(X+.0245,Z-.003)[Y>0].min() if (Y>0).any() else 9
        r.append((fi,d.min()*1000,d2.min()*1000,rw*1000,hi*1000,Y.min()*1000,Y.max()*1000,Z.min()*1000))
    if ver:
        print(f,'e·Ee',round(e@Ee,2),'signo',sg);print('  fi | varilla izq | dcha | rueda | hilo | abajo arriba atrás');[print('  %4d'%v[0],*['%7.1f'%u for u in v[1:]]) for v in r]
    return r
if __name__=='__main__':
    MU=tuple(float(v) for v in sys.argv[1].split(","))
    for f in sys.argv[2:]:mide(f,MU)
