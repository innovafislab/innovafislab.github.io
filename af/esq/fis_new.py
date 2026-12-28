# Leyes de Newton: un carrito del que tiran unas pesas, y una puerta a una distancia s. Lo mueve af/fis-new/dib.js
from mov import *
CAR='fis-new'
def d(en,p):
    t=lambda a,b:b if en else a;Y=112;o=B(12,Y,252,7,GR,2,.5)+''.join(L(20+12*i,Y+7,20+12*i,Y+(12 if i%5 else 15),GR,1) for i in range(21))
    # dónde estaba la pantalla a tiempos iguales, el carrito con su pantalla, el hilo, la polea y las pesas
    o+=''.join(GC('e%d'%i,B(0,Y-57,8,26,'currentColor',1,.22),TR(30+128*(i/4)**2,0)) for i in range(4))
    o+=GC('ca',R(0,Y-31,62,20,AZ,1.8,'rgba(63,134,201,.22)',3)+C(14,Y-6,6,None,1.8)+C(48,Y-6,6,None,1.8)+B(3,Y-57,8,26,'currentColor',1)+T(38,Y-17,'_m_~{2}',None,13),TR(27,0))
    o+=PA('hi','M89 %sH272'%(Y-20),None,1.3)+C(272,Y-11,9,None,1.8)+Bc(272,Y-11,1.8,'currentColor')+L(262,Y+2,270,Y-6,None,1.6)+PA('hp','M281 %sV%s'%(Y-11,Y-2),None,1.3)+GC('pe',B(-10,0,20,18,NA,2,.95)+T(15,14,'_m_~{1}',NA,13,'start'),TR(281,Y-2))
    o+=FL('fp',281,Y+20,281,Y+44,RO,2.6,8)+GC('tp',T(0,0,t('peso','weight'),RO,12.5,'end'),TR(272,Y+38))+FL('fa',90,Y-20,116,Y-20,RO,2.6,8)
    # la puerta y la distancia
    x=161;o+=P([(x-9,Y-32),(x-9,Y-70),(x+9,Y-70),(x+9,Y-32)],None,1.9)+'<circle class="ha" cx="%s" cy="%s" r="2.6" fill="%s"/>'%(x,Y-42,RO)+T(x+16,Y-58,t('puerta','gate'),None,12.5,'start')
    o+=K(34,22,x,22,'_s_',NA,0,-6)+L(34,28,34,Y-60,NA,1,'2 3')+L(x,28,x,Y-74,NA,1,'2 3')
    o+=''.join(FL('v%d'%i,34+128*(i/4)**2,Y+28,34+128*(i/4)**2+8*i,Y+28,AZ,2.2,7) for i in range(1,5))+GC('tv',T(34,Y+47,t('velocidad','speed'),AZ,12.5,'start'),NV)
    o+=GC('cr',C(312,38,21,None,1.7)+PA('se','','none',1,None,'','%s'%NA)+PA('ag','M312 38V21',None,1.7)+Bc(312,38,2.2,'currentColor')+R(308,10,8,6,None,1.5,'none',1.5)+T(312,76,'_t_',NA,14),NV)
    if p==2:o+=GC('ve',F(x+14,Y-43,x+48,Y-43,AZ,2.4,8)+T(x+54,Y-38,'_v_',AZ,14,'start'),NV)
    s=svg(344,166,o,t('Un carrito con una pantalla, sobre un carril, unido por un hilo que pasa por una polea a unas pesas que cuelgan. A una distancia s de la pantalla hay una puerta fotoeléctrica.','A cart with a flag, on a track, joined by a thread over a pulley to some hanging weights. At a distance s from the flag there is a light gate.'))
    return FIG(s,'nw%d'%p,[t('El peso de las pesas tira del carrito a través del hilo. Casi no hay rozamiento.','The weight of the hanging weights pulls the cart through the thread. There is hardly any friction.'),
      t('Como la fuerza es constante, la velocidad crece lo mismo en tiempos iguales.','As the force is constant, the speed grows by the same amount in equal times.'),
      t('El cronómetro cuenta desde que se suelta hasta que la pantalla corta el haz de la puerta.','The stopwatch counts from the release until the flag cuts the beam of the gate.') if p==1 else t('El cronómetro da el tiempo hasta la puerta, y lo que tarda la pantalla en cruzarla, la velocidad, %s.','The stopwatch gives the time to the gate, and how long the flag takes to cross it, the speed, %s.')%it('v')],1)
DIB={'p1':lambda en:d(en,1),'p2':lambda en:d(en,2)}
A1,I1='Unas pesas, de masa <i>m</i><sub>1</sub>, cuelgan de un hilo que pasa por una polea y tiran de un carrito, de masa <i>m</i><sub>2</sub>, que se mueve casi sin rozamiento. Su peso es la única fuerza que acelera el conjunto. Como ese peso es constante, la aceleración, <i>a</i>, también es constante, según la segunda ley de Newton.','Some weights, of mass <i>m</i><sub>1</sub>, hang from a thread that goes over a pulley and pull a cart, of mass <i>m</i><sub>2</sub>, which moves with hardly any friction. Their weight is the only force that accelerates the whole. As that weight is constant, the acceleration, <i>a</i>, is also constant, by Newton’s second law.'
EXP=[('p1','p1',[A1,'La aceleración se obtiene del tiempo que tarda el carrito en recorrer una distancia <i>s</i>, desde el reposo hasta una puerta fotoeléctrica.'],[I1,'The acceleration is obtained from the time the cart takes to travel a distance <i>s</i>, from rest to a light gate.']),
 ('p2','p2',[A1,'La aceleración se obtiene del tiempo que tarda el carrito en recorrer una distancia <i>s</i>, hasta una puerta fotoeléctrica, y de su velocidad en ese punto, <i>v</i>.'],[I1,'The acceleration is obtained from the time the cart takes to travel a distance <i>s</i>, to a light gate, and from its speed at that point, <i>v</i>.'])]
