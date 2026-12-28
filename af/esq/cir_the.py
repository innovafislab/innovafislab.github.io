# Teorema de Thévenin
from esq import *
CAR='cir-the'
def d(en):
    t=lambda a,b:b if en else a;o=''
    o+=R(8,24,120,106,None,1.8,'none',6)+T(68,60,t('una fuente','a source'),None,13)+T(68,78,t('y seis','and six'),None,13)+T(68,96,t('resistencias','resistors'),None,13)
    o+=L(128,48,152,48)+L(128,106,152,106)+C(155.5,48,3.5)+C(155.5,106,3.5)+T(170,53,'A',None,14)+T(170,111,'B',None,14)
    o+=T(202,84,'=',None,26)
    o+=P([(236,72),(236,48),(252,48)])+RE(270,48,'_R_~{th}',0,NA)+P([(288,48),(312,48)])+PI(236,77)+P([(236,85),(236,106),(312,106)])+C(315.5,48,3.5)+C(315.5,106,3.5)+T(330,53,'A',None,14)+T(330,111,'B',None,14)+T(254,84,'_V_~{th}',NA,14,'start')
    return svg(344,140,o,t('A la izquierda, un circuito con una fuente y seis resistencias, con dos puntos, A y B. A la derecha, su equivalente: una sola fuente Vth con una sola resistencia Rth.','On the left, a circuit with a source and six resistors, with two points, A and B. On the right, its equivalent: a single source Vth with a single resistance Rth.'))
DIB={'':d}
EXP=[('pp pp1','',['Un circuito de fuentes y resistencias, por complicado que sea, se comporta desde dos de sus puntos, A y B, como una sola fuente, <i>V</i><sub>th</sub>, en serie con una sola resistencia, <i>R</i><sub>th</sub>. Es el teorema de Thévenin, que evita resolver el circuito entero cada vez que cambia lo que se conecta entre A y B.',
  'En esta parte se miden por separado la fuente y las seis resistencias. Con esos valores se calculan después, a mano, <i>V</i><sub>th</sub> y <i>R</i><sub>th</sub>.'],
  ['A circuit of sources and resistors, however complicated, behaves from two of its points, A and B, like a single source, <i>V</i><sub>th</sub>, in series with a single resistor, <i>R</i><sub>th</sub>. This is Thévenin’s theorem, which saves solving the whole circuit each time what is connected between A and B changes.',
  'In this part the source and the six resistors are measured separately. With those values, <i>V</i><sub>th</sub> and <i>R</i><sub>th</sub> are worked out later, by hand.']),
 ('pp pp2','',['Un circuito de fuentes y resistencias, por complicado que sea, se comporta desde dos de sus puntos, A y B, como una sola fuente, <i>V</i><sub>th</sub>, en serie con una sola resistencia, <i>R</i><sub>th</sub>. Es el teorema de Thévenin, que evita resolver el circuito entero cada vez que cambia lo que se conecta entre A y B.',
  'En esta parte se mide en el circuito montado. La tensión entre A y B cuando no hay nada conectado entre los dos puntos es <i>V</i><sub>th</sub>. La corriente que circula al unir A y B en cortocircuito sirve para calcular <i>R</i><sub>th</sub>.'],
  ['A circuit of sources and resistors, however complicated, behaves from two of its points, A and B, like a single source, <i>V</i><sub>th</sub>, in series with a single resistor, <i>R</i><sub>th</sub>. This is Thévenin’s theorem, which saves solving the whole circuit each time what is connected between A and B changes.',
  'In this part the measurements are made on the built circuit. The voltage between A and B when nothing is connected between the two points is <i>V</i><sub>th</sub>. The current that flows when A and B are short-circuited is used to work out <i>R</i><sub>th</sub>.'])]
