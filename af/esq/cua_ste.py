# Stefan-Boltzmann: parte 1, la resistencia de la bombilla fría; parte 2, lo que radia caliente
from esq import *
CAR='cua-ste'
def p1(en):
    t=lambda a,b:b if en else a;o=''
    # la fuente a la izquierda, la bombilla a la derecha; el amperímetro, en el cable; el voltímetro, entre los bornes de la bombilla
    o+=P([(52,92),(52,40),(112,40)])+C(125,40,13)+T(125,45,'_I_',NA,13)+P([(138,40),(206,40),(206,58)])+P([(52,102),(52,156),(206,156),(206,122)])+L(38,92,66,92,None,1.8)+L(44,102,60,102,None,4.2)
    o+=C(206,90,25,GR,1.6)+P([(206,58),(206,72),(199,76),(213,80),(199,85),(213,90),(199,95),(213,100),(206,104),(206,122)],None,1.8)
    o+=P([(206,50),(262,50),(262,77)])+P([(206,132),(262,132),(262,103)])+C(262,90,13)+T(262,95,'_V_',NA,13)
    o+=T(64,130,t('fuente','supply'),None,13,'start')+T(168,86,t('filamento','cold'),None,13,'end')+T(168,102,t('frío','filament'),None,13,'end')
    return svg(300,168,o,t('Circuito: una fuente hace pasar una corriente I muy pequeña por el filamento de una bombilla, y un voltímetro mide la tensión V entre sus extremos.','Circuit: a supply sends a very small current I through the filament of a bulb, and a voltmeter measures the voltage V between its ends.'))
def p2(en):
    t=lambda a,b:b if en else a;o=''
    o+=C(70,74,30,GR,1.6)+Bc(70,72,17,AM,.28)+P([(58,112),(58,82),(62,66),(66,78),(70,66),(74,78),(78,66),(82,82),(82,112)],NA,2.4)
    o+=P([(58,112),(58,150)])+P([(82,112),(82,150)])+T(70,166,t('_V_, _I_','_V_, _I_'),None,13)+T(66,34,t('filamento a _T_','filament at _T_'),NA)
    for y in (58,74,90):o+=O(112,176,y,3.2,4,NA,1.8)+V(184,y,0,NA,8)
    o+=T(152,34,t('radiación','radiation'),NA)
    # termopila y amplificador con su lectura
    o+=R(194,46,34,56,None,1.8,'none',4)+B(194,58,6,32,'currentColor',1)+T(211,120,t('termopila','thermopile'))
    o+=L(228,74,256,74)+R(256,54,70,40,None,1.7,'none',4)+T(291,79,'_V_~{term}',NA,14)
    return svg(344,174,o,t('El filamento caliente de una bombilla, a temperatura T, radia; una termopila recibe esa radiación y da una tensión.','The hot filament of a bulb, at temperature T, radiates; a thermopile receives that radiation and gives a voltage.'))
DIB={'p1':p1,'p2':p2}
EXP=[('pp pp1','p1',['Todo cuerpo emite radiación térmica, y la potencia que emite por unidad de superficie crece con la cuarta potencia de su temperatura absoluta. Es la ley de Stefan-Boltzmann, que aquí se comprueba con el filamento de wolframio de una bombilla.',
  'La temperatura del filamento se deduce de su resistencia, que aumenta al calentarse. Para eso hay que conocer antes la resistencia del filamento en frío. En esta parte se mide esa resistencia con corrientes tan pequeñas que no llegan a calentar el filamento.'],
  ['Every body emits thermal radiation, and the power it emits per unit area grows with the fourth power of its absolute temperature. This is the Stefan-Boltzmann law, which is tested here with the tungsten filament of a light bulb.',
  'The temperature of the filament is deduced from its resistance, which increases as it heats up. For that, the resistance of the cold filament has to be known beforehand. In this part that resistance is measured with currents so small that they do not heat the filament.']),
 ('pp pp2','p2',['Todo cuerpo emite radiación térmica, y la potencia que emite por unidad de superficie crece con la cuarta potencia de su temperatura absoluta. Es la ley de Stefan-Boltzmann, que aquí se comprueba con el filamento de wolframio de una bombilla.',
  'Una corriente calienta el filamento hasta unos 1500&nbsp;K, y la temperatura se deduce de su resistencia, que aumenta al calentarse. Frente a la bombilla, una termopila, un conjunto de termopares en serie, da una tensión, <i>V</i><sub>term</sub>, proporcional a la radiación que recibe. Al comparar esa tensión con la temperatura se comprueba la ley.'],
  ['Every body emits thermal radiation, and the power it emits per unit area grows with the fourth power of its absolute temperature. This is the Stefan-Boltzmann law, which is tested here with the tungsten filament of a light bulb.',
  'A current heats the filament up to about 1500&nbsp;K, and the temperature is deduced from its resistance, which increases as it heats up. In front of the bulb, a thermopile, a set of thermocouples in series, gives a voltage, <i>V</i><sub>term</sub>, proportional to the radiation it receives. Comparing that voltage with the temperature tests the law.'])]
