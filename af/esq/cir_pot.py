# Máxima transferencia de potencia: al cambiar la carga, una cosa sube y la otra baja. Lo mueve af/cir-pot/dib.js
from mov import *
CAR='cir-pot'
def d(en):
    t=lambda a,b:b if en else a;o=''
    o+=R(6,18,96,128,GR,1.3,'none',6)+P([(28,80),(28,40),(46,40)])+RE(64,40,'')+P([(82,40),(148,40),(148,68)])+PI(28,85)+P([(28,93),(28,128),(148,128),(148,104)])+RE(148,86,'_R_~{e}',1,NA)+T(163,107,t('carga','load'),NA,12.5,'start')+T(64,62,'_R_~{th}',None,13)+T(46,92,'_V_~{th}',None,13,'start')+GC('io',''.join(Bc(0,0,2.8,AZ) for i in range(9)))
    o+=ND(116,40)+ND(116,128)+T(116,32,'A',None,12.5)+T(116,144,'B',None,12.5)+T(54,162,t('el circuito','the circuit'),None,12.5)
    # la carga, y lo que le llega
    o+=T(214,30,t('carga, _R_~{e}','load, _R_~{e}'),NA,12.5,'start')+L(214,42,334,42,GR,3)+L(274,37,274,47,None,1.5)+T(274,62,'_R_~{th}',None,13)+GC('re',Bc(0,0,5.5,NA),TR(274,42))
    for i,(k,q,c) in enumerate((('bi','_I_',AZ),('bv','_V_',RO),('bp','_P_~{s}',NA))):
        y=78+26*i;o+=T(236,y+12,q,c,14,'end')+B(244,y,90,14,GR,3,.18)+'<rect class="%s" x="244" y="%s" width="45" height="14" rx="3" fill="%s"/>'%(k,y,c)
    s=svg(344,168,o,t('Un circuito, equivalente a una fuente con una resistencia Rth, con otra resistencia Re conectada entre A y B. A la derecha, con Re muy pequeña la corriente es grande y la tensión casi nula, y con Re muy grande, al revés. La potencia es máxima cuando Re es igual a Rth.','A circuit, equivalent to a source with a resistance Rth, with another resistor Re connected between A and B. On the right, with a very small Re the current is large and the voltage almost zero, and with a very large Re, the other way round. The power is greatest when Re is equal to Rth.'))
    r=it('R','e');return FIG(s,'pot',[t('Con una carga muy pequeña pasa mucha corriente, pero su tensión es casi nula.','With a very small load a large current flows, but its voltage is almost zero.'),
      t('Con una carga muy grande, la tensión es casi toda, pero apenas pasa corriente.','With a very large load, it gets almost all the voltage, but hardly any current flows.'),
      t('La potencia, producto de las dos, es máxima cuando %s es igual a %s.','The power, the product of both, is greatest when %s is equal to %s.')%(r,it('R','th'))],2)
DIB={'':d}
EXP=[('','',['Un circuito de fuentes y resistencias alimenta una resistencia de carga, <i>R</i><sub>e</sub>. Según el teorema de Thévenin, para la carga todo el circuito equivale a una fuente, <i>V</i><sub>th</sub>, en serie con una resistencia, <i>R</i><sub>th</sub>.',
  'En la práctica se cambia <i>R</i><sub>e</sub> y se mide la potencia que recibe la carga, <i>P</i><sub>s</sub>, que es el producto de su tensión y su corriente. Con una carga muy pequeña o muy grande apenas recibe potencia, y entre las dos hay un máximo, que se alcanza cuando <i>R</i><sub>e</sub> es igual a <i>R</i><sub>th</sub>.'],
  ['A circuit of sources and resistors feeds a load resistor, <i>R</i><sub>e</sub>. According to Thévenin’s theorem, for the load the whole circuit is equivalent to a source, <i>V</i><sub>th</sub>, in series with a resistor, <i>R</i><sub>th</sub>.',
  'In the experiment, <i>R</i><sub>e</sub> is changed and the power received by the load, <i>P</i><sub>s</sub>, is measured, which is the product of its voltage and its current. With a very small or a very large load it receives hardly any power, and between the two there is a maximum, which is reached when <i>R</i><sub>e</sub> is equal to <i>R</i><sub>th</sub>.'])]
