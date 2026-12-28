# Máxima transferencia de potencia
from esq import *
CAR='cir-pot'
def d(en):
    t=lambda a,b:b if en else a;o=''
    o+=R(6,18,96,128,GR,1.3,'none',6)+P([(28,80),(28,40),(46,40)])+RE(64,40,'')+P([(82,40),(148,40),(148,68)])+PI(28,85)+P([(28,93),(28,128),(148,128),(148,104)])+RE(148,86,'_R_~{e}',1,NA)+T(163,107,t('carga','load'),NA,13,'start')+T(64,62,'_R_~{th}',None,13)+T(46,92,'_V_~{th}',None,13,'start')
    o+=ND(116,40)+ND(116,128)+T(116,32,'A',None,12.5)+T(116,144,'B',None,12.5)+T(54,162,t('el circuito','the circuit'),None,13)
    # con una carga muy pequeña o muy grande, la tensión o la corriente es casi nula, y la potencia también
    for y,n,a,b in ((24,t('_R_~{e} muy pequeña','very small _R_~{e}'),100,10),(104,t('_R_~{e} muy grande','very large _R_~{e}'),10,100)):
        o+=T(218,y,n,NA,13,'start')
        for i,(q,l,c) in enumerate((('_I_',a,AZ),('_V_',b,RO),('_P_~{s}',a*b/100,NA))):Y=y+12+i*16;o+=T(234,Y+9,q,None,13,'end')+B(240,Y,l,9,c,1.5,.9)
    return svg(344,168,o,t('Un circuito, equivalente a una fuente con una resistencia Rth, con otra resistencia Re conectada entre A y B. A la derecha, con Re muy pequeña la corriente es grande y la tensión casi nula, y con Re muy grande, al revés. En los dos casos la potencia es pequeña.','A circuit, equivalent to a source with a resistance Rth, with another resistor Re connected between A and B. On the right, with a very small Re the current is large and the voltage almost zero, and with a very large Re, the other way round. In both cases the power is small.'))
DIB={'':d}
EXP=[('','',['Un circuito de fuentes y resistencias alimenta una resistencia de carga, <i>R</i><sub>e</sub>. Según el teorema de Thévenin, para la carga todo el circuito equivale a una fuente, <i>V</i><sub>th</sub>, en serie con una resistencia, <i>R</i><sub>th</sub>. En la práctica se cambia <i>R</i><sub>e</sub> y se mide la potencia que recibe la carga, <i>P</i><sub>s</sub>, que es el producto de su tensión y su corriente.',
  'Si <i>R</i><sub>e</sub> es muy pequeña, la tensión de la carga es casi nula. Si <i>R</i><sub>e</sub> es muy grande, la corriente es casi nula. En los dos casos la carga apenas recibe potencia, y entre ellos hay un máximo, que se alcanza cuando <i>R</i><sub>e</sub> es igual a <i>R</i><sub>th</sub>.'],
  ['A circuit of sources and resistors feeds a load resistor, <i>R</i><sub>e</sub>. According to Thévenin’s theorem, for the load the whole circuit is equivalent to a source, <i>V</i><sub>th</sub>, in series with a resistor, <i>R</i><sub>th</sub>. In the experiment, <i>R</i><sub>e</sub> is changed and the power received by the load, <i>P</i><sub>s</sub>, is measured, which is the product of its voltage and its current.',
  'If <i>R</i><sub>e</sub> is very small, the voltage of the load is almost zero. If <i>R</i><sub>e</sub> is very large, the current is almost zero. In both cases the load receives hardly any power, and between them there is a maximum, which is reached when <i>R</i><sub>e</sub> is equal to <i>R</i><sub>th</sub>.'])]
