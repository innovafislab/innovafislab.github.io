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
A='Un circuito de fuentes y resistencias, por complicado que sea, se comporta desde dos de sus puntos, A y B, como una única fuente de tensión, <i>V</i><sub>th</sub>, en serie con una única resistencia, <i>R</i><sub>th</sub>. Es el teorema de Thévenin, y permite saber qué corriente pasará por lo que se conecte entre A y B sin resolver el circuito entero cada vez.'
B_='A circuit of sources and resistors, however complicated, behaves from two of its points, A and B, like a single voltage source, <i>V</i><sub>th</sub>, in series with a single resistance, <i>R</i><sub>th</sub>. This is Thévenin’s theorem, and it tells what current will flow through whatever is connected between A and B without solving the whole circuit each time.'
EXP=[('pp pp1','',[A,'En esta parte se miden por separado la fuente y las seis resistencias, para poder calcular después el equivalente a mano.'],[B_,'In this part the source and the six resistors are measured separately, so that the equivalent can be worked out by hand afterwards.']),
 ('pp pp2','',[A,'En esta parte se mide el circuito montado. <i>V</i><sub>th</sub> es la tensión entre A y B en circuito abierto, y <i>R</i><sub>th</sub> se obtiene con la corriente que circula al unirlos en cortocircuito.'],[B_,'In this part the assembled circuit is measured. <i>V</i><sub>th</sub> is the voltage between A and B in open circuit, and <i>R</i><sub>th</sub> is obtained with the current that flows when they are joined in short circuit.'])]
