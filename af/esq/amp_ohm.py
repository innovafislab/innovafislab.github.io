# Ley de Ohm: dos resistencias en serie y en paralelo, con la corriente que las recorre. Lo mueve af/amp-ohm/dib.js
from mov import *
CAR='amp-ohm'
io=lambda k,n:GC(k,''.join(Bc(0,0,2.8,NJ) for i in range(n)))
def serie(en):
    t=lambda a,b:b if en else a
    # fuente a la izquierda; amperímetro arriba; R1 y R2 en la rama de la derecha
    o=P([(30,86),(30,30),(78,30)])+P([(104,30),(180,30),(180,42)])+RE(180,60,'',1)+P([(180,78),(180,92)])+RE(180,110,'',1)+P([(180,128),(180,148),(30,148),(30,99)])+T(196,65,'_R_~{1}',None,13,'start')+T(196,115,'_R_~{2}',None,13,'start')
    o+=ND(180,36)+ND(180,138)+P([(180,36),(250,36),(250,74)],None,1.4)+ME_(250,87,'V',AZ)+P([(250,100),(250,138),(180,138)],None,1.4)+io('io',9)+MEo(91,30,'A',NJ)+PIo(30,91)
    o+=T(91,11,t('amperímetro','ammeter'),NJ,12.5)+T(244,154,t('voltímetro','voltmeter'),AZ,12.5)+T(46,116,t('fuente','supply'),None,12.5,'start')
    # las tensiones, una encima de otra
    x=296;o+=B(x,36,26,102,GR,3,.18)+'<rect class="b1" x="%s" y="104" width="26" height="34" fill="%s"/><rect class="b2" x="%s" y="87" width="26" height="17" fill="%s" opacity=".55"/>'%(x,AZ,x,AZ)+GC('t1',T(x+30,0,'_V_~{1}',AZ,13,'start'))+GC('t2',T(x+30,0,'_V_~{2}',AZ,13,'start'))+T(x+13,28,'_V_',AZ,14)+T(43,24,'_I_',NJ,14)
    s=svg(344,160,o,t('Circuito con dos resistencias en serie: por las dos pasa la misma corriente, y la tensión total es la suma de sus tensiones. Un amperímetro en el circuito y un voltímetro entre los extremos de las dos.','Circuit with two resistors in series: the same current flows through both, and the total voltage is the sum of their voltages. An ammeter in the circuit and a voltmeter between the ends of both.'))
    return FIG(s,'os1',[t('La corriente, %s, no tiene otro camino, así que por las dos resistencias pasa la misma.','The current, %s, has no other path, so the same one flows through both resistors.')%it('I'),
      t('La tensión de la fuente se reparte, más en la resistencia mayor, %s. La total, %s, es la suma de %s y %s.','The voltage of the supply is shared, more across the larger resistor, %s. The total, %s, is the sum of %s and %s.')%(it('R','2'),it('V'),it('V','1'),it('V','2')),
      t('Con el doble de tensión pasa el doble de corriente. Es la ley de Ohm.','With twice the voltage, twice the current flows. This is Ohm’s law.')],1)
def para(en):
    t=lambda a,b:b if en else a
    o=P([(30,86),(30,30),(78,30)])+P([(104,30),(222,30)])+P([(150,30),(150,70)])+P([(222,30),(222,70)])+RE(150,88,'',1)+RE(222,88,'',1)+P([(150,106),(150,148)])+P([(222,106),(222,148)])+P([(222,148),(30,148),(30,99)])+T(137,93,'_R_~{3}',None,13,'end')+T(209,93,'_R_~{4}',None,13,'end')
    o+=ND(150,30)+ND(150,148)+P([(222,30),(272,30),(272,75)],None,1.4)+ND(222,30)+ND(222,148)+ME_(272,88,'V',AZ)+P([(272,101),(272,148),(222,148)],None,1.4)+io('i3',6)+io('i4',7)+MEo(91,30,'A',NJ)+PIo(30,91)
    o+=T(91,11,t('amperímetro','ammeter'),NJ,12.5)+T(268,164,t('voltímetro','voltmeter'),AZ,12.5)+T(46,116,t('fuente','supply'),None,12.5,'start')
    x=314;o+=B(x,36,26,102,GR,3,.18)+'<rect class="b1" x="%s" y="104" width="26" height="34" fill="%s"/><rect class="b2" x="%s" y="87" width="26" height="17" fill="%s" opacity=".55"/>'%(x,NJ,x,NJ)+GC('t1',T(x-4,0,'_I_~{3}',NJ,13,'end'))+GC('t2',T(x-4,0,'_I_~{4}',NJ,13,'end'))+T(x+13,28,'_I_',NJ,14)+T(43,24,'_I_',NJ,14)
    s=svg(344,168,o,t('Circuito con dos resistencias en paralelo: la corriente se reparte entre las dos, y el voltímetro mide la tensión común.','Circuit with two resistors in parallel: the current is shared between both, and the voltmeter measures the common voltage.'))
    return FIG(s,'os2',[t('Las dos resistencias están conectadas a los mismos puntos, así que tienen la misma tensión, %s.','Both resistors are connected to the same points, so they have the same voltage, %s.')%it('V'),
      t('La corriente se reparte, más por la resistencia menor, %s. La total, %s, es la suma de %s e %s.','The current is shared, more through the smaller resistor, %s. The total, %s, is the sum of %s and %s.')%(it('R','3'),it('I'),it('I','3'),it('I','4')),
      t('Con el doble de tensión pasa el doble de corriente por cada una. Es la ley de Ohm.','With twice the voltage, twice the current flows through each one. This is Ohm’s law.')],1)
def p0(en):
    t=lambda a,b:b if en else a;o=''
    x=18;o+=P([(x,62),(x,30),(x+34,30)])+RE(x+52,30,'_R_~{1}')+L(x+70,30,x+84,30)+RE(x+102,30,'_R_~{2}')+P([(x+120,30),(x+136,30),(x+136,112),(x,112),(x,75)])+io('ia',8)+PIo(x,67)
    x=196;o+=P([(x,62),(x,30),(x+108,30)])+P([(x+50,30),(x+50,52)])+P([(x+108,30),(x+108,52)])+RE(x+50,70,'_R_~{3}',1)+RE(x+108,70,'_R_~{4}',1)+P([(x+50,88),(x+50,112)])+P([(x+108,88),(x+108,112),(x,112),(x,75)])+ND(x+50,30)+ND(x+50,112)+io('i3',5)+io('i4',7)+PIo(x,67)
    s=svg(344,140,o+T(86,134,t('en serie','in series'))+T(250,134,t('en paralelo','in parallel')),t('A la izquierda, dos resistencias en serie, una detrás de otra. A la derecha, dos en paralelo, una al lado de otra.','On the left, two resistors in series, one after the other. On the right, two in parallel, side by side.'))
    return FIG(s,'os0',[t('En serie, por las dos resistencias pasa la misma corriente, y sus tensiones se suman.','In series, the same current flows through both resistors, and their voltages add up.'),
      t('En paralelo, las dos tienen la misma tensión, y sus corrientes se suman.','In parallel, both have the same voltage, and their currents add up.')],0)
DIB={'p0':p0,'p1':serie,'p2':para}
A1,I1='La intensidad de la corriente que atraviesa un conductor óhmico, <i>I</i>, es proporcional a la tensión entre sus extremos, <i>V</i>. El cociente entre la tensión y la intensidad es la resistencia del conductor, <i>R</i>. Es la ley de Ohm.','The current that flows through an ohmic conductor, <i>I</i>, is proportional to the voltage between its ends, <i>V</i>. The ratio of the voltage to the current is the resistance of the conductor, <i>R</i>. This is Ohm’s law.'
AV=' El amperímetro se intercala en el circuito, para que toda la corriente pase por él, y el voltímetro se conecta a los dos puntos entre los que se quiere medir la tensión.',' The ammeter is inserted in the circuit, so that all the current goes through it, and the voltmeter is connected to the two points between which the voltage is to be measured.'
EXP=[('p0','p0',[A1,'En esta parte montas tú el circuito, con dos resistencias en serie, <i>R</i><sub>1</sub> y <i>R</i><sub>2</sub>, o en paralelo, <i>R</i><sub>3</sub> y <i>R</i><sub>4</sub>.'+AV[0]],
  [I1,'In this part you build the circuit yourself, with two resistors in series, <i>R</i><sub>1</sub> and <i>R</i><sub>2</sub>, or in parallel, <i>R</i><sub>3</sub> and <i>R</i><sub>4</sub>.'+AV[1]]),
 ('p1 pm','p1',[A1,'En esta parte, una fuente alimenta dos resistencias en serie, <i>R</i><sub>1</sub> y <i>R</i><sub>2</sub>.'+AV[0]],
  [I1,'In this part, a source feeds two resistors in series, <i>R</i><sub>1</sub> and <i>R</i><sub>2</sub>.'+AV[1]]),
 ('p2 pm','p2',[A1,'En esta parte, una fuente alimenta dos resistencias en paralelo, <i>R</i><sub>3</sub> y <i>R</i><sub>4</sub>.'+AV[0]],
  [I1,'In this part, a source feeds two resistors in parallel, <i>R</i><sub>3</sub> and <i>R</i><sub>4</sub>.'+AV[1]])]
