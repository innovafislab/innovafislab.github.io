# Carga de un condensador a través de una resistencia
from esq import *
CAR='cir-rc'
def d(en):
    t=lambda a,b:b if en else a;o=''
    o+=P([(28,74),(28,36),(56,36)])+RE(74,36,'_R_')+P([(92,36),(128,36),(128,82)])+CN(128,86,1)+P([(128,90),(128,136),(28,136),(28,99)])+CU(28,86.5)+T(110,91,'_C_',None,13,'end')
    o+=K(150,70,150,102,'_V_~{C}',AZ,15,5)
    x,y=206,136;w,h=120,104;o+=F(x,y,x+w+10,y,None,1.6,7)+F(x,y,x,20,None,1.6,7)+T(x+w+4,y+17,'_t_',None,13)+T(x-6,28,'_V_~{C}',AZ,13,'end')
    V0=y-86;o+=L(x,V0,x+w,V0,GR,1.3,'5 4')+T(x+w+2,V0-6,'_V_~{0}',GR,13,'end');ta=30
    o+=P([(x+i,y-86*(1-math.exp(-i/ta))) for i in range(0,w+1,2)],AZ,2.4)
    y6=y-86*.632;o+=L(x,y6,x+ta,y6,NA,1.2,'3 3')+L(x+ta,y6,x+ta,y,NA,1.2,'3 3')+Bc(x+ta,y6,3.4,NA)+T(x+ta,y+17,'_τ_',NA,15)+T(x+ta+9,y6+12,'63 %',NA,13,'start')
    return svg(344,160,o,t('Un generador, una resistencia R y un condensador C en serie. A la derecha, la tensión del condensador a lo largo del tiempo: sube deprisa al principio y cada vez más despacio, y en el tiempo tau llega al 63 por ciento.','A generator, a resistor R and a capacitor C in series. On the right, the voltage of the capacitor over time: it rises quickly at first and more and more slowly, and in the time tau it reaches 63 per cent.'))
DIB={'':d}
EXP=[('','',['Al conectar un condensador a una tensión <i>V</i><sub>0</sub> a través de una resistencia, la corriente es máxima al principio y disminuye a medida que el condensador se carga, porque su propia tensión se opone a la de la fuente. Por eso su tensión crece de forma exponencial hasta <i>V</i><sub>0</sub>. La rapidez la marca la constante de tiempo, <i>τ</i>, el tiempo en el que se completa el 63,2&nbsp;% de la carga.',
 'Un generador aplica una onda cuadrada, que carga y descarga el condensador una y otra vez, y el osciloscopio muestra la curva. Con ella se mide <i>τ</i>.'],
 ['When a capacitor is connected to a voltage <i>V</i><sub>0</sub> through a resistor, the current is largest at first and drops as the capacitor charges, because its own voltage opposes that of the source. That is why its voltage grows exponentially up to <i>V</i><sub>0</sub>. The time constant, <i>τ</i>, sets how fast, and it is the time in which 63.2&nbsp;% of the charge is completed.',
 'A generator applies a square wave, which charges and discharges the capacitor again and again, and the oscilloscope shows the curve. <i>τ</i> is measured with it.'])]
