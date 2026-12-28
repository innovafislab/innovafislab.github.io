# Carga de un condensador: el circuito con su interruptor y la intensidad, que cae
from esq import *
CAR='emo-carga-condensador'
def d(en):
    t=lambda a,b:b if en else a;o=''
    o+=P([(24,74),(24,34),(38,34)])+ND(38,34)+L(38,34,60,22,None,1.9)+ND(62,34)+P([(62,34),(80,34)])+RE(98,34,'_R_')+P([(116,34),(150,34),(150,76)])+CN(150,80,1)+P([(150,84),(150,132),(100,132)])+ME_(87,132,'A',NA)+P([(74,132),(24,132),(24,84)])+PI(24,79)
    o+=T(43,84,'_ε_',None,15)+T(133,85,'_C_',None,13,'end')+F(126,34,142,34,NA,1.6,7)+T(136,26,'_I_',NA,14)
    x,y=214,132;w,h=112,104;o+=F(x,y,x+w+10,y,None,1.6,7)+F(x,y,x,18,None,1.6,7)+T(x+w+6,y+17,'_t_',None,14)+T(x-7,25,'_I_',NA,14,'end')
    I0=88;ta=32;o+=P([(x+i,y-I0*math.exp(-i/ta)) for i in range(0,w+1,2)],AZ,2.4)+Bc(x,y-I0,3.2,NA)+T(x+8,y-I0-1,'_I_~{0}',NA,14,'start')
    y6=y-I0/math.e;o+=L(x,y6,x+ta,y6,NA,1.2,'3 3')+L(x+ta,y6,x+ta,y,NA,1.2,'3 3')+Bc(x+ta,y6,3.4,NA)+T(x+ta,y+17,'_τ_',NA,15)+T(x+ta+8,y6-5,'37 %',NA,13,'start')
    return svg(344,154,o,t('Circuito en serie con una fuente, un interruptor, una resistencia R, un condensador C y un amperímetro. A la derecha, la intensidad en función del tiempo: empieza en I0 y cae, y en el tiempo tau queda el 37 por ciento.','Series circuit with a source, a switch, a resistor R, a capacitor C and an ammeter. On the right, the current against time: it starts at I0 and falls, and after the time tau 37 per cent is left.'))
DIB={'':d}
EXP=[('','',['Al cerrar el interruptor, una fuente de fuerza electromotriz <i>ε</i> carga un condensador, <i>C</i>, a través de una resistencia, <i>R</i>. Al principio el condensador está descargado y la intensidad de la corriente es máxima, <i>I</i><sub>0</sub>. A medida que el condensador se carga, su tensión se opone a la de la fuente, y la intensidad, <i>I</i>, disminuye de forma exponencial. En un tiempo igual a la constante de tiempo, <i>τ</i>, baja al 37&nbsp;% de la inicial.'],
  ['When the switch is closed, a source of electromotive force <i>ε</i> charges a capacitor, <i>C</i>, through a resistor, <i>R</i>. At first the capacitor is discharged and the current is greatest, <i>I</i><sub>0</sub>. As the capacitor charges, its voltage opposes that of the source, and the current, <i>I</i>, decreases exponentially. In a time equal to the time constant, <i>τ</i>, it drops to 37&nbsp;% of the initial one.']),
 ('pp pp1',None,['En esta parte se comparan tres capacidades, con la misma resistencia y la misma tensión.'],
  ['In this part three capacitances are compared, with the same resistance and the same voltage.']),
 ('pp pp2',None,['En esta parte se comparan cuatro resistencias, con la misma capacidad y la misma tensión.'],
  ['In this part four resistances are compared, with the same capacitance and the same voltage.']),
 ('pp pp3',None,['En esta parte se comparan cuatro tensiones, con la misma resistencia y la misma capacidad.'],
  ['In this part four voltages are compared, with the same resistance and the same capacitance.'])]
