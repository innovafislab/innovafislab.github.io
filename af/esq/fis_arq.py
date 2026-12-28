# Principio de Arquímedes: parte 1, una esfera fuera y dentro del agua; parte 2, un cilindro de pesas en la probeta
from esq import *
CAR='fis-arq'
def p1(en):
    t=lambda a,b:b if en else a;o=TE(30,250,10)
    # fuera
    X=74;o+=DN(X,10,66,.62)+L(X,92,X,112,None,1.3)+Bc(X,122,11,NA,.9)+T(X-16,60,'_P_',NA,14,'end')
    o+=F(X+20,113,X+20,151,RO,2.2,8)+T(X+27,146,'_P_',RO,13,'start')
    # dentro
    X=196;o+=DN(X,10,66,.40)+L(X,92,X,132,None,1.3)+VA(X-38,96,76,78,62)+Bc(X,142,11,NA,.9)+T(X-16,48,'_F_',NA,14,'end')
    o+=F(X+20,142,X+20,118,AZ,2.4,8)+T(X+27,130,t('_E_','_E_'),AZ,13,'start')+F(X-20,136,X-20,170,RO,2.2,8) if 0 else F(X+20,146,X+20,120,AZ,2.4,8)
    o+=T(250,120,t('el agua empuja','water pushes'),AZ,13,'start')+T(250,136,t('hacia arriba','upwards'),AZ,13,'start')
    o+=T(250,48,t('marca menos','it reads less'),None,13,'start')
    return svg(344,180,o,t('A la izquierda, una esfera cuelga de un dinamómetro, que marca su peso P. A la derecha, la misma esfera dentro del agua, que la empuja hacia arriba: el dinamómetro marca menos, F.','On the left, a sphere hangs from a dynamometer, which reads its weight P. On the right, the same sphere in water, which pushes it upwards: the dynamometer reads less, F.'))
def p2(en):
    t=lambda a,b:b if en else a;o=''
    # la probeta, antes
    def prob(X,ag):
        return VA(X-19,60,38,112,ag)+L(X-28,174,X+28,174,None,2.4)+''.join(L(X+19,74+12*i,X+12,74+12*i,GR,1) for i in range(8))
    X=92;o+=prob(X,58);y0=172-58;o+=T(X-26,y0+5,'_V_~{0}',NA,13,'end')+L(X-24,y0,X-19,y0,NA,1.5)
    # después
    X=214;o+=TE(X-26,X+26,10)+DN(X,10,40,.45)+L(X,66,X,120,None,1.3)+prob(X,80)+''.join(B(X-9,120+11*i,18,10,NA,1.5,.9) for i in range(3))
    y1=172-80;o+=T(X-26,y1+5,'_V_~{f}',NA,13,'end')+L(X-24,y1,X-19,y1,NA,1.5)+L(X-24,y0,X+44,y0,GR,1,'3 3')+T(X-14,34,'_F_',NA,14,'end')
    o+=K(X+36,y1,X+36,y0,'_V_',NA,12,5)
    o+=F(135,120,165,120,GR,2,8)
    return svg(344,180,o,t('A la izquierda, una probeta con agua hasta el volumen V0. A la derecha, un cilindro de pesas que cuelga de un dinamómetro, dentro del agua: el nivel sube hasta Vf y el dinamómetro marca F.','On the left, a measuring cylinder with water up to the volume V0. On the right, a cylinder of weights hanging from a dynamometer, in the water: the level rises to Vf and the dynamometer reads F.'))
DIB={'p1':p1,'p2':p2}
EXP=[('p1','p1',['La presión de un líquido aumenta con la profundidad, así que el agua empuja un cuerpo sumergido con más fuerza por debajo que por arriba. La resultante, el empuje, es igual al peso del agua que desaloja el cuerpo. Es el principio de Arquímedes.',
  'En la práctica, una esfera cuelga de un dinamómetro. Fuera del agua, el dinamómetro marca el peso de la esfera, <i>P</i>. Dentro del agua marca un peso aparente menor, <i>F</i>, y la diferencia entre los dos es el empuje. Las cuatro esferas que se usan tienen distinto peso y el mismo volumen, así que reciben el mismo empuje, y con él se obtiene la densidad del agua.'],
  ['The pressure of a liquid increases with depth, so water pushes a submerged body harder from below than from above. The resultant, the buoyant force, is equal to the weight of the water displaced by the body. This is Archimedes’ principle.',
  'In the experiment, a sphere hangs from a dynamometer. Out of the water, the dynamometer reads the weight of the sphere, <i>P</i>. In the water it reads a smaller apparent weight, <i>F</i>, and the difference between the two is the buoyant force. The four spheres used have different weights and the same volume, so they receive the same buoyant force, which gives the density of the water.']),
 ('p2','p2',['La presión de un líquido aumenta con la profundidad, así que el agua empuja un cuerpo sumergido con más fuerza por debajo que por arriba. La resultante, el empuje, es igual al peso del agua que desaloja el cuerpo. Es el principio de Arquímedes.',
  'En la práctica, un cilindro hecho con pesas cuelga de un dinamómetro y se sumerge en una probeta. El agua sube de <i>V</i><sub>0</sub> a <i>V</i><sub>f</sub>, y la diferencia es el volumen del cilindro, <i>V</i>. El dinamómetro marca el peso aparente del cilindro, <i>F</i>, es decir, su peso menos el empuje. Al añadir pesas, <i>V</i> y <i>F</i> crecen en la misma proporción, y de ella se obtiene la densidad de las pesas.'],
  ['The pressure of a liquid increases with depth, so water pushes a submerged body harder from below than from above. The resultant, the buoyant force, is equal to the weight of the water displaced by the body. This is Archimedes’ principle.',
  'In the experiment, a cylinder made of weights hangs from a dynamometer and is submerged in the water of a measuring cylinder. The level rises from <i>V</i><sub>0</sub> to <i>V</i><sub>f</sub>, and the difference is the volume of the cylinder, <i>V</i>. The dynamometer reads the apparent weight of the cylinder, <i>F</i>, that is, its weight minus the buoyant force. As weights are added, <i>V</i> and <i>F</i> grow in the same proportion, which gives the density of the weights.'])]
