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
A='Un carrito está sobre un carril en el que casi no roza. Un hilo que pasa por una polea lo une a unas pesas que cuelgan. Al soltarlo, las pesas caen y tiran de él, y el carrito va cada vez más deprisa: es la segunda ley de Newton, una fuerza produce una aceleración, <i>a</i>.'
B_='A cart stands on a track with hardly any friction. A thread over a pulley joins it to some hanging weights. When it is released, the weights fall and pull it, and the cart goes faster and faster: it is Newton’s second law, a force produces an acceleration, <i>a</i>.'
EXP=[('p1','p1',[A,'El carrito lleva una pantalla. Al llegar a la puerta fotoeléctrica corta un haz de luz, y el cronómetro da el tiempo que ha tardado. Repitiéndolo con la puerta a varias distancias, <i>s</i>, se obtiene la aceleración y, con ella, <i>g</i>.'],
 [B_,'The cart carries a flag. On reaching the light gate it cuts a light beam, and the timer gives the time it has taken. Repeating it with the gate at several distances, <i>s</i>, gives the acceleration and, with it, <i>g</i>.']),
 ('p2','p2',[A,'El carrito lleva una pantalla. Al llegar a la puerta fotoeléctrica corta un haz de luz, y el cronómetro da el tiempo que ha tardado en llegar y el que tarda en cruzarlo. Con el segundo se sabe a qué velocidad pasa, <i>v</i>. Repitiéndolo con la puerta a varias distancias, <i>s</i>, se obtiene la aceleración y, con ella, <i>g</i>.'],
 [B_,'The cart carries a flag. On reaching the light gate it cuts a light beam, and the timer gives the time it has taken to arrive and the time it takes to cross it. The second one tells how fast it goes by, <i>v</i>. Repeating it with the gate at several distances, <i>s</i>, gives the acceleration and, with it, <i>g</i>.'])]
