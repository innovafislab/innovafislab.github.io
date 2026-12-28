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
EXP=[('','',['Dos placas metálicas, una frente a otra, guardan carga cuando se conectan a una tensión: son un condensador. La carga que guardan por cada voltio es su capacidad, <i>C</i>.','Entre las placas se ponen planchas de un material aislante. Cuantas más hay, más separadas quedan las placas y menor es la capacidad. De cómo disminuye se obtiene la permitividad del material, <i>ε</i>, que dice cuánto ayuda a guardar carga.'],
 ['Two metal plates facing each other store charge when they are connected to a voltage: they are a capacitor. The charge they store for each volt is their capacitance, <i>C</i>.','Sheets of an insulating material are placed between the plates. The more there are, the further apart the plates are and the smaller the capacitance. How it drops gives the permittivity of the material, <i>ε</i>, which says how much it helps to store charge.'])]
