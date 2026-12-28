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
EXP=[('p1','p1',['Una esfera cuelga de un dinamómetro, que marca su peso, <i>P</i>. Al meterla en el agua marca menos, <i>F</i>, porque el agua la empuja hacia arriba. Ese empuje es igual al peso del agua que la esfera aparta para hacerse sitio: es el principio de Arquímedes.','Hay cuatro esferas del mismo tamaño y distinto peso. Como apartan la misma agua, todas pierden lo mismo al sumergirse, y de lo que pierden se obtiene la densidad del agua.'],
 ['A sphere hangs from a dynamometer, which reads its weight, <i>P</i>. In the water it reads less, <i>F</i>, because the water pushes the sphere upwards. That push is equal to the weight of the water that the sphere moves aside to make room for itself: it is Archimedes’ principle.','There are four spheres of the same size and different weight. As they move the same water aside, they all lose the same when submerged, and the density of the water is obtained from what they lose.']),
 ('p2','p2',['Un cilindro hecho de pesas cuelga de un dinamómetro y se mete en una probeta con agua. El nivel sube, y lo que sube es el volumen de las pesas, <i>V</i>.','Dentro del agua, el dinamómetro marca menos que el peso, porque el agua empuja las pesas hacia arriba: es el peso aparente, <i>F</i>. Con las dos medidas, <i>V</i> y <i>F</i>, se obtiene la densidad del metal del que están hechas.'],
 ['A cylinder made of weights hangs from a dynamometer and is put into a measuring cylinder with water. The level rises, and how much it rises is the volume of the weights, <i>V</i>.','In the water, the dynamometer reads less than the weight, because the water pushes the weights upwards: it is the apparent weight, <i>F</i>. With the two measurements, <i>V</i> and <i>F</i>, the density of the metal they are made of is obtained.'])]
