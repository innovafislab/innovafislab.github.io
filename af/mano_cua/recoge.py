# recoge.py: cómo se mete la mano bajo el disco sin atravesar ni la mesa ni el disco: la mano entra a ras de mesa, con el giro que tendrá al final, y el disco se va levantando apoyado en los dedos
from prt import *
from disco import sdf
from scipy.spatial.transform import Rotation as Ro
c=np.load('cajas.npz');M=(M2@M1).tocsr();VG,VO=M@c['G'],M@c['O'];psi=2.845;fi=np.radians(68);px,pz=.055,.135
import atlas
wf=np.asarray(M@atlas.WM);pul=wf[:,[atlas.NOM.index(n) for n in('f1-1','f1-2','f1-3')]].sum(1)
ph=M@(wfa:=None) if False else None
# el mismo reparto en el tiempo que en la página: cada dedo se cierra un poco después que el anterior
wF=np.stack([atlas.WM[:,[atlas.NOM.index(f'f{f}-{k}') for k in(1,2,3)]].sum(1) for f in range(1,6)],1);fa=M@(wF@np.array([.10,.0,.22,.45,.75])+(1-wF.sum(1))*.30)
def pose(u):K=u-1;f=.34;m=np.clip(K*(1+f)-fa*f,0,1);m=(m*m*(3-2*m))[:,None];return VO*(1-m)+VG*m
Ry=Ro.from_euler('y',psi).as_matrix();Rz=Ro.from_euler('z',np.pi/2).as_matrix();R0=Ry@Rz;g=np.array([0,np.sin(fi),np.cos(fi)]);w=R0@g;up=np.array([0,1.,0]);aj=np.cross(w,up)
yc=lambda t:max(.1112*np.sin(t)+.0050*np.cos(t),.044*np.sin(t)+.0060*np.cos(t))+.0004 # se apoya en el aro y, enseguida, en la punta del vástago
def X(t):return Ro.from_rotvec(aj*t).as_matrix()@R0,np.array([px,yc(t),pz])
# inclinación final: la justa para que quepan los dedos
lo,hi=0,np.radians(30)
for _ in range(40):
    m=(lo+hi)/2;R,p=X(m);y=(VG@R.T+p)[:,1].min()
    if y>.0012:hi=m
    else:lo=m
t1=hi;R1,p1=X(t1);print('inclinación final %.2f grados'%np.degrees(t1));D=~(pul>.5)
def disco_en(P,t,sel):R,p=X(t);return sdf((P[sel]-p)@R).min()
def ss(a,b,x):x=np.clip((x-a)/(b-a),0,1);return x*x*(3-2*x)
fil=[]
for k in np.linspace(0,1,21):
    rho=.044*(1-ss(0,.72,k));u=1+ss(.46,1.,k);V=pose(u)@R1.T+p1+w*rho;dy=.0012-V[:,1].min();V[:,1]+=dy
    a,b=0,np.radians(30);
    if disco_en(V,0,D)>-.0003:t=0
    else:
        for _ in range(30):
            m=(a+b)/2
            if disco_en(V,m,D)>-.0003:b=m
            else:a=m
        t=b
    fil.append((k,rho*1000,u,dy*1000,np.degrees(t),disco_en(V,t,~D)*1000));print('k %.2f  fuera %.1f mm  u %.2f  sube %.1f mm  inclina %.2f°  pulgar a %.1f mm'%fil[-1])
np.save('recoge.npy',np.array(fil));print('t1',t1)
