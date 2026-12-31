# Péndulo simple. Lo mueve af/fis-pen/dib.js
from mov import *
CAR='fis-pen'
def d(en):
    t=lambda a,b:b if en else a;X,Y=112,14;o=TE(X-40,X+40,Y)+GC('pl',L(20,-5,56,-5,GR,1),TR(X,Y+97))
    o+=L(X,Y,X,Y+150,GR,1.1,'3 3')+PA('hi','M%s %sL%s %s'%(X,Y,X-40,Y+88),None,1.5)+GC('es',Bc(0,0,9,NA),TR(X-40,Y+88))+FL('pe',X-40,Y+88,X-40,Y+128,RO,2.2,8)+FL('co',X-40,Y+88,X-20,Y+97,VE,2.6,8)+PA('cp','',GR,1.1,'3 3')
    o+=GC('tp',T(0,0,t('peso','weight'),RO,12.5),TR(X-40,Y+142))+GC('tc',T(0,0,t('componente','tangential'),VE,12.5,'start')+T(0,15,t('tangencial','component'),VE,12.5,'start'),TR(160,60))
    # la puerta, en el punto más bajo
    o+=GC('pu',R(-19,-13,38,26,None,1.6,'none',3)+'<circle class="ha" r="2.6" fill="%s"/>'%RO+T(60,-1,t('puerta','gate'),None,12.5,'start')+T(60,14,t('y su haz','and beam'),RO,12.5,'start'),TR(X,Y+97))
    # la longitud y el cronómetro
    o+=CO('dl',34,Y,34,Y+97,'currentColor')+GC('tl',T(0,0,'_l_',None,14,'end'),TR(27,Y+53))+L(40,Y,X-44,Y,GR,1,'2 3')+PA('ll','M40 %sH%s'%(Y+97,X-22),GR,1,'2 3')
    o+=C(276,64,31,None,1.8)+PA('se','','none',1,None,'','%s'%PZ)+PA('ag','M276 64V38',None,1.8)+Bc(276,64,2.6,'currentColor')+R(271,25,10,7,None,1.6,'none',1.5)+T(276,114,t('contador de la','counter of the'),None,12.5)+T(276,130,t('puerta, _T_','gate, _T_'),None,12.5)
    s=svg(344,184,o,t('Una esfera cuelga de un hilo de longitud l y oscila a los dos lados de la vertical. En el punto más bajo pasa por una puerta fotoeléctrica. T es el tiempo de una ida y una vuelta.','A sphere hangs from a string of length l and swings to both sides of the vertical. At the lowest point it goes through a light gate. T is the time of one swing there and back.'))
    return FIG(s,'pes',[t('La componente tangencial del peso devuelve la esfera hacia la vertical, y por eso oscila.','The tangential component of the weight brings the sphere back towards the vertical, and so it swings.'),
      t('La puerta mide lo que tarda la esfera en ir, volver y pasar otra vez en el mismo sentido, el periodo, %s.','The gate measures how long the sphere takes to go, come back and pass again in the same direction, the period, %s.')%it('T'),
      t('Con un hilo más largo, la oscilación es más lenta, y el periodo, mayor.','With a longer thread, the swing is slower, and the period, longer.')],0)
DIB={'':d}
EXP=[('','',['Una esfera cuelga de un hilo de longitud <i>l</i>. Se separa un poco de la vertical y se suelta. Como el ángulo es pequeño, la componente tangencial de su peso es proporcional a él, y la esfera oscila con un movimiento armónico simple.',
  'El periodo de la oscilación, <i>T</i>, depende de la longitud del hilo y de la gravedad, pero no de la masa ni de la amplitud. Por eso, con los periodos de varias longitudes, que mide una puerta fotoeléctrica, se obtiene <i>g</i>.'],
  ['A sphere hangs from a thread of length <i>l</i>. It is moved a little away from the vertical and released. As the angle is small, the tangential component of its weight is proportional to it, and the sphere oscillates in simple harmonic motion.',
  'The period of the oscillation, <i>T</i>, depends on the length of the thread and on gravity, but not on the mass or the amplitude. That is why the periods of several lengths, measured with a light gate, give <i>g</i>.'])]
