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
    o+=ND(x0,yt)+L(x0,yt,a-k,yt)+comp(p,a,yt)+L(a+k,yt,b-k,yt)+comp(p,b,yt)+L(b+k,yt,x1,yt)+ND(x1,yt)+T(a,yt-(20 if p==2 else 16),z[0],NA,14)+T(b,yt-(20 if p==2 else 16),z[1],None,14)
    # el hilo, con el cursor
    o+=B(x0,yb-3,x1-x0,6,GR,1,.6)+P([(xc-7,yb-14),(xc+7,yb-14),(xc,yb-3)],None,1.6,'currentColor',True)
    # auriculares entre los dos puntos
    m=172;o+=ND(m,yt)+P([(m,yt),(m,yt+13)],None,1.6)+D('M%s %sa10 10 0 0 1 20 0'%(m-10,yt+24),AZ,1.9)+R(m-13,yt+23,6,10,AZ,1.6,AZ,2)+R(m+7,yt+23,6,10,AZ,1.6,AZ,2)+P([(xc-4,yt+33),(xc-4,yt+39),(xc,yt+39),(xc,yb-14)],None,1.6)+T(m+22,yt+33,t('auriculares','headphones'),AZ,13,'start')
    o+=T(172,yg-17,t('generador','generator'),None,13)+T(xc+12,yb-7,t('cursor','slider'),None,13,'start')+T(x0+8,yb-7,t('hilo','wire'),None,13,'start')
    o+=K(x0,yb+15,xc,yb+15,'_x_',NA,0,17)+K(xc,yb+15,x1,yb+15,'_l_ − _x_',NA,0,17)
    return svg(344,174,G(o,0,14),t('Un generador alimenta dos ramas en paralelo. En una están la impedancia desconocida y la conocida; la otra es un hilo de longitud l con un cursor en la posición x. Entre las dos ramas están los auriculares.','A generator feeds two branches in parallel. One has the unknown impedance and the known one; the other is a wire of length l with a slider at the position x. The headphones are between the two branches.'))
DIB={'p%d'%p:(lambda p:lambda en:d(en,p))(p) for p in (1,2,3)}
EXP=[('pp pp1','p1',['Un puente compara una impedancia desconocida con otra conocida. En esta parte, la desconocida es una resistencia, <i>R</i><sub>x</sub>, y la conocida, <i>R</i>. La corriente alterna de un generador se reparte entre dos ramas, una con las dos impedancias y otra con un hilo conductor, sobre el que se mueve un cursor. Unos auriculares unen el cursor con el punto medio de las impedancias, y la corriente que pasa por ellos se oye como un tono.',
  'En una posición del cursor, <i>x</i>, la tensión se reparte igual en las dos ramas. Los dos extremos de los auriculares están entonces a la misma tensión, y el tono deja de oírse. De esa posición se obtiene <i>R</i><sub>x</sub>.'],
  ['A bridge compares an unknown impedance with a known one. In this part, the unknown one is a resistor, <i>R</i><sub>x</sub>, and the known one, <i>R</i>. The alternating current of a generator is shared between two branches, one with the two impedances and another with a conducting wire, along which a slider moves. A pair of headphones joins the slider to the midpoint of the impedances, and the current that flows through them is heard as a tone.',
  'At one position of the slider, <i>x</i>, the voltage is divided equally in the two branches. The two ends of the headphones are then at the same voltage, and the tone can no longer be heard. That position gives <i>R</i><sub>x</sub>.']),
 ('pp pp2','p2',['Un puente compara una impedancia desconocida con otra conocida. En esta parte, la desconocida es un condensador, <i>C</i><sub>x</sub>, y la conocida, <i>C</i>. La corriente alterna de un generador se reparte entre dos ramas, una con las dos impedancias y otra con un hilo conductor, sobre el que se mueve un cursor. Unos auriculares unen el cursor con el punto medio de las impedancias, y la corriente que pasa por ellos se oye como un tono.',
  'En una posición del cursor, <i>x</i>, la tensión se reparte igual en las dos ramas. Los dos extremos de los auriculares están entonces a la misma tensión, y el tono deja de oírse. De esa posición se obtiene <i>C</i><sub>x</sub>.'],
  ['A bridge compares an unknown impedance with a known one. In this part, the unknown one is a capacitor, <i>C</i><sub>x</sub>, and the known one, <i>C</i>. The alternating current of a generator is shared between two branches, one with the two impedances and another with a conducting wire, along which a slider moves. A pair of headphones joins the slider to the midpoint of the impedances, and the current that flows through them is heard as a tone.',
  'At one position of the slider, <i>x</i>, the voltage is divided equally in the two branches. The two ends of the headphones are then at the same voltage, and the tone can no longer be heard. That position gives <i>C</i><sub>x</sub>.']),
 ('pp pp3','p3',['Un puente compara una impedancia desconocida con otra conocida. En esta parte, la desconocida es una bobina, <i>L</i><sub>x</sub>, y la conocida, <i>L</i>. La corriente alterna de un generador se reparte entre dos ramas, una con las dos impedancias y otra con un hilo conductor, sobre el que se mueve un cursor. Unos auriculares unen el cursor con el punto medio de las impedancias, y la corriente que pasa por ellos se oye como un tono.',
  'En una posición del cursor, <i>x</i>, la tensión se reparte casi igual en las dos ramas. Los dos extremos de los auriculares están entonces casi a la misma tensión, y el tono pasa por un mínimo. No llega a desaparecer porque las bobinas también tienen algo de resistencia. De la posición del mínimo se obtiene <i>L</i><sub>x</sub>.'],
  ['A bridge compares an unknown impedance with a known one. In this part, the unknown one is a coil, <i>L</i><sub>x</sub>, and the known one, <i>L</i>. The alternating current of a generator is shared between two branches, one with the two impedances and another with a conducting wire, along which a slider moves. A pair of headphones joins the slider to the midpoint of the impedances, and the current that flows through them is heard as a tone.',
  'At one position of the slider, <i>x</i>, the voltage is divided almost equally in the two branches. The two ends of the headphones are then almost at the same voltage, and the tone goes through a minimum. It does not disappear completely because the coils also have some resistance. The position of the minimum gives <i>L</i><sub>x</sub>.'])]
