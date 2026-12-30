# Péndulo simple (Física Aplicada): un ángulo pequeño y uno grande, a la vez. Lo mueve af/fai-pen/dib.js
from mov import *
CAR='fai-pen'
def d(en):
    t=lambda a,b:b if en else a;Y=14;LG=96;o=''
    for k,(X,h) in enumerate(((66,'a'),(230,'b'))):
        o+=TE(X-30,X+30,Y)+L(X,Y,X,Y+LG+16,GR,1.1,'4 3')+PA(h+'h','M%s %sL%s %s'%(X,Y,X,Y+LG),None,1.5)+GC(h+'e',C(0,0,7.8,(AZ,NA)[k],2,('#dfe8f5','#d7ebeb')[k]),TR(X,Y+LG))
        o+=FL(h+'p',X,Y+LG,X,Y+LG+38,RO,2.1,8)+FL(h+'c',X,Y+LG,X+10,Y+LG,VE,2.6,8)
    o+=FL('bq',230,Y+LG,240,Y+LG,GR,1.6,7,'stroke-dasharray="3 2.5"')
    o+=K(20,Y,20,Y+LG,'_L_',None,-10,5)
    # qué es cada flecha
    o+=GC('tp',F(8,188,32,188,RO,2.1,8)+T(39,192,t('peso','weight'),RO,12.5,'start')+F(92,188,116,188,VE,2.6,8)+T(123,192,t('su componente tangencial','its tangential component'),VE,12.5,'start'))
    o+=GC('tq',L(92,206,109,206,GR,1.6,'3 2.5')+V(116,206,0,GR,7)+T(123,210,t('si fuera proporcional al ángulo','if it were proportional to the angle'),GR,12.5,'start'),NV)
    o+=PA('an','',None,1.6)+GC('ta',T(0,0,'_θ_~{0}',None,14),TR(212,66))
    # cada vuelta completa, una marca
    o+=T(66,166,t('ángulo pequeño','small angle'),AZ,12.5)+T(230,166,t('ángulo grande','large angle'),NA,12.5)
    o+=GC('li',L(20,186,284,186,GR,1.2)+PA('m1','',AZ,2.6)+PA('m2','',NA,2.6)+T(330,190,t('tiempo','time'),None,12.5,'end')+T(20,211,t('Cada raya es una ida y vuelta','Each mark is a swing there and back'),None,12.5,'start'),NV)
    s=svg(344,216,o,t('Dos péndulos iguales, uno separado un ángulo pequeño y otro uno grande. La componente tangencial del peso los devuelve hacia el equilibrio. Soltados a la vez, el del ángulo grande se va quedando atrás, porque su periodo es algo mayor.','Two equal pendulums, one moved by a small angle and the other by a large one. The tangential component of the weight brings them back towards equilibrium. Released at the same time, the one with the large angle lags behind, because its period is slightly longer.'))
    return FIG(s,'pgr',[t('La componente tangencial del peso devuelve cada esfera hacia la vertical, y por eso oscilan.','The tangential component of the weight brings each sphere back towards the vertical, and so they swing.'),
      t('Con un ángulo grande, esa componente es menor que si fuera proporcional al ángulo, la flecha gris.','With a large angle, that component is smaller than if it were proportional to the angle, the grey arrow.'),
      t('Por eso, soltadas a la vez, la del ángulo grande tarda más en ir y volver. Su periodo es mayor.','That is why, released at the same time, the one with the large angle takes longer to go and come back. Its period is longer.')],0)
DIB={'':d}
EXP=[('','',['Una esfera cuelga de un hilo y forma un péndulo de longitud <i>L</i>. Al separarla de la vertical un ángulo <i>θ</i><sub>0</sub> y soltarla, oscila con un periodo <i>T</i>, que mide una puerta fotoeléctrica.',
  'Si el ángulo es pequeño, la componente tangencial del peso es proporcional a él, y el periodo solo depende de <i>L</i> y de la gravedad. Es <i>T</i><sub>0</sub>, con el que se obtiene <i>g</i> en la parte A. Si el ángulo es grande, la componente aumenta menos que el ángulo, y el periodo es mayor. Ese aumento se mide en la parte B.'],
  ['A sphere hangs from a thread and forms a pendulum of length <i>L</i>. When it is moved away from the vertical by an angle <i>θ</i><sub>0</sub> and released, it oscillates with a period <i>T</i>, which a light gate measures.',
  'If the angle is small, the tangential component of the weight is proportional to it, and the period only depends on <i>L</i> and on gravity. This is <i>T</i><sub>0</sub>, which gives <i>g</i> in part A. If the angle is large, the component increases less than the angle, and the period is longer. That increase is measured in part B.'])]
