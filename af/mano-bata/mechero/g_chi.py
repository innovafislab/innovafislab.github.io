# g_chi.py : cómo se coge la chimenea (fría) para quitarla y ponerla
from g_base import *
def lado2(p):
    r=np.hypot(p[0],p[2]);return r-24.3,np.array([p[0],0,p[2]])/r
def todo2(V):
    return np.minimum.reduce([sdf.mechero(V),V[:,1]-26.0+np.where((np.hypot(V[:,0],V[:,2])<45),100,0)]) # y, de pie en la mesa: su borde de abajo está en y=26
if __name__=='__main__':
    best=[]
    for n in('sue','manA','resA'):
        for e in([.62,.34,.70],[.50,.34,.80]):
            for f in([-.85,-.45,0],[-.7,-.7,0],[-.95,-.2,0]):
              for h in(60,68):
                x0=PO[n].copy();x0[9:13]=(26,-2,26,10);R0,o0,g0=monta(x0,[0,0,-1],f,[2,h,0])
                g=ajusta([(1,.50,0,lado2,dict(p=[3,h,24],wp=(.25,.3,.1))),(2,.50,0,lado2,dict(p=[2,h,-24],wp=(.2,.3,.1))),(3,.50,0,lado2,dict(p=[4,h-8,-24],wp=(.06,.1,.06),wd=1.0,wn=3.))],todo2,e,R0,o0,x0,libre=((1,0),(2,0),(3,0)),mu0=(-12,2),it=60)
                best.append((float(g['inf']['cost']),n,e,f,h,g))
    best.sort(key=lambda q:q[0])
    for b in best[:8]:print(round(b[0],1),*b[1:5],b[5]['inf'])
    pickle.dump([b[5] for b in best],open('chi.pkl','wb'));fotos([b[5] for b in best[:3]],'/tmp/m/c1.png')
