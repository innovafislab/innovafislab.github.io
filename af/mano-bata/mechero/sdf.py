# sdf.py : distancias con signo (mm) a las piezas del mechero, en sus ejes: y=0, su base; x, hacia la ruedecilla
import numpy as np
def cil(P,r,y0,y1,c=(0,0)):
    d=np.hypot(P[:,0]-c[0],P[:,2]-c[1])-r;h=np.maximum(y0-P[:,1],P[:,1]-y1);return np.minimum(np.maximum(d,h),0)+np.hypot(np.maximum(d,0),np.maximum(h,0))
def cilx(P,r,x0,x1,c):
    d=np.hypot(P[:,1]-c[0],P[:,2]-c[1])-r;h=np.maximum(x0-P[:,0],P[:,0]-x1);return np.minimum(np.maximum(d,h),0)+np.hypot(np.maximum(d,0),np.maximum(h,0))
def caja(P,a,b):
    a,b=np.array(a,float),np.array(b,float);q=np.abs(P-(a+b)/2)-(b-a)/2;return np.minimum(q.max(1),0)+np.linalg.norm(np.maximum(q,0),axis=1)
HB,YU=33.5,17.1
Y=lambda y:y-YU # alturas del modelo (HB+…) a las del mechero
def base(P):return np.minimum(cil(P,29.0,0,25.4),cil(P,32.6,24.7,27.3))
def rueda(P):return np.minimum(cilx(P,8.0,38.4,41.2,(Y(HB+21.0),0)),cilx(P,1.2,11,41,(Y(HB+21.0),0)))
def chimenea(P,y0=0.):
    q=P-[0,y0,0];t=Y(HB+57)+31*(.5+.5*np.clip(q[:,0]/24.2,-1,1));d=np.hypot(q[:,0],q[:,2])-24.8;h=np.maximum(Y(HB+9.3)-q[:,1],(q[:,1]-t)*.85);return np.minimum(np.maximum(d,h),0)+np.hypot(np.maximum(d,0),np.maximum(h,0))
def mechero(P):return np.minimum.reduce([base(P),rueda(P),chimenea(P)])
# la placa, con el mechero en su hueco
def placa(P):return np.minimum.reduce([caja(P,(-225,-17,36.8),(65,16.4,123.5)),caja(P,(-225,-17,-83.5),(65,16.4,-36.8)),caja(P,(-225,-17,-83.5),(-40.8,16.4,123.5))])
def tubo(P):return cilx(P,17.6,-120,20,(Y(110),0))
mesa=lambda P,y=0.:P[:,1]-y
