# mira.py mov.json escena.json salida t1,t2… [x,y,z del centro] [radio] : fotos en Python de un instante, desde cuatro lados
import sys,json;from choque import *;from ver import Esc,pega
def escena(F,R,G,t,cosas=True):
    MB=mat(R['M']['GBQ']);MG=mat(R['M']['GEN']);x,qo,b,c,gp,gq,ru,tv=F[min(len(F)-1,int(round(t*60)))];b,c,gp=[np.array(v)*1000 for v in(b,c,gp)];Rg=RO.from_quat(gq).as_matrix();L=[]
    co={'otro':(.25,.27,.30),'motor':(.20,.22,.45),'medidor':(.2,.22,.35),'oscil':(.85,.84,.80),'balanza':(.72,.73,.75),'crono':(.9,.6,.2),'freno':(.6,.6,.6)}
    for k in co:
        for V,T,i,tr in G.get(k,[]):
            z=V[T].mean(1);z=(z[:,1]<330)&(z[:,0]>-330)&(z[:,0]<520)&(z[:,2]>-190)&(z[:,2]<520)&(np.ptp(V[T][...,0],axis=1)<400)
            if z.any():L.append((V,T[z],co[k],.3 if tr else 0))
    L.append((np.array([[-400,0,-300],[-400,0,600],[700,0,600],[700,0,-300]],float),np.array([[0,1,2],[0,2,3]]),(.38,.52,.66),0))
    f=lambda V,M:(V/1000-M[:3,3])@M[:3,:3]*1000
    for V,T,i,tr in G['mechero']:L.append((f(V,MB)+b,T,(.62,.62,.60),.35 if tr else 0))
    for V,T,i,tr in G['chimenea']:L.append((f(V,MB)+b+c,T,(.7,.85,.9),.35))
    for V,T,i,tr in G['encendedor']:L.append((f(V,MG)@Rg.T+gp,T,(.9,.75,.15),0))
    if x is not None:
        X=np.zeros(24);X[:23]=x;L+=cuerpos_(X,RO.from_quat(qo[:4]).as_matrix(),np.array(qo[4:])*1000)
    return L,b,gp
def cuerpos_(X,R,o):
    V=piel(X)@R.T+o;e,Rb=brazo(X,R);return [(V,TQ,(.86,.66,.54),0),(S0.reshape(-1,3)@Rb.T+o,TS,(.80,.82,.84),0),(C0.reshape(-1,3)@(R@RMU(X[21:24])).T+o,TC,(.35,.36,.40),0)]
if __name__=='__main__':
    F=json.load(open(sys.argv[1]));R,G=carga(sys.argv[2]);I=[];r=float(sys.argv[6]) if len(sys.argv)>6 else 200
    for t in map(float,sys.argv[4].split(',')):
        L,b,gp=escena(F,R,G,t);a=np.array(list(map(float,sys.argv[5].split(',')))) if len(sys.argv)>5 and sys.argv[5]!='-' else b+[0,40,0];E=Esc(L)
        for d in((0,.45,1),(1,.12,.25),(-.55,.25,1),(.1,.25,-1)):
            d=np.array(d,float);d/=np.linalg.norm(d);I.append(E.foto(a+d*r*3.2,a,24,460,400))
    pega(I,4,sys.argv[3])
