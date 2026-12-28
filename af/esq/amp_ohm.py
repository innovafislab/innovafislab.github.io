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
A='En un conductor óhmico, la intensidad de la corriente es proporcional a la tensión entre sus extremos, y el cociente entre las dos es su resistencia, <i>R</i>. Es la ley de Ohm. '
A2='El amperímetro se intercala en el circuito, para que la corriente pase por él, y el voltímetro se conecta en paralelo con los dos puntos entre los que mide.'
B_='In an ohmic conductor, the current is proportional to the voltage between its ends, and the ratio of the two is its resistance, <i>R</i>. This is Ohm’s law. '
B2='The ammeter is inserted in the circuit, so that the current passes through it, and the voltmeter is connected in parallel with the two points between which it measures.'
EXP=[('p0','p0',[A+'En esta parte montas tú el circuito. En serie, la intensidad es la misma en las dos resistencias y sus tensiones se suman. En paralelo, la tensión es la misma y se suman las intensidades.',A2],
 [B_+'In this part you build the circuit yourself. In series, the current is the same in both resistors and their voltages add up. In parallel, the voltage is the same and the currents add up.',B2]),
 ('p1 pm','p1',[A+'Por dos resistencias en serie pasa la misma intensidad, porque la carga se conserva y no hay otro camino, y la tensión total es la suma de las dos.',A2],
 [B_+'The same current flows through two resistors in series, because charge is conserved and there is no other path, and the total voltage is the sum of the two.',B2]),
 ('p2 pm','p2',[A+'Dos resistencias en paralelo tienen la misma tensión, porque comparten los extremos, y la intensidad total es la suma de las dos, porque la carga se conserva.',A2],
 [B_+'Two resistors in parallel have the same voltage, because they share their ends, and the total current is the sum of the two, because charge is conserved.',B2])]
