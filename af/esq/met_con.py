# Convección: el aire que se renueva junto a la placa, solo o con un ventilador
from esq import *
CAR='met-con'
def d(en):
    t=lambda a,b:b if en else a;o=''
    for X,q in ((20,0),(196,1)):
        # la placa, de canto, con el calefactor detrás
        o+=B(X,34,9,92,GR,1,.7)+B(X+9,34,7,92,RO,1)
        o+=T(X+8,142,'_T_~{s}',RO,14)
        for i,(dx,l) in enumerate(((22,1),(36,.72),(51,.5))):
            if q:o+=F(X+dx,30,X+dx,122,AZ,2.6,9)
            else:o+=D('M%d 122C%d 100 %d 80 %d %d'%(X+dx+6,X+dx-2,X+dx+1,X+dx-1,122-86*l+8),(RO,NA,AZ)[i],2.2)+V(X+dx-1,122-86*l,-math.pi/2,(RO,NA,AZ)[i],8)
        o+=T(X+100,58,'_T_~{∞}',AZ,14)+F(X+66,94,X+94,94,NA,2,8)+T(X+104,99,'_Q_',NA,15)
    o+=T(28,27,t('placa','plate'),None,13)
    # el ventilador, arriba
    X=196;o+=E(X+28,18,11,3.6,None,1.6)+E(X+50,18,11,3.6,None,1.6)+Bc(X+39,18,3,'currentColor')+T(X+68,22,t('ventilador','fan'),None,13,'start')
    o+=T(84,142,t('natural','natural'),None,13)+T(262,142,t('forzada','forced'),None,13)
    return svg(344,150,o,t('Dos placas calientes, a la temperatura Ts, ceden un calor Q al aire, que está más frío. En la de la izquierda, el aire caliente sube solo. En la de la derecha, un ventilador lo renueva más deprisa.','Two hot plates, at temperature Ts, give a heat Q to the air, which is colder. At the left one, the hot air rises by itself. At the right one, a fan renews it faster.'))
DIB={'':d}
EXP=[('','',['Una placa caliente, a la temperatura <i>T</i><sub>s</sub>, cede calor, <i>Q</i>, al aire que la toca, que está más frío, a <i>T</i><sub>∞</sub>. Ese aire se calienta, se hace menos denso y sube, y otro aire más frío ocupa su lugar. Es la convección natural. Con un ventilador, el aire se renueva más deprisa y la placa cede más calor. Es la convección forzada.',
  'El experimento consiste en medir en los dos casos el coeficiente de convección, <i>h</i>, que es la potencia que cede cada metro cuadrado de placa por cada grado de diferencia con el aire.'],
  ['A hot plate, at temperature <i>T</i><sub>s</sub>, gives heat, <i>Q</i>, to the air that touches it, which is colder, at <i>T</i><sub>∞</sub>. That air warms up, becomes less dense and rises, and other colder air takes its place. This is natural convection. With a fan, the air is renewed faster and the plate gives more heat. This is forced convection.',
  'The experiment consists in measuring in the two cases the convection coefficient, <i>h</i>, which is the power given by each square metre of plate for each degree of difference with the air.'])]
