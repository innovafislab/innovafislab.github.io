# Condensador de placas: planchas de un material entre dos placas
from esq import *
CAR='amp-con'
def d(en):
    t=lambda a,b:b if en else a;o='';x0,x1=60,214;s=26
    def placa(y,c,h=6):return P([(x0,y),(x1,y),(x1+s,y-18),(x0+s,y-18)],None,1.6,c,True)+P([(x0,y),(x0,y+h),(x1,y+h),(x1+s,y-18+h),(x1+s,y-18)],None,1.6,c)+L(x1,y,x1,y+h,None,1.6)
    o+=placa(134,'rgba(139,152,166,.45)')
    for i in range(3):o+=placa(121-13*i,'rgba(63,134,201,.28)',12).replace('currentColor',AZ)
    o+=placa(74,'rgba(139,152,166,.45)')
    # cotas
    o+=K(42,82,42,134,'_d_',NA,-12,5)+L(48,82,58,82,NA,1,'2 3')+L(48,134,58,134,NA,1,'2 3')
    o+=T(134,48,t('superficie _S_','area _S_'),None,13)
    # el polímetro
    o+=P([(x1+14,66),(x1+14,38),(289,38),(289,60)],None,1.6)+P([(x1+14,128),(x1+14,156),(306,156),(306,96)],None,1.6)+AP(254,60,70,36,'_C_~{m}',NA)
    o+=T(284,28,t('polímetro','multimeter'),None,13)
    o+=T(136,160,t('planchas del material','sheets of the material'),AZ,13)
    return svg(344,168,o,t('Dos placas metálicas de superficie S con tres planchas de un material aislante entre ellas, separadas una distancia d. Un aparato mide su capacidad.','Two metal plates of area S with three sheets of an insulating material between them, a distance d apart. An instrument measures their capacitance.'))
DIB={'':d}
EXP=[('','',['Un condensador plano está formado por dos placas metálicas paralelas. Al aplicarles una tensión almacenan cargas iguales y de signo opuesto, proporcionales a ella. El cociente entre la carga y la tensión es su capacidad, <i>C</i>, que solo depende de la superficie de las placas, de su separación y del material que hay entre ellas.',
 'Un material aislante se polariza en el campo eléctrico y lo debilita, con lo que la capacidad aumenta. Esa propiedad se mide con su permitividad, <i>ε</i>. En la práctica se mide la capacidad con un número creciente de planchas del material, que fijan la separación de las placas, y de esa relación se obtiene <i>ε</i>.'],
 ['A parallel-plate capacitor consists of two parallel metal plates. When a voltage is applied to them they store equal charges of opposite sign, proportional to it. The ratio of the charge to the voltage is its capacitance, <i>C</i>, which only depends on the area of the plates, on their separation and on the material between them.',
 'An insulating material becomes polarised in the electric field and weakens it, so that the capacitance increases. That property is measured by its permittivity, <i>ε</i>. In the experiment the capacitance is measured with a growing number of sheets of the material, which set the separation of the plates, and that relation gives <i>ε</i>.'])]
