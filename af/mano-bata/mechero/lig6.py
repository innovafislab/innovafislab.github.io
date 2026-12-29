from lig5 import *
from ver import *
def esc_luz(g,a,t,ro):
    W,d=Wluz(np.radians(a),t);W=W@Ry(np.radians(ro));pos=np.array([0,57.2,0])+d*5.5-W@ENB
    L=[(V@W.T+pos,T,c,k) for V,T,c,k in mallaE()]
    L+=[(*cil(29,29,0,25.4),(.62,.62,.62),0),(*cil(32.6,32.6,24.7,27.3),(.75,.75,.75),0),(*cil(9,9,26,54.6),(.45,.38,.30),0),(*cil(2.4,.4,56,72),(1.,.6,.2),0),(*caja([-300,-19,-300],[400,-.2,400]),(.38,.52,.66),0)];V,T=cil(8,8,0,2.8);L.append((np.stack([V[:,1]+38.4,V[:,0]+37.4,V[:,2]],1),T,(.55,.50,.42),0))
    R=W@g['R'];o=W@g['o']+pos;return L,dict(X=g['X'],R=R,o=o)
def esc_mesa(g,ya):
    W=Ry(np.radians(ya))@Rx(np.pi/2);pos=np.array([0,6.0,0])-W@np.array([0,38,0]);L=[(V@W.T+pos,T,c,k) for V,T,c,k in mallaE()]+[(*caja([-300,-19,-300],[400,-.2,400]),(.38,.52,.66),0)];return L,dict(X=g['X'],R=W@g['R'],o=W@g['o']+pos)
def con(L,h,th,el):
    e=np.array([np.cos(np.radians(th))*np.cos(np.radians(el)),np.sin(np.radians(el)),np.sin(np.radians(th))*np.cos(np.radians(el))]);X=h['X'].copy();m=mun(h['R'][None],e)[0];X[21:23]=m;return Esc(L+cuerpos(dict(X=X,R=h['R'],o=h['o'])))
if __name__=='__main__':
    I=[]
    for gi,l,m in((5,(-40,1.57,-60,15,24),(-90,55,26)),(18,(-30,1.3,-60,25,24),(-80,55,26)),(28,(-30,1.5,-75,30,24),(-80,55,26)),(25,(-30,1.65,-75,25,24),(-90,55,26))):
        g=G[gi];E=con(*esc_luz(g,*l[:3]),*l[3:]);I.append(E.foto([0,250,560],[45,45,0],26,480,380));I.append(E.foto([420,140,-160],[30,45,-10],26,480,380))
        E=con(*esc_mesa(g,m[0]),*m[1:]);I.append(E.foto([0,250,560],[25,30,20],26,480,380));I.append(E.foto([-330,60,200],[20,30,10],26,480,380))
    pega(I,4,'/tmp/m/v2.png')
