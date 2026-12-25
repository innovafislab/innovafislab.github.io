# mapa.py: la posición, la normal y los dedos de cada punto del mapa de la piel (2048), y las coordenadas de cada articulación
import numpy as np,ctypes,sys
H_='/home/claude/w/hand/';L=ctypes.CDLL(H_+'lib.so');fp=ctypes.POINTER(ctypes.c_float);ip=ctypes.POINTER(ctypes.c_int);bp=ctypes.POINTER(ctypes.c_uint8)
F=lambda a:a.ctypes.data_as(fp);I=lambda a:a.ctypes.data_as(ip);U8=lambda a:a.ctypes.data_as(bp)
def ruido(p,l,oc=1,g=.5,s=0):
    p=np.ascontiguousarray(p,np.float32);o=np.empty(len(p),np.float32);L.ruido(F(p),len(p),ctypes.c_float(l),oc,ctypes.c_float(g),s,F(o));return o
def celdas(p,l,s=0,jit=.95):
    p=np.ascontiguousarray(p/np.float32(l),np.float32);a,b,c=[np.empty(len(p),np.float32) for _ in range(3)];L.celdas(F(p),len(p),s,ctypes.c_float(jit),F(a),F(b),F(c));return a,b,c
def mapa(R=2048):
    z=np.load(H_+'alta.npz');P,N,Q,UV,Fi=z['P'],z['N'],z['Q'],z['UV'],z['F'];A=np.ascontiguousarray(np.concatenate([P,N,Fi],1),np.float32);T=np.ascontiguousarray(np.concatenate([Q[:,[0,1,2]],Q[:,[0,2,3]]]),np.int32);uv=np.concatenate([UV[:,[0,1,2]],UV[:,[0,2,3]]]).astype(np.float32).copy();uv[...,0]*=R;uv[...,1]=(1-uv[...,1])*R;uv=np.ascontiguousarray(uv)
    M=np.zeros((R,R,11),np.float32);C=np.zeros((R,R),np.uint8);L.volca(I(T),F(uv),len(T),F(A),11,R,R,F(M),U8(C));C0=C.copy();L.orilla(F(M),U8(C),11,R,R,6);return M,C>0,C0>0
j=np.load(H_+'jaula.npz');Hj,Ej,Bj,DOR=j['H'],j['E'],list(j['B']),j['DOR'];u=lambda v:v/np.linalg.norm(v)
def hue(f,k):i=Bj.index('finger%d-%d.R'%(f,k));return Hj[i],Ej[i]
ART={} # (dedo, articulación 1..3): centro, eje (bisectriz), dorso, lado
for f in range(1,6):
    d=[u(hue(f,k)[1]-hue(f,k)[0]) for k in(1,2,3)]
    if f==1:prev=u(hue(1,1)[0]-Hj[Bj.index('wrist.R')])
    else:prev=u(hue(f,1)[0]-Hj[Bj.index('metacarpal%d.R'%(f-1))])
    for k in(1,2,3):
        a=u((prev if k==1 else d[k-2])+d[k-1]);D=DOR[f-1];D=u(D-(D@a)*a);ART[(f,k)]=(hue(f,k)[0],a,D,np.cross(a,D))
    a=d[2];D=u(DOR[f-1]-(DOR[f-1]@a)*a);ART[(f,4)]=(hue(f,3)[1],a,D,np.cross(a,D))
def coo(p,f,k):
    # s: mm a lo largo del dedo desde la articulación; a: ángulo desde el dorso (rad, con signo); r: distancia al eje
    c,a,D,S=ART[(f,k)];q=p-c.astype(np.float32);s=q@a.astype(np.float32);x=q@S.astype(np.float32);y=q@D.astype(np.float32);return s,np.arctan2(x,y),np.hypot(x,y)
if __name__=='__main__':
    M,C,C0=mapa();print(M.shape,C.mean(),C0.mean());P=M[C0][:,:3]
    for f in range(1,6):print(f,[np.round(ART[(f,k)][0],1).tolist() for k in(1,2,3,4)])
