# Máxima transferencia de potencia
from esq import *
CAR='cir-pot'
def d(en):
    t=lambda a,b:b if en else a;o=''
    o+=R(6,18,96,128,GR,1.3,'none',6)+P([(28,80),(28,40),(46,40)])+RE(64,40,'')+P([(82,40),(148,40),(148,68)])+PI(28,85)+P([(28,93),(28,128),(148,128),(148,104)])+RE(148,86,'_R_~{e}',1,NA)+T(163,107,t('carga','load'),NA,13,'start')+T(64,62,'_R_~{th}',None,13)+T(46,92,'_V_~{th}',None,13,'start')
    o+=ND(116,40)+ND(116,128)+T(116,32,'A',None,12.5)+T(116,144,'B',None,12.5)+T(54,162,t('el circuito','the circuit'),None,13)
    x,y=206,136;w=124;o+=F(x,y,x+w,y,None,1.6,7)+F(x,y,x,20,None,1.6,7)+T(x+w-2,y+17,'_R_~{e}',NA,13)+T(x-6,28,'_P_~{s}',None,13,'end')
    g=lambda u:4*10**u/(1+10**u)**2
    o+=P([(x+6+i*1.02,y-6-82*g(-1.05+2.1*i/104)) for i in range(0,105,2)],AZ,2.4);xm=x+6+52*1.02;o+=L(xm,y-88,xm,y,NA,1.2,'3 3')+Bc(xm,y-88,3.6,NA)+T(xm,y+17,'_R_~{th}',NA,13)+T(xm,y-97,t('máxima','maximum'),NA,13)
    return svg(344,168,o,t('Un circuito, equivalente a una fuente con una resistencia Rth, con otra resistencia Re conectada entre A y B. A la derecha, la potencia que recibe Re según su valor: es máxima cuando vale Rth.','A circuit, equivalent to a source with a resistance Rth, with another resistor Re connected between A and B. On the right, the power received by Re depending on its value: it is maximum when it equals Rth.'))
DIB={'':d}
EXP=[('','',['Un circuito de fuentes y resistencias alimenta una resistencia de carga, <i>R</i><sub>e</sub>. Según el teorema de Thévenin, para la carga todo el circuito equivale a una fuente, <i>V</i><sub>th</sub>, en serie con una resistencia, <i>R</i><sub>th</sub>. En la práctica se cambia <i>R</i><sub>e</sub> y se mide la potencia que recibe la carga, <i>P</i><sub>s</sub>, que es el producto de su tensión y su corriente.',
  'Si <i>R</i><sub>e</sub> es muy pequeña, la tensión de la carga es casi nula. Si <i>R</i><sub>e</sub> es muy grande, la corriente es casi nula. En los dos casos la carga apenas recibe potencia, y entre ellos hay un máximo, que se alcanza cuando <i>R</i><sub>e</sub> es igual a <i>R</i><sub>th</sub>.'],
  ['A circuit of sources and resistors feeds a load resistor, <i>R</i><sub>e</sub>. According to Thévenin’s theorem, for the load the whole circuit is equivalent to a source, <i>V</i><sub>th</sub>, in series with a resistor, <i>R</i><sub>th</sub>. In the experiment, <i>R</i><sub>e</sub> is changed and the power received by the load, <i>P</i><sub>s</sub>, is measured, which is the product of its voltage and its current.',
  'If <i>R</i><sub>e</sub> is very small, the voltage of the load is almost zero. If <i>R</i><sub>e</sub> is very large, the current is almost zero. In both cases the load receives hardly any power, and between them there is a maximum, which is reached when <i>R</i><sub>e</sub> is equal to <i>R</i><sub>th</sub>.'])]
