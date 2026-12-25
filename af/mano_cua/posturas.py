# posturas.py: las tres posturas de la mano, en el marco del polarizador (x, eje del disco con la escala hacia +x; y, la palanca; z): G, cogido; O, los dedos abiertos, listos para cogerlo o recién soltado; R, relajada, al llegar y al irse
import agarre as ag
from agarre import *
from afina import res2
PHI=68
def der(phi):
    a=np.radians(phi);return np.array([[1,0,0],[0,np.cos(a),np.sin(a)],[0,-np.sin(a),np.cos(a)]])@np.diag([-1.,-1,1])
xG=np.load('agarre2.npy');pG=ang(xG[6:])
def muda(p,**k):
    q={a:list(b) for a,b in p.items()}
    for n,d in k.items():
        n=n.replace('_','-');q.setdefault(n,[0,0,0])
        for i,v in enumerate(d):q[n][i]+=v
    return q
# lo que gira la muñeca lleva consigo la palma: las posturas se juntan por la palma, no por el antebrazo
def Xf(p,x=xG): # del marco del modelo (antebrazo quieto) al del disco en el espejo, con la palma donde la pone G
    A=Ro.from_rotvec(x[:3]).as_matrix();t=x[3:6]*.01;g=huesos(pG)[0];h=huesos(p)[0]
    # palma: v = Rg·u+tg en G; en p, v = Rh·u+th
    Rg,tg=g;Rh,th=h;M=A@Rg@Rh.T;return M,A@(ESC*tg)+t-M@(ESC*th)
# O: el pulgar se separa de la cara del disco y los demás dedos se estiran un poco
def busca_O(ab=.021,ab2=.013):
    JT=[('f1-1',0),('f1-1',1),('f1-1',2),('f1-2',0),('f1-3',0)];F4=[(f'f{f}-{k}',0) for f in(2,3,4,5) for k in(1,2)]
    A=Ro.from_rotvec(xG[:3]).as_matrix();t=xG[3:6]*.01;V=pon(pG,fino=False)*ESC@A.T+t;c1=V[PAD[1]].mean(0);cs={f:V[PAD[f]].mean(0) for f in(2,3,4,5)}
    def fun(d):
        p={a:list(b) for a,b in pG.items()}
        for (n,k),v in zip(JT+F4,d):p[n][k]+=v
        V=pon(p,fino=False)*ESC@A.T+t;r=list((V[PAD[1]].mean(0)-(c1+np.array([-ab,.004,.006])))/.002)
        for f in(2,3,4,5):r+=list((V[PAD[f]].mean(0)-(cs[f]+np.array([ab2*(1 if f<5 else .8),0,.004])))/np.array([.002,.006,.006]))
        r+=list(d[:5]/np.array([14,14,16,9,6.]));r+=list(d[5:]/12);return np.array(r)
    o=least_squares(fun,np.zeros(5+8));p={a:list(b) for a,b in pG.items()}
    for (n,k),v in zip(JT+F4,o.x):p[n][k]+=float(v)
    print('O: cambios',np.round(o.x,1),'coste',round(o.cost,2));return p
pO=busca_O()
# R: la mano suelta, como cuando se acerca a algo sin pensar
pR={'w':[-14,-3,0],'f2-1':[27,3,0],'f2-2':[30,0,0],'f2-3':[13,0,0],'f3-1':[33,1,0],'f3-2':[33,0,0],'f3-3':[15,0,0],'f4-1':[37,-1,0],'f4-2':[34,0,0],'f4-3':[16,0,0],'f5-1':[38,1,0],'f5-2':[32,0,0],'f5-3':[15,0,0],'f1-1':[-20,6,-18],'f1-2':[-8,0,0],'f1-3':[-10,0,0]}
POS={'G':pG,'O':pO,'R':pR};RD=der(PHI);ME=np.diag([1.,1,1])
def puesta(k):
    M,t=Xf(POS[k]);V=pon(POS[k])*ESC@M.T+t;return V@RD.T
def antebrazo(k): # matriz del marco del antebrazo (el del modelo, en metros) al del polarizador
    M,t=Xf(POS[k]);return RD@M,RD@t
if __name__=='__main__':
    from ver import *;from mira import M,disco
    DP,DQ=disco();DP=DP*np.array([-1,1,1]);DQ=DQ[:,::-1];from atlas import F2
    I=[]
    for k in 'GOR':
        V=M@puesta(k);L=[(V,F2,(.80,.60,.50)),(DP,DQ,(.30,.31,.33))];A,t=antebrazo(k);print(k,'antebrazo',np.round(A@EJ,2),'muñeca',np.round(t*1000,1));I.append(hoja(L,[(.68,.22),(1.57,.05),(0,.05),(-1.2,.3)],np.array([.03,.09,.03]),.26,480,480))
    o=Image.new('RGB',(I[0].width,480*3))
    for i,m in enumerate(I):o.paste(m,(0,480*i))
    o.save('/tmp/pos.png')
