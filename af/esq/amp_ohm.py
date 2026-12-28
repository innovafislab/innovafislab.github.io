# Ley de Ohm: dos resistencias en serie y en paralelo
from esq import *
CAR='amp-ohm'
def serie(en):
    t=lambda a,b:b if en else a
    # fuente a la izquierda; amperímetro arriba; R1 y R2 en la rama de la derecha
    o=P([(40,84),(40,28),(88,28)])+ME_(101,28,'A',NA)+P([(114,28),(190,28),(190,42)])+RE(190,60,'_R_~{1}',1)+P([(190,78),(190,92)])+RE(190,110,'_R_~{2}',1)+P([(190,128),(190,146),(40,146),(40,97)])+PI(40,89)
    o+=ND(190,36)+ND(190,137)+P([(190,36),(264,36),(264,74)],None,1.4)+ME_(264,87,'V',NA)+P([(264,100),(264,137),(190,137)],None,1.4)
    return o+F(150,28,170,28,AZ,2,8)+T(160,20,'_I_',AZ,13)+T(101,11,t('amperímetro','ammeter'),NA,12.5)+T(264,153,t('voltímetro','voltmeter'),NA,12.5)
def para(en):
    t=lambda a,b:b if en else a
    o=P([(40,84),(40,28),(88,28)])+ME_(101,28,'A',NA)+P([(114,28),(250,28)])+P([(172,28),(172,68)])+P([(250,28),(250,68)])+RE(172,86,'_R_~{3}',1)+RE(250,86,'_R_~{4}',1)+P([(172,104),(172,146)])+P([(250,104),(250,146)])+P([(250,146),(40,146),(40,97)])+PI(40,89)
    o+=ND(172,28)+ND(172,146)+P([(250,28),(312,28),(312,74)],None,1.4)+ND(250,28)+ND(250,146)+ME_(312,87,'V',NA)+P([(312,100),(312,146),(250,146)],None,1.4)
    return o+F(148,28,166,28,AZ,2,8)+T(157,20,'_I_',AZ,13)+T(101,11,t('amperímetro','ammeter'),NA,12.5)+T(311,162,t('voltímetro','voltmeter'),NA,12.5)+F(172,42,172,60,AZ,1.8,7)+F(250,42,250,60,AZ,1.8,7)
def p1(en):
    t=lambda a,b:b if en else a
    return svg(330,166,serie(en)+T(56,114,t('fuente','supply'),None,13,'start'),t('Circuito con dos resistencias en serie: fuente, amperímetro en el circuito y voltímetro entre los extremos de las dos.','Circuit with two resistors in series: supply, ammeter in the circuit and voltmeter between the ends of both.'))
def p2(en):
    t=lambda a,b:b if en else a
    return svg(344,168,para(en)+T(56,114,t('fuente','supply'),None,13,'start'),t('Circuito con dos resistencias en paralelo: la corriente se reparte entre las dos y el voltímetro mide la tensión común.','Circuit with two resistors in parallel: the current is shared between both and the voltmeter measures the common voltage.'))
def p0(en):
    t=lambda a,b:b if en else a;o=''
    def ser(x):return P([(x,62),(x,30),(x+34,30)])+RE(x+52,30,'_R_~{1}')+L(x+70,30,x+84,30)+RE(x+102,30,'_R_~{2}')+P([(x+120,30),(x+136,30),(x+136,112),(x,112),(x,75)])+PI(x,67)
    def par(x):return P([(x,62),(x,30),(x+108,30)])+P([(x+50,30),(x+50,52)])+P([(x+108,30),(x+108,52)])+RE(x+50,70,'_R_~{3}',1)+RE(x+108,70,'_R_~{4}',1)+P([(x+50,88),(x+50,112)])+P([(x+108,88),(x+108,112),(x,112),(x,75)])+ND(x+50,30)+ND(x+50,112)+PI(x,67)
    return svg(344,140,ser(18)+par(196)+T(86,134,t('en serie','in series'))+T(250,134,t('en paralelo','in parallel')),t('A la izquierda, dos resistencias en serie, una detrás de otra. A la derecha, dos en paralelo, una al lado de otra.','On the left, two resistors in series, one after the other. On the right, two in parallel, side by side.'))
DIB={'p0':p0,'p1':p1,'p2':p2}
EXP=[('p0','p0',['La intensidad de la corriente que atraviesa un conductor óhmico, <i>I</i>, es proporcional a la tensión entre sus extremos, <i>V</i>. El cociente entre la tensión y la intensidad es la resistencia del conductor, <i>R</i>. Es la ley de Ohm.',
  'En esta parte montas tú el circuito, con dos resistencias. Si están en serie, <i>R</i><sub>1</sub> y <i>R</i><sub>2</sub>, la intensidad es la misma en las dos y sus tensiones se suman. Si están en paralelo, <i>R</i><sub>3</sub> y <i>R</i><sub>4</sub>, la tensión es la misma en las dos y sus intensidades se suman. El amperímetro se intercala en el circuito, para que toda la corriente pase por él, y el voltímetro se conecta a los dos puntos entre los que se quiere medir la tensión.'],
  ['The current that flows through an ohmic conductor, <i>I</i>, is proportional to the voltage between its ends, <i>V</i>. The ratio of the voltage to the current is the resistance of the conductor, <i>R</i>. This is Ohm’s law.',
  'In this part you build the circuit yourself, with two resistors. If they are in series, <i>R</i><sub>1</sub> and <i>R</i><sub>2</sub>, the current is the same in both and their voltages add up. If they are in parallel, <i>R</i><sub>3</sub> and <i>R</i><sub>4</sub>, the voltage is the same across both and their currents add up. The ammeter is inserted in the circuit, so that all the current goes through it, and the voltmeter is connected to the two points between which the voltage is to be measured.']),
 ('p1 pm','p1',['La intensidad de la corriente que atraviesa un conductor óhmico, <i>I</i>, es proporcional a la tensión entre sus extremos, <i>V</i>. El cociente entre la tensión y la intensidad es la resistencia del conductor, <i>R</i>. Es la ley de Ohm.',
  'En esta parte, una fuente alimenta dos resistencias en serie, <i>R</i><sub>1</sub> y <i>R</i><sub>2</sub>. Por las dos pasa la misma intensidad, porque la corriente no tiene otro camino, y la tensión total es la suma de sus tensiones. El amperímetro se intercala en el circuito, para que toda la corriente pase por él, y el voltímetro se conecta a los dos puntos entre los que se quiere medir la tensión.'],
  ['The current that flows through an ohmic conductor, <i>I</i>, is proportional to the voltage between its ends, <i>V</i>. The ratio of the voltage to the current is the resistance of the conductor, <i>R</i>. This is Ohm’s law.',
  'In this part, a source feeds two resistors in series, <i>R</i><sub>1</sub> and <i>R</i><sub>2</sub>. The same current flows through both, because the current has no other path, and the total voltage is the sum of their voltages. The ammeter is inserted in the circuit, so that all the current goes through it, and the voltmeter is connected to the two points between which the voltage is to be measured.']),
 ('p2 pm','p2',['La intensidad de la corriente que atraviesa un conductor óhmico, <i>I</i>, es proporcional a la tensión entre sus extremos, <i>V</i>. El cociente entre la tensión y la intensidad es la resistencia del conductor, <i>R</i>. Es la ley de Ohm.',
  'En esta parte, una fuente alimenta dos resistencias en paralelo, <i>R</i><sub>3</sub> y <i>R</i><sub>4</sub>. Las dos tienen la misma tensión, porque están conectadas a los mismos puntos, y la intensidad total es la suma de sus intensidades, porque la carga se conserva. El amperímetro se intercala en el circuito, para que toda la corriente pase por él, y el voltímetro se conecta a los dos puntos entre los que se quiere medir la tensión.'],
  ['The current that flows through an ohmic conductor, <i>I</i>, is proportional to the voltage between its ends, <i>V</i>. The ratio of the voltage to the current is the resistance of the conductor, <i>R</i>. This is Ohm’s law.',
  'In this part, a source feeds two resistors in parallel, <i>R</i><sub>3</sub> and <i>R</i><sub>4</sub>. Both have the same voltage, because they are connected to the same points, and the total current is the sum of their currents, because charge is conserved. The ammeter is inserted in the circuit, so that all the current goes through it, and the voltmeter is connected to the two points between which the voltage is to be measured.'])]
