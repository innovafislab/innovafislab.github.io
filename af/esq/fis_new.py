# Leyes de Newton: un carrito del que tiran unas pesas, y una puerta a una distancia s
from esq import *
CAR='fis-new'
def d(en,p):
    t=lambda a,b:b if en else a;o='';Y=112
    o+=B(12,Y,252,7,GR,2,.5)+''.join(L(20+12*i,Y+7,20+12*i,Y+(12 if i%5 else 15),GR,1) for i in range(21))
    # carrito, con su pantalla
    o+=R(40,Y-31,62,20,AZ,1.8,'rgba(63,134,201,.22)',3)+C(54,Y-6,6,None,1.8)+C(88,Y-6,6,None,1.8)+B(43,Y-57,9,26,'currentColor',1)+T(77,Y-18,'_m_~{2}',None,13)
    # hilo, polea y pesas
    o+=L(102,Y-20,272,Y-20,None,1.3)+C(272,Y-11,9,None,1.8)+Bc(272,Y-11,1.8,'currentColor')+L(262,Y+2,270,Y-6,None,1.6)+L(281,Y-11,281,Y+22,None,1.3)+B(271,Y+22,20,22,NA,2,.85)+T(298,Y+38,'_m_~{1}',NA,13,'start')
    o+=F(308,Y-4,308,Y+20,NA,2,7)
    # puerta
    x=196;o+=P([(x-10,Y-62),(x-10,Y-72),(x+10,Y-72),(x+10,Y-32)],None,1.9)+L(x-10,Y-62,x-10,Y-32,None,1.9)+Bc(x,Y-42,2.6,RO)+T(x+18,Y-60,t('puerta','gate'),None,13,'start')
    o+=T(58,Y-44,t('pantalla','flag'),None,13,'start')
    o+=K(47.5,22,x,22,'_s_',NA,0,-6)+L(47.5,28,47.5,Y-60,NA,1,'2 3')+L(x,28,x,Y-75,NA,1,'2 3')
    o+=F(110,Y-9,146,Y-9,AZ,2.2,8)
    if p==2:o+=T(154,Y-4,'_v_',AZ,13)
    else:o+=T(154,Y-4,'_a_',AZ,13)
    return svg(344,160,o,t('Un carrito con una pantalla, sobre un carril, unido por un hilo que pasa por una polea a unas pesas que cuelgan. A una distancia s de la pantalla hay una puerta fotoeléctrica.','A cart with a flag, on a track, joined by a thread over a pulley to some hanging weights. At a distance s from the flag there is a light gate.'))
DIB={'p1':lambda en:d(en,1),'p2':lambda en:d(en,2)}
A='Un carrito se mueve casi sin rozamiento sobre un carril horizontal, unido por un hilo y una polea a unas pesas que cuelgan. El peso de las pesas es la única fuerza que acelera el conjunto y es constante, así que, por la segunda ley de Newton, también lo es la aceleración, <i>a</i>. El movimiento es uniformemente acelerado.'
B_='A cart moves with hardly any friction on a horizontal track, joined by a thread and a pulley to some hanging weights. The weight of the latter is the only force that accelerates the whole set and it is constant, so, by Newton’s second law, the acceleration, <i>a</i>, is constant too. The motion is uniformly accelerated.'
EXP=[('p1','p1',[A,'El carrito lleva una pantalla, que corta el haz de una puerta fotoeléctrica situada a una distancia <i>s</i>, y el cronómetro da el tiempo que ha tardado en llegar. Midiéndolo con varias distancias se obtienen <i>a</i> y la aceleración de la gravedad, <i>g</i>.'],
 [B_,'The cart carries a flag, which cuts the beam of a light gate placed at a distance <i>s</i>, and the timer gives the time it has taken to arrive. Measuring it with several distances gives <i>a</i> and the acceleration due to gravity, <i>g</i>.']),
 ('p2','p2',[A,'El carrito lleva una pantalla, que corta el haz de una puerta fotoeléctrica situada a una distancia <i>s</i>. El cronómetro da el tiempo que ha tardado en llegar y el que tarda en cruzar el haz, con el que se calcula su velocidad en ese punto, <i>v</i>. Midiéndolos con varias distancias se obtienen <i>a</i> y la aceleración de la gravedad, <i>g</i>.'],
 [B_,'The cart carries a flag, which cuts the beam of a light gate placed at a distance <i>s</i>. The timer gives the time it has taken to arrive and the time it takes to cross the beam, from which its speed at that point, <i>v</i>, is worked out. Measuring them with several distances gives <i>a</i> and the acceleration due to gravity, <i>g</i>.'])]
