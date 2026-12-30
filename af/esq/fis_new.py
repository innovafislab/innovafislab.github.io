# Leyes de Newton: un carrito del que tiran unas pesas, hasta una puerta que está a una distancia s. El hilo no se estira: las pesas bajan la misma distancia que avanza el carrito. Lo mueve af/fis-new/dib.js
# El 29 dic 2026, por la noche, se dejó quieto; esa misma madrugada el profesor lo pidió móvil, «mismo comportamiento que las otras»: dos vueltas, se para y la flechita lo repite
from mov import *
CAR='fis-new'
# las mismas medidas que en dib.js. Y, el carril; S, la distancia; x0, el carrito al salir; xp, la polea; yp, la cara de arriba de las pesas al salir
Y,S,x0,xp,yp=99,60,16,236,103;xg=x0+7
def car(x):return R(x,Y-31,56,20,AZ,1.8,'rgba(85,131,196,.22)',3)+C(x+13,Y-6,6,None,1.8)+C(x+43,Y-6,6,None,1.8)
def pan(x):return B(x+3,Y-57,8,26,'currentColor',1)
def d(en,p):
    t=lambda a,b:b if en else a;x1=x0+S;x=xg+S;o=B(10,Y,xp-26,7,GR,2,.5)+''.join(L(16+12*i,Y+7,16+12*i,Y+(12 if i%5 else 15),GR,1) for i in range(int((xp-34)/12)+1))
    # de dónde salen la pantalla y las pesas; el resto del carrito, solo cuando ya se ha ido de ahí
    o+=GC('gh',pan(x0)+B(xp-1,yp,20,18,PZ,2),'style="opacity:.3"')+GC('gc',car(x0),'style="opacity:.3"')
    # la distancia: en el carril y, igual de larga, en la bajada de las pesas
    o+=CO('dh',xg,18,x,18,'currentColor')+GC('lh',T(xg+S/2,12,'_s_'))+L(xg,23,xg,Y-59,GR,1,'2 3')+L(x,22,x,Y-72,GR,1,'2 3')+CO('dv',xp+33,yp,xp+33,yp+S,'currentColor')+GC('lv',T(xp+45,yp+S/2+5,'_s_'))+L(xp+22,yp,xp+39,yp,GR,1,'2 3')
    # el carrito, el hilo, la polea y las pesas, con su peso
    o+=PA('hi','M%s %sH%s'%(x1+56,Y-20,xp),None,1.3)+GC('ca',car(0)+pan(0)+T(34,Y-17,'_m_~{2}',None,13),TR(x1,0))+C(xp,Y-11,9,None,1.8)+GC('po',L(-8,0,8,0,None,1.2)+L(0,-8,0,8,None,1.2),TR(xp,Y-11))+L(xp-12,Y+2,xp-7,Y-5,None,1.6)+PA('hp','M%s %sV%s'%(xp+9,Y-11,yp+S),None,1.3)
    o+=GC('pe',B(-10,0,20,18,PZ,2)+T(17,14,t('pesas, _m_~{1}','weights, _m_~{1}'),None,12.5,'start')+F(0,18,0,41,RO,2.5,9)+T(8,37,t('peso','weight'),RO,12.5,'start'),TR(xp+9,yp+S))+FL('fa',x1+57,Y-20,x1+82,Y-20,NJ,2.5,9,NV)+GC('tf',T(0,0,t('tensión','tension'),NJ,12.5,'start'),NV)
    o+=T(xp+15,Y-15,t('polea','pulley'),None,12.5,'start')
    # la puerta y su haz
    o+=P([(x-9,Y-34),(x-9,Y-70),(x+9,Y-70),(x+9,Y-34)],None,1.9)+'<circle class="ha" cx="%s" cy="%s" r="2.6" fill="%s"/>'%(f(x),f(Y-44),RO)+T(x+15,Y-58,t('puerta','gate'),None,12.5,'start')+T(x+(58 if not en else 44),Y-58,t('y su haz','and its beam'),RO,12.5,'start')+GC('tq',L(x+5,Y-46,x+14,Y-45,GR,1)+T(x+17,Y-41,t('pantalla','flag'),None,12.5,'start'))
    # la velocidad, a tiempos iguales
    o+=''.join(GC('v%d'%i,Bc(a,Y+30,2.3,VI)+F(a,Y+30,a+7.2*i,Y+30,VI,2.2,7)+(T(a+36,Y+35,'_v_',VI,14,'start') if p==2 and i==4 else '')) for i,a in ((i,xg+S*(i/4)**2) for i in range(1,5)))+GC('tv',T(xg,Y+49,t('velocidad, a tiempos iguales','speed, at equal times'),VI,12.5,'start'))
    # el cronómetro
    X,Z=200,Y+83;o+=GC('cr',C(X,Z,20,None,1.7)+PA('se','','none',1,None,'','%s'%PZ)+PA('ag','M%s %sV%s'%(X,Z,Z-16),None,1.7)+Bc(X,Z,2.2,'currentColor')+R(X-4,Z-27,8,6,None,1.5,'none',1.5)+T(X-28,Z+5,t('cronómetro, _t_','stopwatch, _t_'),None,12.5,'end'))
    s=svg(344,208,o,t('Un carrito con una pantalla, sobre un carril, unido por un hilo que pasa por una polea a unas pesas que cuelgan. Desde que se suelta hasta que la pantalla llega a una puerta fotoeléctrica, el carrito avanza una distancia s y las pesas bajan la misma distancia. La velocidad crece lo mismo en tiempos iguales.','A cart with a flag, on a track, joined by a thread over a pulley to some hanging weights. From its release until the flag reaches a light gate, the cart travels a distance s and the weights go down the same distance. The speed grows by the same amount in equal times.'))
    return FIG(s,'nw%d'%p,[t('El peso de las pesas tira del carrito a través del hilo. Las pesas bajan lo mismo que avanza él, %s.','The hanging weights pull the cart through the thread. They go down as far as it moves forward, %s.')%it('s'),
      t('Como el peso de las pesas es constante, la velocidad del carrito crece lo mismo en tiempos iguales.','As the hanging weight is constant, the speed of the cart grows by the same amount in equal times.'),
      t('El cronómetro cuenta desde que se suelta el carrito hasta que su pantalla corta el haz de la puerta.','The stopwatch counts from the release of the cart until its flag cuts the beam of the gate.') if p==1 else t('El cronómetro da el tiempo hasta la puerta, y lo que tarda la pantalla en cruzar su haz, la velocidad, %s.','The stopwatch gives the time to the gate, and how long the flag takes to cross its beam, the speed, %s.')%it('v')],2)
DIB={'p1':lambda en:d(en,1),'p2':lambda en:d(en,2)}
A1,I1='Unas pesas, de masa <i>m</i><sub>1</sub>, cuelgan de un hilo que pasa por una polea y tiran de un carrito, de masa <i>m</i><sub>2</sub>, que se mueve casi sin rozamiento. Su peso es la única fuerza que acelera el conjunto. Como es constante, la aceleración, <i>a</i>, también lo es, según la segunda ley de Newton.','Some weights, of mass <i>m</i><sub>1</sub>, hang from a thread that goes over a pulley and pull a cart, of mass <i>m</i><sub>2</sub>, which moves with hardly any friction. Their weight is the only force that accelerates the whole. As it is constant, so is the acceleration, <i>a</i>, by Newton’s second law.'
EXP=[('p1','p1',[A1,'La aceleración se obtiene del tiempo que tarda el carrito en recorrer una distancia <i>s</i>, desde el reposo hasta una puerta fotoeléctrica.'],[I1,'The acceleration is obtained from the time the cart takes to travel a distance <i>s</i>, from rest to a light gate.']),
 ('p2','p2',[A1,'La aceleración se obtiene del tiempo que tarda el carrito en recorrer una distancia <i>s</i>, hasta una puerta fotoeléctrica, y de su velocidad en ese punto, <i>v</i>.'],[I1,'The acceleration is obtained from the time the cart takes to travel a distance <i>s</i>, to a light gate, and from its speed at that point, <i>v</i>.'])]
