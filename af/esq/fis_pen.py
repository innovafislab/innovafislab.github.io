# Péndulo simple. Lo mueve af/fis-pen/dib.js
from mov import *
CAR='fis-pen'
def d(en):
    t=lambda a,b:b if en else a;X,Y=112,14;o=TE(X-40,X+40,Y)
    o+=L(X,Y,X,Y+150,GR,1.1,'3 3')+PA('hi','M%s %sL%s %s'%(X,Y,X-40,Y+88),None,1.5)+GC('es',Bc(0,0,9,NA),TR(X-40,Y+88))+FL('pe',X-40,Y+88,X-40,Y+128,RO,2.2,8)+FL('co',X-40,Y+88,X-20,Y+97,VE,2.6,8)+PA('cp','',GR,1.1,'3 3')
    o+=GC('tp',T(0,0,t('peso','weight'),RO,12.5),TR(X-40,Y+142))+GC('tc',T(0,0,t('componente','tangential'),VE,12.5,'start')+T(0,15,t('tangencial','component'),VE,12.5,'start'),TR(160,60))
    # la puerta, en el punto más bajo
    o+=GC('pu',R(-19,-13,38,26,None,1.6,'none',3)+'<circle class="ha" r="2.6" fill="%s"/>'%RO+T(58,5,t('puerta','gate'),None,12.5,'start'),TR(X,Y+97))
    # la longitud y el cronómetro
    o+=CO('dl',34,Y,34,Y+97)+GC('tl',T(0,0,'_l_',NA,14,'end'),TR(27,Y+53))+L(40,Y,X-44,Y,NA,1,'2 3')+PA('ll','M40 %sH%s'%(Y+97,X-22),NA,1,'2 3')
    o+=C(276,64,31,None,1.8)+PA('se','','none',1,None,'','%s'%NA)+PA('ag','M276 64V38',None,1.8)+Bc(276,64,2.6,'currentColor')+R(271,25,10,7,None,1.6,'none',1.5)+T(276,114,t('periodo, _T_','period, _T_'),NA,13)
    s=svg(344,184,o,t('Una esfera cuelga de un hilo de longitud l y oscila a los dos lados de la vertical. En el punto más bajo pasa por una puerta fotoeléctrica. T es el tiempo de una ida y una vuelta.','A sphere hangs from a string of length l and swings to both sides of the vertical. At the lowest point it goes through a light gate. T is the time of one swing there and back.'))
    return FIG(s,'pes',[t('La componente tangencial del peso devuelve la esfera hacia el equilibrio, y así oscila.','The tangential component of the weight brings the sphere back to equilibrium, and so it swings.'),
      t('La puerta cuenta lo que tarda en ir, volver y pasar otra vez en el mismo sentido. Es el periodo.','The gate times how long it takes to go, come back and pass again in the same direction. It is the period.'),
      t('Con un hilo más largo, la oscilación es más lenta, y el periodo, mayor.','With a longer thread, the swing is slower, and the period, longer.')],0)
DIB={'':d}
EXP=[('','',['Una esfera cuelga de un hilo de longitud <i>l</i>. Al separarla de la vertical y soltarla, la componente tangencial de su peso la devuelve hacia el equilibrio, y la esfera oscila. Si el ángulo es pequeño, esa fuerza es proporcional a la separación y el movimiento es armónico simple.',
  'El periodo de la oscilación, <i>T</i>, depende de la longitud del hilo y de la gravedad, pero no de la masa ni de la amplitud. Por eso, con los periodos de varias longitudes, que mide una puerta fotoeléctrica, se obtiene <i>g</i>.'],
  ['A sphere hangs from a thread of length <i>l</i>. When it is moved away from the vertical and released, the tangential component of its weight brings it back towards equilibrium, and the sphere oscillates. If the angle is small, that force is proportional to the displacement and the motion is simple harmonic.',
  'The period of the oscillation, <i>T</i>, depends on the length of the thread and on gravity, but not on the mass or the amplitude. That is why the periods of several lengths, measured with a light gate, give <i>g</i>.'])]
