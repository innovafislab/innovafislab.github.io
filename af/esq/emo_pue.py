# Puente de corriente alterna: las dos ramas, el cursor y los auriculares
from esq import *
CAR='emo-puente-rlc'
def comp(q,x,y):
    if q==1:return RE(x,y)
    if q==2:return CN(x,y)
    return BO(x-20,y,x+20,4)
def d(en,p):
    t=lambda a,b:b if en else a;o='';x0,x1,yt,yb,yg=40,304,62,122,18;xc=186;L1={1:22,2:4,3:20}[p];z={1:('_R_~{x}','_R_'),2:('_C_~{x}','_C_'),3:('_L_~{x}','_L_')}[p]
    # generador, arriba
    o+=P([(x0,yb),(x0,yg),(159.5,yg)])+AC(172,yg)+P([(184.5,yg),(x1,yg),(x1,yb)])
    # rama de las impedancias
    a,b=106,238;k=18 if p==1 else 4 if p==2 else 20
    o+=ND(x0,yt)+L(x0,yt,a-k,yt)+comp(p,a,yt)+L(a+k,yt,b-k,yt)+comp(p,b,yt)+L(b+k,yt,x1,yt)+ND(x1,yt)+T(a,yt-16,z[0],NA,14)+T(b,yt-16,z[1],None,14)
    # el hilo, con el cursor
    o+=B(x0,yb-3,x1-x0,6,GR,1,.6)+P([(xc-7,yb-14),(xc+7,yb-14),(xc,yb-3)],None,1.6,'currentColor',True)
    # auriculares entre los dos puntos
    m=172;o+=ND(m,yt)+P([(m,yt),(m,yt+13)],None,1.6)+D('M%s %sa10 10 0 0 1 20 0'%(m-10,yt+24),AZ,1.9)+R(m-13,yt+23,6,10,AZ,1.6,AZ,2)+R(m+7,yt+23,6,10,AZ,1.6,AZ,2)+P([(xc-4,yt+33),(xc-4,yt+39),(xc,yt+39),(xc,yb-14)],None,1.6)+T(m+22,yt+33,t('auriculares','headphones'),AZ,13,'start')
    o+=K(x0,yb+15,xc,yb+15,'_x_',NA,0,17)+K(xc,yb+15,x1,yb+15,'_l_ − _x_',NA,0,17)
    return svg(344,160,o,t('Un generador alimenta dos ramas en paralelo. En una están la impedancia desconocida y la conocida; la otra es un hilo de longitud l con un cursor en la posición x. Entre las dos ramas están los auriculares.','A generator feeds two branches in parallel. One has the unknown impedance and the known one; the other is a wire of length l with a slider at the position x. The headphones are between the two branches.'))
DIB={'p%d'%p:(lambda p:lambda en:d(en,p))(p) for p in (1,2,3)}
A='El puente compara una impedancia desconocida con otra conocida. La corriente alterna se reparte entre dos ramas, la de las dos impedancias y la de un hilo conductor con un cursor. Hay una posición del cursor, <i>x</i>, en la que la tensión se reparte igual en las dos ramas. Entonces los extremos de los auriculares están a la misma tensión, por ellos no pasa corriente y el tono deja de oírse. El puente está en equilibrio.'
B_='The bridge compares an unknown impedance with a known one. The alternating current is shared between two branches, that of the two impedances and that of a conducting wire with a slider. There is a position of the slider, <i>x</i>, at which the voltage is shared equally in the two branches. The ends of the headphones are then at the same voltage, no current flows through them and the tone is no longer heard. The bridge is balanced.'
EXP=[('pp pp%d'%i,'p%d'%i,[A],[B_]) for i in (1,2,3)]
