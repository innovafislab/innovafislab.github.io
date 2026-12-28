# Leyes de Newton: un carrito del que tiran unas pesas, al soltarlo (tenue) y al llegar a la puerta. El hilo no se estira: las pesas bajan la misma distancia, s, que avanza el carrito. No se mueve: el profesor, 29 dic 2026, «no abuses del movimiento si no es necesario»
from mov import *
CAR='fis-new'
def car(x,Y,en):return R(x,Y-31,56,20,AZ,1.8,'rgba(85,131,196,.22)',3)+C(x+13,Y-6,6,None,1.8)+C(x+43,Y-6,6,None,1.8)+B(x+3,Y-57,8,26,'currentColor',1)+T(x+34,Y-17,'_m_~{2}',None,13)
def d(en,p):
    t=lambda a,b:b if en else a;Y,S,x0,xp,yp=100,66,16,236,108;x1=x0+S;xg=x0+7
    o=B(10,Y,xp-20,7,GR,2,.5)+''.join(L(16+12*i,Y+7,16+12*i,Y+(12 if i%5 else 15),GR,1) for i in range(int((xp-28)/12)+1))
    pes=lambda y:B(xp-1,y,20,18,NA,2)
    o+='<g opacity=".32">'+car(x0,Y,en)+pes(yp)+'</g>'
    # el hilo, la polea y las pesas, abajo
    o+=car(x1,Y,en)+L(x1+56,Y-20,xp,Y-20,None,1.3)+C(xp,Y-11,9,None,1.8)+Bc(xp,Y-11,1.8,'currentColor')+L(xp-10,Y+2,xp-2,Y-6,None,1.6)+L(xp+9,Y-11,xp+9,yp+S,None,1.3)+pes(yp+S)+T(xp+9,yp+S+13,'','#fff',12)
    o+=T(xp+14,Y-16,t('polea','pulley'),None,12.5,'start')+T(xp+26,yp+S+14,t('pesas, _m_~{1}','weights, _m_~{1}'),NA,12.5,'start')+FL('fp',xp-9,yp+S-8,xp-9,yp+S+18,RO,2.5,9)+T(xp-16,yp+S+10,t('peso','weight'),RO,12.5,'end')
    # la misma distancia, en horizontal y en vertical
    o+=K(xg,16,xg+S,16,'_s_',NA,0,-6)+L(xg,21,xg,Y-59,NA,1,'2 3')+L(xg+S,21,xg+S,28,NA,1,'2 3')+K(xp+32,yp+9,xp+32,yp+S+2,'_s_',NA,12,4)+L(xp+21,yp+9,xp+37,yp+9,NA,1,'2 3')
    # la puerta
    x=xg+S;o+=P([(x-9,Y-34),(x-9,Y-70),(x+9,Y-70),(x+9,Y-34)],None,1.9)+Bc(x,Y-44,2.4,RO)+T(x+15,Y-58,t('puerta','gate'),None,12.5,'start')
    # la velocidad, a tiempos iguales
    for i in range(1,5):a=xg+S*(i/4)**2;o+=Bc(a,Y+32,2.3,AZ)+F(a,Y+32,a+8*i,Y+32,AZ,2.2,7)
    o+=T(xg,Y+52,t('velocidad, a tiempos iguales','speed, at equal times'),AZ,12.5,'start')+(T(xg+S+40,Y+37,'_v_',AZ,14,'start') if p==2 else '')
    return svg(344,198,o,t('Un carrito con una pantalla, sobre un carril, unido por un hilo que pasa por una polea a unas pesas que cuelgan. Desde que se suelta hasta que la pantalla llega a una puerta fotoeléctrica, el carrito avanza una distancia s y las pesas bajan la misma distancia. La velocidad crece lo mismo en tiempos iguales.','A cart with a flag, on a track, joined by a thread over a pulley to some hanging weights. From its release until the flag reaches a light gate, the cart travels a distance s and the weights go down the same distance. The speed grows by the same amount in equal times.'))
DIB={'p1':lambda en:d(en,1),'p2':lambda en:d(en,2)}
A1,I1='Unas pesas, de masa <i>m</i><sub>1</sub>, cuelgan de un hilo que pasa por una polea y tiran de un carrito, de masa <i>m</i><sub>2</sub>, que se mueve casi sin rozamiento. El hilo no se estira, así que las pesas bajan lo mismo que avanza el carrito. Su peso es la única fuerza que acelera el conjunto. Como es constante, la aceleración, <i>a</i>, también lo es, según la segunda ley de Newton, y la velocidad crece lo mismo en tiempos iguales.','Some weights, of mass <i>m</i><sub>1</sub>, hang from a thread that goes over a pulley and pull a cart, of mass <i>m</i><sub>2</sub>, which moves with hardly any friction. The thread does not stretch, so the weights go down as far as the cart moves forward. Their weight is the only force that accelerates the whole. As it is constant, so is the acceleration, <i>a</i>, by Newton’s second law, and the speed grows by the same amount in equal times.'
EXP=[('p1','p1',[A1,'La aceleración se obtiene del tiempo que tarda el carrito en recorrer una distancia <i>s</i>, desde que se suelta hasta que su pantalla corta el haz de una puerta fotoeléctrica.'],[I1,'The acceleration is obtained from the time the cart takes to travel a distance <i>s</i>, from its release until its flag cuts the beam of a light gate.']),
 ('p2','p2',[A1,'La aceleración se obtiene del tiempo que tarda el carrito en recorrer una distancia <i>s</i>, hasta una puerta fotoeléctrica, y de su velocidad en ese punto, <i>v</i>, que se calcula con lo que tarda su pantalla en cruzar el haz.'],[I1,'The acceleration is obtained from the time the cart takes to travel a distance <i>s</i>, to a light gate, and from its speed at that point, <i>v</i>, which is worked out from how long its flag takes to cross the beam.'])]
