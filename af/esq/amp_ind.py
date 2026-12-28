# Inducción: una bobina pequeña dentro de otra grande con corriente alterna
from esq import *
CAR='amp-ind'
def d(en,p):
    t=lambda a,b:b if en else a;o='';Y=74;x0,x1=52,238
    # la grande, y la pequeña dentro
    o+=R(x0-6,Y-32,x1-x0+12,64,GR,1.3,'none',6)
    n=20;w=(x1-x0-8)/n
    for i in range(n+1):
        a,b=x0+4+i*w,x0+4+(i+.5)*w;q=lambda y:a+(b-a)*(Y+32-y)/64
        o+=L(a,Y+32,b,Y-32,NA,2) if not 104<(a+b)/2<196 else L(a,Y+32,q(Y+21),Y+21,NA,2)+L(q(Y-21),Y-21,b,Y-32,NA,2)
    o+=R(108,Y-17,84,34,GR,1.3,'none',4)+''.join(L(114+i*7.4,Y+17,117.7+i*7.4,Y-17,AZ,2) for i in range(10))
    # el campo, que cambia de sentido
    o+=K(258,Y,300,Y,'',GR,0,0,'middle',13,2)+T(279,Y-9,'_B_',GR,14)
    # generador con su corriente, y voltímetro
    o+=P([(x0,Y+32),(x0,142),(80,142)],NA,1.6)+AC(93,142,13)+P([(106,142),(126,142)],NA,1.6)+ME_(139,142,'A',NA)+P([(152,142),(x1+8,142),(x1+8,Y+32)],NA,1.6)
    o+=P([(114,Y-17),(114,18),(134,18)],AZ,1.6)+ME_(147,18,'V',AZ)+P([(160,18),(186,18),(186,Y-17)],AZ,1.6)
    o+=T(200,22,t('bobina pequeña','small coil'),AZ,13,'start')+T(262,128,t('bobina','large'),NA,13,'start')+T(262,144,t('grande','coil'),NA,13,'start')+T(93,170,t('corriente alterna','alternating current'),None,13)
    return svg(344,176,o,t('Una bobina pequeña dentro de otra grande. Por la grande pasa una corriente alterna; en la pequeña, un voltímetro mide la tensión que aparece.','A small coil inside a large one. An alternating current goes through the large one; at the small one, a voltmeter measures the voltage that appears.'))
DIB={'':lambda en:d(en,1)}
A='Por la bobina grande, la primaria, circula una corriente alterna, que crea en su interior un campo magnético variable. La bobina pequeña, la secundaria, está dentro, y el flujo que la atraviesa cambia continuamente. Según la ley de Faraday, en ella se induce una fuerza electromotriz igual a la rapidez con que varía el flujo, aunque no haya contacto entre las dos.'
B_='An alternating current flows through the large coil, the primary, and creates a changing magnetic field inside it. The small coil, the secondary, is inside, and the flux through it changes all the time. According to Faraday’s law, an electromotive force equal to the rate of change of the flux is induced in it, although there is no contact between the two.'
EXP=[('p1','',[A,'En esta parte se varía la intensidad de la primaria con la frecuencia fija. El campo es proporcional a la intensidad, y también la tensión inducida, y de esa relación se obtiene la permeabilidad del vacío, <i>μ</i><sub>0</sub>.'],
 [B_,'In this part the current of the primary is changed with a fixed frequency. The field is proportional to the current, and so is the induced voltage, and that relation gives the permeability of free space, <i>μ</i><sub>0</sub>.']),
 ('p2','',[A,'En esta parte se varía la frecuencia con la intensidad fija. Cuanto mayor es, más deprisa cambia el flujo y mayor es la tensión inducida, y de esa relación se obtiene la permeabilidad del vacío, <i>μ</i><sub>0</sub>.'],
 [B_,'In this part the frequency is changed with a fixed current. The higher it is, the faster the flux changes and the higher the induced voltage, and that relation gives the permeability of free space, <i>μ</i><sub>0</sub>.'])]
