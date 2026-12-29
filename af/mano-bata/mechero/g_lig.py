# g_lig.py : cómo se coge el encendedor: el pulgar en el pulsador; el índice, el corazón y el anular, en el canto de enfrente. En los ejes del encendedor: y, a lo largo (arriba, la llama); x, hacia la ruedecilla. Tumbado en la mesa, z mira hacia abajo
from g_base import *
def enc(P):return np.minimum.reduce([sdf.caja(P,(-12.2,0.3,-5.7),(12.2,62,5.7)),sdf.caja(P,(-11.4,60,-5.4),(.7,75.4,5.4)),sdf.cilx(P[:,[2,1,0]],4.0,-4.4,4.4,(70,4.4)),sdf.caja(P,(6.2,63,-4.2),(12.6,66.4,4.2))])
def bot(p):# el pulsador y la ruedecilla: un canto redondo alrededor de (4.6,66)
    q=np.array([p[0]-3.6,p[1]-65.0]);r=np.hypot(*q);return r-8.2,np.array([q[0]/r,q[1]/r,0])
def can(p):return -p[0]-12.2,np.array([-1.,0,0])
def todo3(V):return np.minimum(enc(V),6.3-V[:,2])
def mallaE():
    L=[(*caja([-12.2,0,-5.7],[12.2,56,5.7]),(.92,.74,.10),0),(*caja([-12.1,55.5,-5.6],[12.1,62,5.6]),(.1,.1,.1),0),(*caja([-11.5,61,-5.4],[.7,75.5,5.4]),(.75,.75,.75),0),(*caja([6.2,63,-4.2],[12.6,66.4,4.2]),(.12,.12,.12),0)];V,T=cil(4,4,-4,4);L.append((np.stack([V[:,0]+4.4,V[:,2]+70,V[:,1]],1),T,(.4,.4,.4),0));return L
def fotosE(L,sale,W=420,H=340,mesa=True):
    I=[]
    for g in L:
        M=mallaE()+cuerpos(g)+([(*caja([-300,-300,6.3],[300,300,8]),(.38,.52,.66),0)] if mesa else [])
        E=Esc(M)
        for e,a in(([260,40,-260],[0,45,-10]),([60,330,-200],[0,45,-10]),([-260,60,-200],[0,45,-10])):I.append(E.foto(e,a,26,W,H,up=(0,0,-1)))
    pega(I,3,sale)
if __name__=='__main__':
    # la mesa: arriba es −z; el que coge está hacia +x (de frente), y la llama queda a la izquierda (+y)
    best=[]
    for n in('resA','res','manA','sue'):
        for e in([.80,-.45,-.40],[.86,-.10,-.46],[.70,-.62,-.36]):
            for f in([-.2,.3,.93],[-.2,.0,.95],[-.45,.25,.85]):
                x0=PO[n].copy();x0[9:13]=(38,-2,30,12);R0,o0,g0=monta(x0,[-1,-.25,0],f,[0,60,0])
                g=ajusta([(1,.55,0,bot,dict(p=[11,69,-1],wp=(.1,.25,.25),wn=3.5)),(2,.52,0,can,dict(p=[-12,50,1],wp=(.1,.2,.25))),(3,.52,0,can,dict(p=[-12,33,1],wp=(.1,.12,.25),wd=1.4,wn=3.5)),(4,.52,0,can,dict(p=[-12,17,1],wp=(.1,.06,.2),wd=.9,wn=2))],todo3,e,R0,o0,x0,libre=((1,0),(2,0),(3,0),(4,0)),mu0=(-14,2),it=60)
                best.append((float(g['inf']['cost']),n,e,f,g))
    best.sort(key=lambda q:q[0])
    for b in best[:8]:print(round(b[0],1),*b[1:4],b[4]['inf'])
    pickle.dump([b[4] for b in best],open('lig.pkl','wb'));fotosE([b[4] for b in best[:3]],'/tmp/m/l1.png')
