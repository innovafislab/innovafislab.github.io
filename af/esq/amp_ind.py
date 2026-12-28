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
    o+=T(200,17,t('bobina pequeña','small coil'),AZ,13,'start')+T(200,33,t('(secundaria)','(secondary)'),AZ,13,'start')+T(262,128,t('bobina','large'),NA,13,'start')+T(262,144,t('grande','coil'),NA,13,'start')+T(262,160,t('(primaria)','(primary)'),NA,13,'start')+T(93,170,t('corriente alterna','alternating current'),None,13)
    return svg(344,176,o,t('Una bobina pequeña dentro de otra grande. Por la grande pasa una corriente alterna; en la pequeña, un voltímetro mide la tensión que aparece.','A small coil inside a large one. An alternating current goes through the large one; at the small one, a voltmeter measures the voltage that appears.'))
DIB={'':lambda en:d(en,1)}
EXP=[('p1','',['Una bobina grande, la primaria, lleva una corriente alterna, que crea en su interior un campo magnético variable, <i>B</i>. Dentro hay otra bobina más pequeña, la secundaria. El flujo magnético que atraviesa la secundaria cambia continuamente, y en ella se induce una tensión igual a la rapidez con que varía el flujo. Es la ley de Faraday.',
  'En esta parte se cambia la intensidad de la corriente primaria, con la frecuencia fija. El campo magnético es proporcional a esa intensidad, y la tensión inducida también.'],
  ['A large coil, the primary, carries an alternating current, which creates a changing magnetic field, <i>B</i>, inside it. Inside there is another, smaller coil, the secondary. The magnetic flux through the secondary changes continuously, and a voltage equal to the rate of change of the flux is induced in it. This is Faraday’s law.',
  'In this part the current of the primary is changed, with the frequency fixed. The magnetic field is proportional to that current, and so is the induced voltage.']),
 ('p2','',['Una bobina grande, la primaria, lleva una corriente alterna, que crea en su interior un campo magnético variable, <i>B</i>. Dentro hay otra bobina más pequeña, la secundaria. El flujo magnético que atraviesa la secundaria cambia continuamente, y en ella se induce una tensión igual a la rapidez con que varía el flujo. Es la ley de Faraday.',
  'En esta parte se cambia la frecuencia de la corriente primaria, con la intensidad fija. Cuanto mayor es la frecuencia, más deprisa varía el flujo y mayor es la tensión inducida.'],
  ['A large coil, the primary, carries an alternating current, which creates a changing magnetic field, <i>B</i>, inside it. Inside there is another, smaller coil, the secondary. The magnetic flux through the secondary changes continuously, and a voltage equal to the rate of change of the flux is induced in it. This is Faraday’s law.',
  'In this part the frequency of the primary current is changed, with the current fixed. The higher the frequency, the faster the flux changes and the higher the induced voltage.'])]
