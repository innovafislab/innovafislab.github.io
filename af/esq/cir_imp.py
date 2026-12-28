# Impedancia: resistencia y bobina en serie, y las dos ondas
from esq import *
CAR='cir-imp'
def d(en):
    t=lambda a,b:b if en else a;o=''
    o+=P([(28,74),(28,36),(48,36)])+BO(48,36,92,4)+P([(92,36),(128,36),(128,68)])+RE(128,86,'',1)+P([(128,104),(128,136),(28,136),(28,99)])+AC(28,86.5)+T(74,24,t('bobina, _L_','coil, _L_'),None,13)+T(114,91,'_R_',None,13,'end')+K(152,68,152,104,'_V_~{R}',AZ,15,5)+T(47,91,'_V_~{g}',AM,13,'start')
    x,y=198,86;w=136;o+=F(x,y,x+w+8,y,None,1.4,7)+T(x+w+2,y+16,'_t_',None,13)
    TT=92;dt=15
    o+=P([(x+i,y-42*math.sin(2*math.pi*i/TT)) for i in range(0,w+1,2)],AM,2.4)+P([(x+i,y-25*math.sin(2*math.pi*(i-dt)/TT)) for i in range(0,w+1,2)],AZ,2.4)
    o+=L(x+TT,y,x+TT,y+48,NA,1.1,'2 3')+L(x+TT+dt,y,x+TT+dt,y+48,NA,1.1,'2 3')+Ke(x+TT,y+44,x+TT+dt,y+44,'Δ_t_',x+TT+dt/2,y+64,NA,12)
    o+=K(x,y-54,x+TT,y-54,'_T_',NA,0,-6)
    return svg(344,156,o,t('Una bobina L y una resistencia R en serie con un generador de corriente alterna. A la derecha, la onda del generador y la de la resistencia, que va retrasada un tiempo.','A coil L and a resistor R in series with an alternating-current generator. On the right, the wave of the generator and that of the resistor, which is delayed by some time.'))
DIB={'':d}
EXP=[('','',['Un generador de tensión alterna, <i>V</i><sub>g</sub>, alimenta una bobina, <i>L</i>, y una resistencia, <i>R</i>, en serie. Cuando cambia la corriente, se induce en la bobina una fuerza electromotriz que se opone al cambio. Por eso la bobina limita la corriente y la retrasa respecto de la tensión, más cuanto mayor es la frecuencia. El desfase está entre 0 y 90°.',
  'Los dos efectos se describen con un solo número complejo, la impedancia, <i>Z</i>. Su módulo es el cociente entre la tensión y la corriente, y su argumento es el desfase. El osciloscopio no mide corrientes, y por eso se observa la tensión de la resistencia, <i>V</i><sub>R</sub>, que está en fase con la corriente y se retrasa un tiempo Δ<i>t</i> respecto de <i>V</i><sub>g</sub>.'],
  ['An alternating voltage generator, <i>V</i><sub>g</sub>, feeds a coil, <i>L</i>, and a resistor, <i>R</i>, in series. When the current changes, an electromotive force that opposes the change is induced in the coil. That is why the coil limits the current and delays it with respect to the voltage, more so the higher the frequency. The phase difference is between 0 and 90°.',
  'The two effects are described with a single complex number, the impedance, <i>Z</i>. Its modulus is the ratio of the voltage to the current, and its argument is the phase difference. The oscilloscope does not measure currents, so the voltage of the resistor, <i>V</i><sub>R</sub>, is observed instead. It is in phase with the current and lags a time Δ<i>t</i> behind <i>V</i><sub>g</sub>.'])]
