# forma.py: la forma del gato, como distancia a su superficie (cm). x, a la derecha de quien lo mira; y, arriba; z, hacia quien lo mira. El origen, entre los dos ojos
import numpy as np
def smin(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
def smax(a,b,k):return -smin(-a,-b,k)
def elip(p,c,r,giro=None):
    q=p-np.asarray(c,np.float32)
    if giro is not None:q=q@np.asarray(giro,np.float32)
    r=np.asarray(r,np.float32);k0=np.linalg.norm(q/r,axis=-1);k1=np.linalg.norm(q/(r*r),axis=-1)+1e-9;return k0*(k0-1)/k1
def cono(p,a,b,ra,rb):
    a=np.asarray(a,np.float32);b=np.asarray(b,np.float32);d=b-a;t=np.clip(((p-a)@d)/(d@d),0,1);return np.linalg.norm(p-a-t[...,None]*d,axis=-1)-(ra+(rb-ra)*t)
def rot(ax,an):
    c,s=np.cos(an),np.sin(an);return np.array({'x':[[1,0,0],[0,c,-s],[0,s,c]],'y':[[c,0,s],[0,1,0],[-s,0,c]],'z':[[c,-s,0],[s,c,0],[0,0,1]]}[ax],np.float32)
# ojos: centro, radio y eje de la mirada (algo hacia fuera)
OJ=np.array([2.03,.0,-1.28],np.float32);RO=1.18;EJ=np.array([.17,.02,1.],np.float32);EJ/=np.linalg.norm(EJ)
E1=np.cross([0,1,0],EJ);E1/=np.linalg.norm(E1);E2=np.cross(EJ,E1) # a lo ancho (hacia fuera) y a lo alto del ojo
GI=np.radians(17) # el rabillo de fuera, más alto
def hueco(p): # la abertura de los párpados, en el plano del ojo: negativo, dentro
    q=p-OJ;u=q@E1;v=q@E2;c,s=np.cos(GI),np.sin(GI);a=u*c+v*s;b=-u*s+v*c
    up=np.where(b>0,.90,.82);d=np.sqrt((a/1.03)**2+(b/up)**2)-1. # casi redondo
    l=np.maximum(np.abs(b+.22+.10*(a+.9))-.22*(a+1.40)/.5,-(a+1.40))  # y el lagrimal, en punta
    return np.where(a<-.55,np.minimum(d,np.maximum(l,a+.5)),d),q@EJ
def cabeza(p):
    p=p.copy();p[...,0]=np.abs(p[...,0])
    d=elip(p,(0,.55,-4.5),(3.55,3.45,4.3))                              # cráneo
    d=smin(d,elip(p,(2.35,-1.35,-3.0),(1.80,2.05,2.3)),1.0)             # carrillos
    d=smin(d,elip(p,(1.90,1.32,-1.80),(1.50,.82,1.15)),.9)              # cejas
    d=smin(d,cono(p,(0,1.4,-1.75),(0,-1.55,.85),1.05,.84),.9)          # puente de la nariz
    d=smin(d,elip(p,(0,-2.7,-1.0),(1.9,1.35,2.5)),.9)                    # quijada
    d=smin(d,elip(p,(.76,-2.72,.80),(.98,.80,1.02)),.50)              # belfos
    d=smin(d,elip(p,(0,-3.62,.35),(.80,.60,.85)),.35)                   # barbilla
    # párpados: un casquete que abraza el ojo, con su abertura
    o=p-OJ;ro=np.linalg.norm(o,axis=-1);d=smin(d,ro-(RO+.15),.75);h,t=hueco(p);d=np.maximum(d,-np.maximum(h*.9,.22-t))
    # la boca: del tabique hacia abajo y a los lados
    yb=-3.14-.30*np.sin(np.clip(p[...,0]/1.35,0,1)*np.pi*.62);s=np.where(p[...,0]<1.4,np.abs(p[...,1]-yb),9)
    s=np.minimum(s,np.where((p[...,1]<-2.5)&(p[...,1]>-3.17),p[...,0],9));d=smax(d,.10-np.sqrt(s*s+np.maximum(0,-d-.16)**2)*1.,.08)
    return d
def cuerpo(p):
    p=p.copy();p[...,0]=np.abs(p[...,0])
    d=cono(p,(0,-1.5,-5.0),(0,-9.5,-6.2),3.3,4.5)                        # cuello
    d=smin(d,elip(p,(0,-13.2,-6.3),(5.1,7.0,5.0)),2.0)                   # pecho
    d=smin(d,elip(p,(3.0,-12.8,-5.6),(2.5,4.4,3.0)),1.5)                 # hombros
    d=smin(d,elip(p,(0,-19,-12.),(6.2,7.5,8.0)),2.5)                     # vientre y lomo
    d=smin(d,elip(p,(5.2,-21.8,-9.2),(3.3,4.7,6.0)),1.0)                 # muslos
    d=smin(d,cono(p,(2.35,-13.5,-4.2),(1.95,-24.0,-2.9),2.0,1.28),.9)    # patas de delante
    d=smin(d,elip(p,(1.95,-25.0,-1.8),(1.50,1.05,2.15)),.5)              # y sus pies
    d=smin(d,elip(p,(5.0,-25.2,-4.4),(1.55,.95,2.9)),.5)                 # los de atrás
    return np.maximum(d,-26.0-p[...,1])
def todo(p):return smin(cabeza(p),cuerpo(p),1.3)
# nariz: una almohadilla en triángulo, con sus dos agujeros
NZ=np.array([0,-2.14,1.66],np.float32);KN=1.24
def nariz(p):
    q=(p-NZ)/KN;x=np.abs(q[...,0]);y=q[...,1];z=q[...,2];an=.20+.46*np.clip((y+.42)/.72,0,1);d=np.maximum(np.maximum(x-an,y-.33+.10*(x/.6)**2),-y-.50);d=smax(d,z-(.16-.62*np.clip(y,-.2,.5)*.6-.50*x*x),.14);d=smax(d,-z-.60,.1)
    ag=np.sqrt(((x-.34)/.19)**2+((y+.10+.35*(x-.34))/.115)**2)-1;d=smax(d,-np.maximum(ag*.12,-z-.30),.05);d=smax(d,.030-np.sqrt(x*x+np.maximum(0,z*-1-.02)**2)*1.,.05);return d
# orejas: lámina cóncava. u, de un borde a otro (−1, el de dentro); v, de la base a la punta. Devuelve el punto (oreja derecha, x > 0)
def oreja(u,v):
    a=np.array([1.30,2.70,-3.7]);b=np.array([4.45,1.15,-4.5]);t=np.array([4.15,6.45,-4.0]) # base de dentro, base de fuera y punta
    an=np.clip(1-v,0,1)**.74*(1+.52*v);ce=a*.5+b*.5+(t-(a+b)/2)*v[...,None];w=(b-a)/2;cu=np.sin(np.pi*v)
    p=ce+w*(u*an)[...,None];p[...,0]+=.42*cu*(u+1)/2*an+.10*cu;p[...,1]+=.30*cu*(1-u)/2*an
    ho=(1-v**1.8)*(1-np.abs(u)**2.2);p[...,2]-=1.70*ho;p[...,2]+=.25*(1-v)*np.abs(u)**4;return p
# el borde de los párpados, como una línea cerrada: puntos del ojo derecho y su normal hacia fuera
def borde(n=240):
    L=[]
    for k in range(n):
        f=2*np.pi*k/n;r=np.linspace(.3,1.7,700);P=OJ+(np.cos(f)*r)[:,None]*E1+(np.sin(f)*r)[:,None]*E2;h=hueco(P+EJ)[0];i=np.argmax(h>0);L.append(r[i]*np.array([np.cos(f),np.sin(f)]))
    L=np.array(L);R=RO+.055;rr=np.minimum(np.linalg.norm(L,axis=1),R*.985);z=np.sqrt(R*R-rr*rr);return (OJ+L[:,:1]*E1+L[:,1:]*E2+z[:,None]*EJ).astype(np.float32)
