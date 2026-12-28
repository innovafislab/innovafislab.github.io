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
EXP=[('','',['Una fuente de tensión <i>V</i><sub>0</sub> carga un condensador, <i>C</i>, a través de una resistencia, <i>R</i>. A medida que el condensador se carga, su tensión, <i>V<sub>C</sub></i>, se opone a la de la fuente, y la corriente disminuye. Por eso <i>V<sub>C</sub></i> crece cada vez más despacio, de forma exponencial, hasta <i>V</i><sub>0</sub>. En un tiempo igual a la constante de tiempo, <i>τ</i>, la tensión del condensador llega al 63,2&nbsp;% de <i>V</i><sub>0</sub>.',
  'En la práctica, un generador de onda cuadrada hace de fuente, y carga y descarga el condensador una y otra vez. El osciloscopio muestra la curva de <i>V<sub>C</sub></i>, de la que se obtiene <i>τ</i>.'],
  ['A source of voltage <i>V</i><sub>0</sub> charges a capacitor, <i>C</i>, through a resistor, <i>R</i>. As the capacitor charges, its voltage, <i>V<sub>C</sub></i>, opposes that of the source, and the current decreases. That is why <i>V<sub>C</sub></i> grows more and more slowly, exponentially, up to <i>V</i><sub>0</sub>. In a time equal to the time constant, <i>τ</i>, the voltage of the capacitor reaches 63.2&nbsp;% of <i>V</i><sub>0</sub>.',
  'In the experiment, a square wave generator acts as the source, and charges and discharges the capacitor over and over again. The oscilloscope shows the curve of <i>V<sub>C</sub></i>, which gives <i>τ</i>.'])]
