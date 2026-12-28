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
A='Una bobina pequeña está dentro de otra grande, sin que se toquen sus cables. Por la grande pasa una corriente alterna, que cambia sin parar, y su campo magnético cambia con ella. Al cambiar el campo dentro de la pequeña, aparece en ella una tensión: es la inducción electromagnética.'
B_='A small coil is inside a large one, without their wires touching. An alternating current, which changes all the time, goes through the large one, and its magnetic field changes with it. As the field inside the small one changes, a voltage appears in it: it is electromagnetic induction.'
EXP=[('','',[A],[B_]),
 ('p1',None,['Cuanta más corriente pasa por la grande, más tensión aparece en la pequeña. De esa relación se obtiene la permeabilidad del vacío, <i>μ</i><sub>0</sub>: la constante que dice cuánto campo crea una corriente.'],['The more current goes through the large one, the more voltage appears in the small one. That relation gives the permeability of free space, <i>μ</i><sub>0</sub>: the constant that says how much field a current creates.']),
 ('p2',None,['Cuanto más deprisa cambia la corriente, es decir, cuanto mayor es su frecuencia, más tensión aparece en la pequeña. De esa relación se obtiene la permeabilidad del vacío, <i>μ</i><sub>0</sub>: la constante que dice cuánto campo crea una corriente.'],['The faster the current changes, that is, the higher its frequency, the more voltage appears in the small one. That relation gives the permeability of free space, <i>μ</i><sub>0</sub>: the constant that says how much field a current creates.'])]
