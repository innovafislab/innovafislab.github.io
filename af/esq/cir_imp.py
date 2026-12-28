# Impedancia: resistencia y bobina en serie, y las dos ondas
from esq import *
CAR='cir-imp'
def d(en):
    t=lambda a,b:b if en else a;o=''
    o+=P([(28,74),(28,36),(48,36)])+BO(48,36,92,4)+P([(92,36),(128,36),(128,68)])+RE(128,86,'',1)+P([(128,104),(128,136),(28,136),(28,99)])+AC(28,86.5)+T(70,24,'_L_',None,13)+T(114,91,'_R_',None,13,'end')+K(152,68,152,104,'_V_~{R}',AZ,15,5)+T(47,91,'_V_~{g}',AM,13,'start')
    x,y=198,86;w=136;o+=F(x,y,x+w+8,y,None,1.4,7)+T(x+w+2,y+16,'_t_',None,13)
    TT=92;dt=15
    o+=P([(x+i,y-42*math.sin(2*math.pi*i/TT)) for i in range(0,w+1,2)],AM,2.4)+P([(x+i,y-25*math.sin(2*math.pi*(i-dt)/TT)) for i in range(0,w+1,2)],AZ,2.4)
    o+=L(x+TT,y,x+TT,y+48,NA,1.1,'2 3')+L(x+TT+dt,y,x+TT+dt,y+48,NA,1.1,'2 3')+Ke(x+TT,y+44,x+TT+dt,y+44,'Δ_t_',x+TT+dt/2,y+64,NA,12)
    o+=K(x,y-54,x+TT,y-54,'_T_',NA,0,-6)
    return svg(344,156,o,t('Una bobina L y una resistencia R en serie con un generador de corriente alterna. A la derecha, la onda del generador y la de la resistencia, que va retrasada un tiempo.','A coil L and a resistor R in series with an alternating-current generator. On the right, the wave of the generator and that of the resistor, which is delayed by some time.'))
DIB={'':d}
EXP=[('','',['Cuando la corriente que pasa por una bobina cambia, en ella se induce una fuerza electromotriz que se opone al cambio. Por eso, en corriente alterna, una bobina limita la corriente, más cuanto mayor es la frecuencia, y la retrasa respecto de la tensión. En serie con una resistencia, el retraso queda entre 0 y 90°.',
 'El efecto conjunto se describe con un número complejo, la impedancia, <i>Z</i>. Su módulo es el cociente entre la tensión y la corriente eficaces, y su argumento, el desfase entre las dos. Se miden en el osciloscopio comparando la onda del generador con la de la resistencia, que está en fase con la corriente.'],
 ['When the current through a coil changes, an electromotive force that opposes the change is induced in it. That is why, in alternating current, a coil limits the current, more so the higher the frequency, and makes it lag behind the voltage. In series with a resistor, the lag is between 0 and 90°.',
 'The joint effect is described by a complex number, the impedance, <i>Z</i>. Its modulus is the ratio of the rms voltage to the rms current, and its argument, the phase difference between them. They are measured on the oscilloscope by comparing the wave of the generator with that of the resistor, which is in phase with the current.'])]
