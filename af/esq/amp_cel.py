# Campo eléctrico entre dos placas
from esq import *
CAR='amp-cel'
def d(en):
    t=lambda a,b:b if en else a;o='';x1,x2=92,226;Y0,Y1=34,136
    o+=B(x1-5,Y0,5,Y1-Y0,RO,1.5)+B(x2,Y0,5,Y1-Y0,AZ,1.5)
    for i in range(6):o+=T(x1-14,Y0+13+i*17,'+',RO,15)+T(x2+15,Y0+13+i*17,'−',AZ,15)
    for i in range(6):o+=F(x1+6,Y0+8+i*17.2,x2-6,Y0+8+i*17.2,GR,1.6,7)
    o+=T((x1+x2)/2,Y0-8,'_E_',NA,15)
    # la fuente
    o+=P([(x1-3,Y1),(x1-3,166),(151,166)],None,1.6)+PI(155,166,0)+P([(160,166),(x2+3,166),(x2+3,Y1)],None,1.6)+T(176,184,'Δ_V_',NA,14)
    o+=K(x1,150,x2,150,'',NA)+T((x1+x2)/2+36,146,'_d_',NA,14)
    # el medidor, en el centro de la placa
    o+=R(x2+24,72,26,26,None,1.7,'none',3)+L(x2+5,85,x2+24,85,None,3)+T(x2+56,82,t('medidor','field'),None,13,'start')+T(x2+56,98,t('de campo','meter'),None,13,'start')
    return svg(344,190,o,t('Dos placas metálicas separadas una distancia d, con una tensión entre ellas: una con carga positiva y otra con carga negativa. Entre las dos, el campo eléctrico E, igual en todos los puntos. Un medidor lo lee en el centro de una placa.','Two metal plates a distance d apart, with a voltage between them: one with positive charge and the other with negative charge. Between them, the electric field E, equal at all points. A meter reads it at the centre of one plate.'))
DIB={'':d}
A='Al aplicar una tensión Δ<i>V</i> entre dos placas metálicas paralelas, estas se cargan con signos opuestos y entre ellas aparece un campo eléctrico, <i>E</i>, dirigido de la positiva a la negativa. Si la separación es pequeña frente al tamaño de las placas, el campo es uniforme, salvo cerca de los bordes. Lo mide un sensor situado en el centro de una de ellas.'
B_='When a voltage Δ<i>V</i> is applied between two parallel metal plates, they charge with opposite signs and an electric field, <i>E</i>, appears between them, directed from the positive one to the negative one. If the separation is small compared with the size of the plates, the field is uniform, except near the edges. It is measured by a sensor placed at the centre of one of them.'
EXP=[('pp pp1','',[A,'En esta parte se mide cómo varía el campo con la tensión, sin mover las placas.'],[B_,'In this part, how the field changes with the voltage is measured, without moving the plates.']),
 ('pp pp2','',[A,'En esta parte se mide cómo varía el campo con la separación de las placas, sin cambiar la tensión.'],[B_,'In this part, how the field changes with the separation of the plates is measured, without changing the voltage.'])]
