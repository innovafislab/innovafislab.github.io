# Carga de un condensador: el circuito con su interruptor, y el condensador en tres momentos
from esq import *
CAR='emo-carga-condensador'
def d(en):
    t=lambda a,b:b if en else a;o=''
    o+=P([(24,74),(24,34),(38,34)])+ND(38,34)+L(38,34,60,22,None,1.9)+ND(62,34)+P([(62,34),(80,34)])+RE(98,34,'_R_')+P([(116,34),(150,34),(150,76)])+CN(150,80,1)+P([(150,84),(150,132),(100,132)])+ME_(87,132,'A',NA)+P([(74,132),(24,132),(24,84)])+PI(24,79)
    o+=T(43,84,'_ε_',None,15)+T(133,85,'_C_',None,13,'end')+F(126,34,142,34,NA,1.6,7)+T(136,26,'_I_',NA,14)
    # el condensador en tres momentos: cuanta más carga, menos corriente
    s=lambda x,y,c,m:L(x-2.5,y,x+2.5,y,c,1.5)+('' if m else L(x,y-2.5,x,y+2.5,c,1.5))
    for x,l,n,q,e in ((206,42,'_I_~{0}',(),'_t_ = 0'),(261,15.5,'37 %',(-8,8),'_t_ = _τ_'),(316,0,'_I_ ≃ 0',(-13.5,-6,6,13.5),t('al final','at the end'))):
        o+=L(x,58,x,80)+CN(x,84,1)+L(x,88,x,110)+T(x,132,e,None,13)+T(x,32 if l else 48,n,NA,13)
        if l:o+=F(x-l/2,45,x+l/2,45,NA,2.4,8)
        for a in q:o+=s(x+a,74,RO,0)+s(x+a,95,AZ,1)
    return svg(344,154,o,t('Circuito en serie con una fuente, un interruptor, una resistencia R, un condensador C y un amperímetro. A la derecha, el condensador en tres momentos: sin carga y con la corriente máxima, I0; a medio cargar y con el 37 por ciento de la corriente, en el tiempo tau; y cargado, casi sin corriente.','Series circuit with a source, a switch, a resistor R, a capacitor C and an ammeter. On the right, the capacitor at three moments: uncharged and with the maximum current, I0; partly charged and with 37 per cent of the current, at the time tau; and charged, with almost no current.'))
DIB={'':d}
EXP=[('','',['Al cerrar el interruptor, una fuente de fuerza electromotriz <i>ε</i> carga un condensador, <i>C</i>, a través de una resistencia, <i>R</i>. Al principio el condensador está descargado y la intensidad de la corriente es máxima, <i>I</i><sub>0</sub>. A medida que el condensador se carga, su tensión se opone a la de la fuente, y la intensidad, <i>I</i>, disminuye de forma exponencial. En un tiempo igual a la constante de tiempo, <i>τ</i>, baja al 37&nbsp;% de la inicial.'],
  ['When the switch is closed, a source of electromotive force <i>ε</i> charges a capacitor, <i>C</i>, through a resistor, <i>R</i>. At first the capacitor is discharged and the current is greatest, <i>I</i><sub>0</sub>. As the capacitor charges, its voltage opposes that of the source, and the current, <i>I</i>, decreases exponentially. In a time equal to the time constant, <i>τ</i>, it drops to 37&nbsp;% of the initial one.']),
 ('pp pp1',None,['En esta parte se comparan tres capacidades, con la misma resistencia y la misma tensión.'],
  ['In this part three capacitances are compared, with the same resistance and the same voltage.']),
 ('pp pp2',None,['En esta parte se comparan cuatro resistencias, con la misma capacidad y la misma tensión.'],
  ['In this part four resistances are compared, with the same capacitance and the same voltage.']),
 ('pp pp3',None,['En esta parte se comparan cuatro tensiones, con la misma resistencia y la misma capacidad.'],
  ['In this part four voltages are compared, with the same resistance and the same capacitance.'])]
