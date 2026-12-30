# Péndulo simple (Física Aplicada): un ángulo pequeño y uno grande, a la vez. Lo mueve af/fai-pen/dib.js
from mov import *
CAR='fai-pen'
def d(en):
    t=lambda a,b:b if en else a;Y=14;LG=96;o=''
    for k,(X,h) in enumerate(((66,'a'),(230,'b'))):
        o+=TE(X-30,X+30,Y)+L(X,Y,X,Y+LG+12,GR,1.1,'4 3')+PA(h+'h','M%s %sL%s %s'%(X,Y,X,Y+LG),None,1.5)+GC(h+'e',C(0,0,7.8,(AZ,NA)[k],2,('#dfe8f5','#d7ebeb')[k]),TR(X,Y+LG))
        o+=FL(h+'p',X,Y+LG,X,Y+LG+38,RO,2.1,8)+FL(h+'c',X,Y+LG,X+10,Y+LG,VE,2.6,8)
    o+=FL('bq',230,Y+LG,240,Y+LG,GR,1.6,7,'stroke-dasharray="3 2.5"')
    o+=GC('tp',T(92,144,t('peso','weight'),RO,12.5,'start'))+GC('tc',T(127,30,t('componente','tangential'),VE,12.5)+T(127,45,t('tangencial','component'),VE,12.5))+GC('tq',T(296,58,t('si fuera','if it were'),GR,12.5)+T(296,73,t('proporcional','proportional'),GR,12.5),NV)
    o+=PA('an','',NA,1.6)+GC('ta',T(0,0,'_θ_~{0}',NA,14),TR(212,66))
    # cada vuelta completa, una marca
    o+=T(66,166,t('ángulo pequeño','small angle'),None,12.5)+T(230,166,t('ángulo grande','large angle'),None,12.5)
    o+=GC('li',L(20,186,324,186,GR,1.2)+T(16,183,'',None,12)+PA('m1','',AZ,2.6)+PA('m2','',NA,2.6)+Bc(28,206,3.4,AZ)+T(36,210,t('vuelta, ángulo pequeño','swing, small angle'),None,12,'start')+Bc(194,206,3.4,NA)+T(202,210,t('vuelta, ángulo grande','swing, large angle'),None,12,'start'),NV)
    s=svg(344,216,o,t('Dos péndulos iguales, uno separado un ángulo pequeño y otro uno grande. La componente tangencial del peso los devuelve hacia el equilibrio. Soltados a la vez, el del ángulo grande se va quedando atrás, porque su periodo es algo mayor.','Two equal pendulums, one moved by a small angle and the other by a large one. The tangential component of the weight brings them back towards equilibrium. Released at the same time, the one with the large angle lags behind, because its period is slightly longer.'))
    return FIG(s,'pgr',[t('La componente tangencial del peso devuelve cada esfera hacia el equilibrio, y así oscilan.','The tangential component of the weight brings each sphere back to equilibrium, and so they swing.'),
      t('Con un ángulo grande, esa fuerza es menor de lo que correspondería si fuera proporcional.','With a large angle, that force is smaller than it would be if it were proportional.'),
      t('Por eso, soltadas a la vez, la del ángulo grande se va quedando atrás. Su periodo es mayor.','That is why, released at the same time, the one with the large angle lags behind. Its period is longer.')],0)
DIB={'':d}
EXP=[('','',['Una esfera cuelga de un hilo y forma un péndulo de longitud <i>L</i>. Al separarla de la vertical un ángulo <i>θ</i><sub>0</sub> y soltarla, la componente tangencial de su peso la devuelve hacia el equilibrio, y la esfera oscila con un periodo <i>T</i>, que mide una puerta fotoeléctrica.',
  'Si el ángulo es pequeño, esa fuerza es proporcional a la separación, y el periodo solo depende de <i>L</i> y de la gravedad. Es <i>T</i><sub>0</sub>, con el que se obtiene <i>g</i> en la parte A. Si el ángulo es grande, la fuerza aumenta menos que la separación, y el periodo es mayor. Ese aumento se mide en la parte B.'],
  ['A sphere hangs from a thread and forms a pendulum of length <i>L</i>. When it is moved away from the vertical by an angle <i>θ</i><sub>0</sub> and released, the tangential component of its weight brings it back towards equilibrium, and the sphere oscillates with a period <i>T</i>, which a light gate measures.',
  'If the angle is small, that force is proportional to the displacement, and the period only depends on <i>L</i> and on gravity. This is <i>T</i><sub>0</sub>, which gives <i>g</i> in part A. If the angle is large, the force increases less than the displacement, and the period is longer. That increase is measured in part B.'])]
