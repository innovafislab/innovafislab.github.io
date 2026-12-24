# papel.py: la hoja cuadriculada con la gráfica dibujada a lápiz: ejes y puntos en azul, recta de ajuste en rojo y la ecuación escrita a mano
# Sale tex/hoja.png (color) y tex/hojah.png (relieve que deja el lápiz). Unidades: milímetros; origen, la esquina de abajo a la izquierda de la hoja
import math,sys
import numpy as np,cv2,cairocffi as cairo
R=np.random.default_rng(11);K=20;AN,AL=180,120;W,H=AN*K,AL*K
def ruido(esc,sem,oc=1):
    # ruido suave de tamaño esc (en puntos)
    r=np.random.default_rng(sem);o=np.zeros((H,W),np.float32);a=1.;t=0
    for _ in range(oc):
        n=r.random((int(H/esc)+4,int(W/esc)+4),dtype=np.float32);o+=a*cv2.resize(n,(W,H),interpolation=cv2.INTER_CUBIC);t+=a;a*=.5;esc=max(1.2,esc/2)
    return o/t
def capa():
    s=cairo.ImageSurface(cairo.FORMAT_A8,W,H);c=cairo.Context(s);c.scale(K,-K);c.translate(0,-AL);c.set_line_cap(cairo.LINE_CAP_ROUND);c.set_line_join(cairo.LINE_JOIN_ROUND);return s,c
def np_(s):s.flush();a=np.frombuffer(s.get_data(),np.uint8).reshape(H,s.get_stride())[:,:W];return a.astype(np.float32)/255
def suave(P,n=14):
    # curva que pasa por los puntos (Catmull-Rom)
    P=[np.array(p,float) for p in P];P=[2*P[0]-P[1]]+P+[2*P[-1]-P[-2]];o=[]
    for i in range(1,len(P)-2):
        a,b,c,d=P[i-1:i+3]
        for k in range(n):t=k/n;o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    o.append(P[-2]);return np.array(o)
def onda(n,amp,lon,sem):
    # temblor de la mano: suma de senos de fase al azar
    r=np.random.default_rng(sem);x=np.arange(n);o=np.zeros(n)
    for f,a in((1,1),(2.3,.5),(5.1,.22)):o+=a*np.sin(2*math.pi*f*x/lon+r.random()*6.28)
    return amp*o
def trazo(c,P,w,tem=.10,sem=0,pasa=1,cola=.35):
    # un trazo de lápiz: paso corto, grosor que cambia con la presión y algo menos al empezar y al acabar
    P=np.asarray(P,float);d=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];L=d[-1];n=max(6,int(L/.25));t=np.linspace(0,L,n);X=np.interp(t,d,P[:,0]);Y=np.interp(t,d,P[:,1])
    for q in range(pasa):
        dx=np.gradient(X);dy=np.gradient(Y);m=np.hypot(dx,dy)+1e-9;o=onda(n,tem,26/.25,sem+q*7);x=X-dy/m*o;y=Y+dx/m*o;g=w*(1+onda(n,.07,14/.25,sem+3+q));e=np.minimum(t,L-t);g=g*(1-cola*np.exp(-e/.8))
        for i in range(n-1):c.set_line_width((g[i]+g[i+1])/2);c.move_to(x[i],y[i]);c.line_to(x[i+1],y[i+1]);c.stroke()
# ---- letras, a trazos (altura de la x = 1)
LET={
'y':([[(.02,.98),(.05,.62),(.16,.38),(.36,.40),(.56,.70),(.66,1.0)],[(.66,1.02),(.58,.55),(.46,.02),(.28,-.40),(.06,-.52),(-.08,-.36),(.02,-.18)]],.80),
'=':([[(.0,.70),(.34,.74),(.72,.72)],[(.02,.38),(.36,.41),(.75,.40)]],.90),
'B':([[(.16,1.72),(.12,1.0),(.06,.30),(.04,.0)],[(-.06,1.62),(.22,1.78),(.62,1.74),(.80,1.46),(.66,1.12),(.34,.95),(.16,.92)],[(.16,.93),(.50,.96),(.88,.80),(.94,.42),(.68,.08),(.30,-.04),(-.04,.03)]],1.10),
'x':([[(.0,.80),(.13,.98),(.29,.86),(.38,.50),(.50,.12),(.66,.02),(.82,.16)],[(.80,.94),(.62,.86),(.40,.52),(.20,.12),(.02,.03)]],.96),
'+':([[(.0,.56),(.38,.58),(.78,.57)],[(.39,.96),(.38,.58),(.37,.16)]],.94),
'A':([[(-.02,.0),(.24,.78),(.50,1.72)],[(.50,1.74),(.70,1.0),(.96,.0)],[(.12,.58),(.44,.63),(.86,.60)]],1.06)}
def escribe(c,txt,x,y,h,w,sem=0,inc=.10,ang=0.):
    r=np.random.default_rng(sem);ca,sa=math.cos(ang),math.sin(ang);x0=0
    for n,ch in enumerate(txt):
        if ch==' ':x0+=.42;continue
        T,av=LET[ch];k=1+r.uniform(-.04,.04);v=r.uniform(-.035,.035);g=r.uniform(-.03,.03)
        for i,P in enumerate(T):
            Q=suave(P);u=x0+(Q[:,0]*math.cos(g)-Q[:,1]*math.sin(g))*k+inc*Q[:,1];q=(Q[:,1]*math.cos(g)+Q[:,0]*math.sin(g))*k+v;trazo(c,np.c_[x+h*(u*ca-q*sa),y+h*(u*sa+q*ca)],w,.03,sem*31+n*5+i,1,.30)
        x0+=av+.10
    return x0*h
# ---- la gráfica: ejes en (x0, y0), un cuadro = 5 mm
def grafica(X0=30,Y0=26,LX=88,LY=62):
    sa,ca=capa();sr,cr=capa()
    w=.74
    trazo(ca,[(X0-3,Y0),(X0+LX,Y0)],w,.05,1);trazo(ca,[(X0,Y0-3),(X0,Y0+LY)],w,.05,2)
    trazo(ca,suave([(X0+LX-3.2,Y0+1.9),(X0+LX-1.2,Y0+.8),(X0+LX+.3,Y0)]),w,.02,3);trazo(ca,suave([(X0+LX-3.3,Y0-1.8),(X0+LX-1.3,Y0-.7),(X0+LX+.3,Y0)]),w,.02,4)
    trazo(ca,suave([(X0-1.9,Y0+LY-3.3),(X0-.8,Y0+LY-1.3),(X0,Y0+LY+.3)]),w,.02,5);trazo(ca,suave([(X0+1.8,Y0+LY-3.2),(X0+.7,Y0+LY-1.2),(X0,Y0+LY+.3)]),w,.02,6)
    for i in range(1,6):trazo(ca,[(X0+15*i,Y0-1.3),(X0+15*i,Y0+1.3)],w*.85,.02,10+i)
    for i in range(1,4):trazo(ca,[(X0-1.3,Y0+15*i),(X0+1.3,Y0+15*i)],w*.85,.02,20+i)
    A,B=8.,.545;f=lambda x:Y0+A+B*x
    # los puntos no caen en la recta, pero su barra casi siempre la corta
    PT=[(10,-2.0,4.6),(24.5,1.9,4.4),(39,-1.3,4.7),(53.5,2.3,4.5),(68,-2.4,4.8),(81,1.2,4.4)]
    for i,(x,d,e) in enumerate(PT):
        x+=X0;y=f(x-X0)+d;trazo(ca,[(x,y-e),(x+.1,y+e)],w*.92,.03,40+i);trazo(ca,[(x-1.7,y+e),(x+1.8,y+e+.1)],w*.92,.02,50+i);trazo(ca,[(x-1.8,y-e),(x+1.6,y-e-.1)],w*.92,.02,60+i)
        for q in range(3):
            r=1.25-.40*q;t=np.linspace(0,2*math.pi*1.12,40)+q;trazo(ca,np.c_[x+r*np.cos(t),y+r*np.sin(t)],.85,.03,70+i*3+q,1,.1)
    trazo(cr,[(X0+1.2,f(1.2)),(X0+86.5,f(86.5))],.98,.02,90,2,.25)
    escribe(ca,'y = Bx + A',X0+6.5,Y0+LY-13.2,6.7,.86,5,.12,.030)
    escribe(ca,'x',X0+LX-5,Y0-8.6,5.6,.80,7,.10);escribe(ca,'y',X0-10.4,Y0+LY-5.6,5.6,.80,8,.10)
    return np_(sa),np_(sr)
def hoja():
    az,ro=grafica()
    # el lápiz solo agarra en lo alto del grano del papel; donde se aprieta, lo llena casi todo
    gr=ruido(3.0,1,2);gr=(gr-gr.min())/(gr.max()-gr.min());gf=ruido(8,2,2);pr=ruido(70,3,2)
    # hondura del grano, repartida por igual de 0 a 1
    d=gr*.62+gf*.38;d=(d-d.mean())/d.std();d=1/(1+np.exp(-1.7*d))
    def lap(m,den):
        m=cv2.GaussianBlur(m,(0,0),2.2);p=m*(1.16+(pr-.5)*.5);return np.clip((p-.80*d-.06)/.46,0,1)*np.clip(m*1.6,0,1)*den
    a,r=lap(az,.95),lap(ro,.93)
    # papel: blanco cálido, con nubes casi invisibles y fibras; la cuadrícula, impresa
    base=np.ones((H,W,3),np.float32)*np.array([.957,.949,.925],np.float32);nu=ruido(240,4,3);base*=(1+(nu[...,None]-.5)*.012);base*=(1+(gr[...,None]-.5)*.022)
    s,c=capa();c.set_line_width(.17)
    for i in range(0,AN//5+1):c.move_to(i*5,-1);c.line_to(i*5,AL+1);c.stroke()
    for i in range(0,AL//5+1):c.move_to(-1,i*5);c.line_to(AN+1,i*5);c.stroke()
    q=np_(s)*(.70+.35*gf);base=base*(1-q[...,None]*.62)+np.array([.44,.63,.80],np.float32)*q[...,None]*.62
    for m,col in((r,(.735,.055,.060)),(a,(.050,.115,.360))):base=base*(1-m[...,None])+np.array(col,np.float32)*m[...,None]
    cv2.imwrite('/home/claude/w/bl/tex/hoja.png',np.uint8(np.clip(base[...,::-1],0,1)*255));h=np.clip(.55+(gr-.5)*.30-cv2.GaussianBlur(np.maximum(az,ro),(0,0),3)*.35,0,1);cv2.imwrite('/home/claude/w/bl/tex/hojah.png',np.uint8(h*255));return base
if __name__=='__main__':
    b=hoja();v=cv2.resize(np.uint8(np.clip(b[...,::-1],0,1)*255),None,fx=.42,fy=.42,interpolation=cv2.INTER_AREA);cv2.imwrite('/tmp/res/hoja.png',v);print(v.shape)
