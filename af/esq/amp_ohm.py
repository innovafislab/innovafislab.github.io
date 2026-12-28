# Ley de Ohm: dos resistencias en serie y en paralelo
from esq import *
CAR='amp-ohm'
def serie(en,x=0,k=1,g=1):
    # fuente a la izquierda; amperímetro arriba; R1 y R2 en la rama de la derecha
    o=P([(40,84),(40,28),(88,28)])+ME_(101,28,'A',NA)+P([(114,28),(190,28),(190,42)])+RE(190,60,'_R_~{1}',1)+P([(190,78),(190,92)])+RE(190,110,'_R_~{2}',1)+P([(190,128),(190,146),(40,146),(40,97)])+PI(40,89)
    o+=ND(190,36)+ND(190,137)+P([(190,36),(264,36),(264,74)],None,1.4)+ME_(264,87,'V',NA)+P([(264,100),(264,137),(190,137)],None,1.4)
    return o+F(132,28,152,28,AZ,2,8)+T(142,20,'_I_',AZ,13)
def para(en):
    o=P([(40,84),(40,28),(88,28)])+ME_(101,28,'A',NA)+P([(114,28),(250,28)])+P([(172,28),(172,68)])+P([(250,28),(250,68)])+RE(172,86,'_R_~{3}',1)+RE(250,86,'_R_~{4}',1)+P([(172,104),(172,146)])+P([(250,104),(250,146)])+P([(250,146),(40,146),(40,97)])+PI(40,89)
    o+=ND(172,28)+ND(172,146)+P([(250,28),(312,28),(312,74)],None,1.4)+ND(250,28)+ND(250,146)+ME_(312,87,'V',NA)+P([(312,100),(312,146),(250,146)],None,1.4)
    return o+F(132,28,152,28,AZ,2,8)+T(142,20,'_I_',AZ,13)+F(172,42,172,60,AZ,1.8,7)+F(250,42,250,60,AZ,1.8,7)
def p1(en):
    t=lambda a,b:b if en else a
    return svg(330,164,serie(en)+T(56,114,t('fuente','supply'),None,13,'start'),t('Circuito con dos resistencias en serie: fuente, amperímetro en el circuito y voltímetro entre los extremos de las dos.','Circuit with two resistors in series: supply, ammeter in the circuit and voltmeter between the ends of both.'))
def p2(en):
    t=lambda a,b:b if en else a
    return svg(344,164,para(en)+T(56,114,t('fuente','supply'),None,13,'start'),t('Circuito con dos resistencias en paralelo: la corriente se reparte entre las dos y el voltímetro mide la tensión común.','Circuit with two resistors in parallel: the current is shared between both and the voltmeter measures the common voltage.'))
def p0(en):
    t=lambda a,b:b if en else a;o=''
    def ser(x):return P([(x,62),(x,30),(x+34,30)])+RE(x+52,30,'_R_~{1}')+L(x+70,30,x+84,30)+RE(x+102,30,'_R_~{2}')+P([(x+120,30),(x+136,30),(x+136,112),(x,112),(x,75)])+PI(x,67)
    def par(x):return P([(x,62),(x,30),(x+108,30)])+P([(x+50,30),(x+50,52)])+P([(x+108,30),(x+108,52)])+RE(x+50,70,'_R_~{3}',1)+RE(x+108,70,'_R_~{4}',1)+P([(x+50,88),(x+50,112)])+P([(x+108,88),(x+108,112),(x,112),(x,75)])+ND(x+50,30)+ND(x+50,112)+PI(x,67)
    return svg(344,140,ser(18)+par(196)+T(86,134,t('en serie','in series'))+T(250,134,t('en paralelo','in parallel')),t('A la izquierda, dos resistencias en serie, una detrás de otra. A la derecha, dos en paralelo, una al lado de otra.','On the left, two resistors in series, one after the other. On the right, two in parallel, side by side.'))
DIB={'p0':p0,'p1':p1,'p2':p2}
M1='El amperímetro mide la corriente: va metido en el circuito, para que pase por él. El voltímetro mide la tensión entre dos puntos: se conecta a los dos.'
M2='The ammeter measures the current: it goes in the circuit, so that the current passes through it. The voltmeter measures the voltage between two points: it is connected to both.'
EXP=[('p0','p0',['En esta parte montas tú el circuito: una fuente hace pasar corriente por dos resistencias. En serie, una detrás de otra, por las dos pasa la misma corriente y la tensión se reparte. En paralelo, una al lado de otra, las dos tienen la misma tensión y la corriente se reparte.',M1],['In this part you build the circuit yourself: a supply sends current through two resistors. In series, one after the other, the same current goes through both and the voltage is shared. In parallel, side by side, both have the same voltage and the current is shared.',M2]),
 ('p1 pm','p1',['Una fuente hace pasar corriente por dos resistencias puestas en serie, una detrás de otra. Si se sube la tensión, la corriente crece en la misma proporción: es la ley de Ohm. La corriente no tiene otro camino, y por eso es la misma en las dos; la tensión se reparte entre ellas.',M1],['A supply sends current through two resistors in series, one after the other. If the voltage is raised, the current grows in the same proportion: it is Ohm’s law. The current has no other way to go, so it is the same in both; the voltage is shared between them.',M2]),
 ('p2 pm','p2',['Una fuente hace pasar corriente por dos resistencias puestas en paralelo, una al lado de otra. Si se sube la tensión, la corriente crece en la misma proporción: es la ley de Ohm. Las dos están conectadas a los mismos puntos, y por eso tienen la misma tensión; la corriente se reparte entre ellas.',M1],['A supply sends current through two resistors in parallel, side by side. If the voltage is raised, the current grows in the same proportion: it is Ohm’s law. Both are connected to the same points, so they have the same voltage; the current is shared between them.',M2])]
