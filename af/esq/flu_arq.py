# Principio de Arquímedes (Acústica y Fluidos): la misma esfera, en el aire y en el agua
from esq import *
CAR='arq'
def d(en):
    t=lambda a,b:b if en else a;o=TE(34,250,10)
    X=78;o+=DN(X,10,66,.62)+L(X,92,X,112,None,1.3)+Bc(X,122,11,NA,.9)+T(X-16,60,'_w_',NA,14,'end')
    o+=F(X+20,113,X+20,151,RO,2.2,8)+T(X+27,140,t('peso','weight'),RO,13,'start')
    X=204;o+=DN(X,10,66,.40)+L(X,92,X,132,None,1.3)+VA(X-38,96,76,78,62)+Bc(X,142,11,NA,.9)+T(X-16,48,'_F_',NA,14,'end')
    o+=F(X-20,133,X-20,171,RO,2.2,8)+F(X+20,150,X+20,122,AZ,2.4,8)+T(252,140,t('empuje','buoyant force'),AZ,13,'start')
    return svg(344,180,o,t('Una esfera cuelga de un dinamómetro. En el aire marca su peso, w; dentro del agua, que la empuja hacia arriba, marca menos, F.','A sphere hangs from a dynamometer. In air it reads its weight, w; in water, which pushes it upwards, it reads less, F.'))
DIB={'':d}
EXP=[('','',['La presión de un líquido aumenta con la profundidad, así que el agua empuja un cuerpo sumergido con más fuerza por debajo que por arriba. La resultante, el empuje, es igual al peso del agua que desaloja el cuerpo. Es el principio de Arquímedes.',
  'En la práctica, una esfera cuelga de un dinamómetro. Fuera del agua, el dinamómetro marca el peso de la esfera, <i>w</i>. Dentro del agua marca un peso aparente menor, <i>F</i>, y la diferencia entre los dos es el empuje. Las cinco esferas que se usan son de distinto metal y casi del mismo volumen, así que reciben casi el mismo empuje, y con él se obtiene la densidad del agua.'],
  ['The pressure of a liquid increases with depth, so water pushes a submerged body harder from below than from above. The resultant, the buoyant force, is equal to the weight of the water displaced by the body. This is Archimedes’ principle.',
  'In the experiment, a sphere hangs from a dynamometer. Out of the water, the dynamometer reads the weight of the sphere, <i>w</i>. In the water it reads a smaller apparent weight, <i>F</i>, and the difference between the two is the buoyant force. The five spheres used are of different metals and almost the same volume, so they receive almost the same buoyant force, which gives the density of the water.'])]
